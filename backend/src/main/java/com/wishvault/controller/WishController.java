package com.wishvault.controller;

import com.wishvault.model.WishEntity;
import com.wishvault.service.WishService;

import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/wishes")
@CrossOrigin(origins = {
    "http://localhost:3000",
    "http://localhost:5173",
    "https://heartscript-psi.vercel.app"
})
public class WishController {

    private final WishService wishService;

    public WishController(WishService wishService) {
        this.wishService = wishService;
    }

    private HttpHeaders noIndexHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.add("X-Robots-Tag", "noindex, nofollow, noarchive");
        headers.add("Cache-Control", "no-store");
        return headers;
    }

    // CREATE A HEARTSCRIPT STORY
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createWish(
            @RequestParam("recipientName") String recipientName,
            @RequestParam(value = "milestone", required = false) String milestone,
            @RequestParam(value = "themeId", defaultValue = "galaxy") String themeId,
            @RequestParam(value = "message", required = false) String message,
            @RequestParam(value = "pin", required = false) String pin,
            @RequestParam(value = "expiryOption", defaultValue = "7d") String expiryOption,
            @RequestParam(value = "allowDownload", defaultValue = "false") boolean allowDownload,
            @RequestParam(value = "files", required = false) List<MultipartFile> files,
            @RequestParam(value = "photoCaptions", required = false) String photoCaptions,
            @RequestParam(value = "audio", required = false) MultipartFile audio
    ) {
        try {
            List<MultipartFile> uploadedFiles = files == null
                    ? List.of()
                    : files.stream()
                        .filter(file -> !file.isEmpty())
                        .toList();

            long videoCount = uploadedFiles.stream()
                    .filter(this::isVideo)
                    .count();

            if (videoCount > 1) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Only one final video is allowed."));
            }

            if (videoCount == 1 && (pin == null || !pin.matches("\\d{4}"))) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "A four-digit PIN is required when uploading a video."));
            }

            WishEntity created = wishService.createWish(
                    recipientName,
                    milestone,
                    themeId,
                    message,
                    pin,
                    expiryOption,
                    allowDownload,
                    uploadedFiles,
                    photoCaptions,
                    audio
            );

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("token", created.getToken());
            response.put("shareUrl", "/wish/" + created.getToken());
            response.put("expiresAt", created.getExpiresAt());
            response.put("pinProtected", created.isPinProtected());
            response.put("hasVideo", videoCount == 1);
            response.put("hasAudio", audio != null && !audio.isEmpty());

            System.out.println("HEARTSCRIPT CREATED: " + created.getToken());

            return ResponseEntity.status(HttpStatus.CREATED)
                    .headers(noIndexHeaders())
                    .body(response);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Failed to store media files."));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
        catch (Exception e) {
    System.err.println("HEARTSCRIPT CREATE FAILED:");
    e.printStackTrace();

    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(Map.of(
                    "error", "Story creation failed.",
                    "details", e.getMessage() == null
                            ? e.getClass().getSimpleName()
                            : e.getMessage()
            ));
}
    }

    private boolean isVideo(MultipartFile file) {
        String filename = file.getOriginalFilename();
        if (filename == null) return false;
        String lower = filename.toLowerCase();
        return lower.endsWith(".mp4") || lower.endsWith(".mov");
    }

    // BACKEND HEALTH CHECK
    @GetMapping("/test")
    public ResponseEntity<?> testEndpoint() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "HeartScript Backend");
        response.put("message", "Spring Boot backend is connected and healthy!");
        response.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(response);
    }

    // GET PUBLIC STORY DETAILS
    @GetMapping("/{token}")
    public ResponseEntity<?> getWishStatus(@PathVariable String token) {
        System.out.println("STORY REQUEST: " + token);
        Optional<WishEntity> wishOpt = wishService.getWishPublicMetadata(token);

        if (wishOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Story not found or expired."));
        }

        WishEntity wish = wishOpt.get();
        try {
            Map<String, Object> metadata = new HashMap<>();
            metadata.put("token", wish.getToken());
            metadata.put("recipientName", wish.getRecipientName());
            metadata.put("milestone", wish.getMilestone());
            metadata.put("themeId", wish.getThemeId());
            metadata.put("message", wishService.decryptMessage(wish));
            metadata.put("hasVideo", wishService.hasFinalVideo(wish));
            metadata.put("hasAudio", wishService.hasAudio(wish));
            metadata.put("pinProtected", wish.isPinProtected());
            metadata.put("clues", wishService.getPinClues(wish));
            metadata.put("expiresAt", wish.getExpiresAt());

            return ResponseEntity.ok()
                    .headers(noIndexHeaders())
                    .body(metadata);
        } catch (RuntimeException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Unable to load story details."));
        }
    }

    // GET PHOTO FILENAMES AND THEIR CAPTIONS
    @GetMapping("/{token}/photos")
    public ResponseEntity<?> getPhotos(@PathVariable String token) {
        System.out.println("PHOTOS ENDPOINT HIT: " + token);
        Optional<WishEntity> wish = wishService.getWishPublicMetadata(token);

        if (wish.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Story not found or expired."));
        }

        try {
            List<String> photos = wishService.getPhotoFilenames(token);
            List<String> captions = wishService.getPhotoCaptions(token);
            Map<String, Object> response = new HashMap<>();
            response.put("photos", photos);
            response.put("captions", captions);

            return ResponseEntity.ok()
                    .headers(noIndexHeaders())
                    .body(response);
        } catch (RuntimeException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError()
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Unable to retrieve story photos."));
        }
    }

    // GET ONE PHOTO
    @GetMapping("/{token}/photos/{filename:.+}")
    public ResponseEntity<?> getPhoto(
            @PathVariable String token,
            @PathVariable String filename
    ) {
        try {
            Resource photo = wishService.getPhotoResource(token, filename);
            MediaType mediaType = MediaTypeFactory.getMediaType(photo)
                    .orElse(MediaType.APPLICATION_OCTET_STREAM);

            return ResponseEntity.ok()
                    .headers(noIndexHeaders())
                    .contentType(mediaType)
                    .body(photo);
        } catch (IOException | IllegalArgumentException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Photo not found."));
        }
    }

    // PLAY THE OPTIONAL VOICE NOTE (NO PIN REQUIRED)
    @GetMapping("/{token}/audio")
    public ResponseEntity<?> getAudio(@PathVariable String token) {
        try {
            Resource audio = wishService.getAudioResource(token);
            MediaType mediaType = MediaTypeFactory.getMediaType(audio)
                    .orElse(MediaType.APPLICATION_OCTET_STREAM);

            return ResponseEntity.ok()
                    .headers(noIndexHeaders())
                    .contentType(mediaType)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                    .body(audio);
        } catch (IOException | IllegalArgumentException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Voice note not found."));
        }
    }

    // UNLOCK FINAL VIDEO USING PIN
    @PostMapping("/{token}/unlock")
    public ResponseEntity<?> unlockWish(
            @PathVariable String token,
            @RequestBody(required = false) Map<String, String> payload
    ) {
        System.out.println("VIDEO UNLOCK REQUEST: " + token);
        Optional<WishEntity> wishOpt = wishService.getWishPublicMetadata(token);

        if (wishOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "This surprise story no longer exists."));
        }

        WishEntity wish = wishOpt.get();
        String enteredPin = payload == null ? null : payload.get("pin");

        if (!wish.isPinProtected() || !wishService.verifyPin(wish, enteredPin)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "Incorrect PIN. Please try again."));
        }

        try {
            Resource video = wishService.getFinalVideoResource(token);
            MediaType mediaType = MediaTypeFactory.getMediaType(video)
                    .orElse(MediaType.APPLICATION_OCTET_STREAM);

            return ResponseEntity.ok()
                    .headers(noIndexHeaders())
                    .contentType(mediaType)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                    .body(video);
        } catch (IOException | IllegalArgumentException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .headers(noIndexHeaders())
                    .body(Map.of("error", "The final video could not be found."));
        }
    }
}
