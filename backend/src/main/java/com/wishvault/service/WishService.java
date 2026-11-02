
package com.wishvault.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.wishvault.model.WishEntity;
import com.wishvault.repository.WishRepository;
import com.wishvault.util.EncryptionUtil;
import com.wishvault.service.SupabaseStorageService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class WishService {

    private final WishRepository wishRepository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();
    private final SecureRandom secureRandom = new SecureRandom();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${wishvault.security.secret-key}")
    private String masterSecretKey;

    private final SupabaseStorageService storageService;
public WishService(
        WishRepository wishRepository,
        SupabaseStorageService storageService) {
    this.wishRepository = wishRepository;
    this.storageService = storageService;
}

    // Backward-compatible method for the existing controller.
    public WishEntity createWish(
            String recipientName,
            String milestone,
            String themeId,
            String rawMessage,
            String pin,
            String expiryOption,
            boolean allowDownload,
            List<MultipartFile> files
    ) throws IOException {

        return createWish(
                recipientName,
                milestone,
                themeId,
                rawMessage,
                pin,
                expiryOption,
                allowDownload,
                files,
                null
        );
    }

    // Backward-compatible method supporting individual photo captions.
    public WishEntity createWish(
            String recipientName,
            String milestone,
            String themeId,
            String rawMessage,
            String pin,
            String expiryOption,
            boolean allowDownload,
            List<MultipartFile> files,
            String photoCaptionsJson
    ) throws IOException {

        return createWish(
                recipientName, milestone, themeId, rawMessage, pin,
                expiryOption, allowDownload, files, photoCaptionsJson, null
        );
    }

    // New method supporting an optional voice note.
    public WishEntity createWish(
            String recipientName,
            String milestone,
            String themeId,
            String rawMessage,
            String pin,
            String expiryOption,
            boolean allowDownload,
            List<MultipartFile> files,
            String photoCaptionsJson,
            MultipartFile audioFile
    ) throws IOException {

        List<MultipartFile> uploadedFiles = files == null
                ? Collections.emptyList()
                : files.stream()
                    .filter(file -> !file.isEmpty())
                    .toList();

        long videoCount = uploadedFiles.stream()
                .filter(this::isVideo)
                .count();

        if (audioFile != null && !audioFile.isEmpty()) {
            String audioExtension = getSafeExtension(audioFile.getOriginalFilename());

            if (!isAudioExtension(audioExtension)) {
                throw new IllegalArgumentException(
                        "Unsupported audio file. Use MP3, WAV, M4A, OGG or WEBM."
                );
            }

            if (audioFile.getSize() > 20L * 1024 * 1024) {
                throw new IllegalArgumentException(
                        "The voice note must be 20 MB or smaller."
                );
            }
        }

        if (videoCount > 1) {
            throw new IllegalArgumentException(
                    "Only one final birthday video is allowed."
            );
        }

        if (videoCount == 1
                && (pin == null || !pin.matches("\\d{4}"))) {
            throw new IllegalArgumentException(
                    "A four-digit PIN is required when uploading a video."
            );
        }

        // Generate secure token.
        byte[] randomBytes = new byte[16];
        secureRandom.nextBytes(randomBytes);

        String token = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        // Calculate expiry.
        LocalDateTime now = LocalDateTime.now();

        LocalDateTime expiresAt = switch (
                expiryOption != null ? expiryOption : "7d"
        ) {
            case "24h" -> now.plusHours(24);
            case "30d" -> now.plusDays(30);
            default -> now.plusDays(7);
        };

        WishEntity wish = new WishEntity();

        wish.setToken(token);
        wish.setRecipientName(recipientName);
        wish.setMilestone(milestone);
        wish.setThemeId(themeId != null ? themeId : "galaxy");
        wish.setCreatedAt(now);
        wish.setExpiresAt(expiresAt);
        wish.setAllowDownload(allowDownload);

        // Hash PIN and generate clues.
        if (videoCount == 1) {
            wish.setPinProtected(true);
            wish.setHashedPin(passwordEncoder.encode(pin));

            List<String> clues = generatePinClues(pin);

            wish.setPinClue1(clues.get(0));
            wish.setPinClue2(clues.get(1));
            wish.setPinClue3(clues.get(2));
        } else {
            wish.setPinProtected(false);
            wish.setHashedPin(null);
            wish.setPinClue1(null);
            wish.setPinClue2(null);
            wish.setPinClue3(null);
        }

        // Encrypt birthday message.
        if (rawMessage != null && !rawMessage.trim().isEmpty()) {
            wish.setEncryptedMessage(
                    EncryptionUtil.encrypt(rawMessage, masterSecretKey)
            );
        }

        // Store photo captions in the same order as uploaded photos.
        List<String> captions = parseCaptions(photoCaptionsJson);

        long photoCount = uploadedFiles.stream()
                .filter(file -> isPhotoFilename(
                        getSafeExtension(file.getOriginalFilename())
                ))
                .count();

        if (captions.size() > photoCount) {
            throw new IllegalArgumentException(
                    "More captions than uploaded photos."
            );
        }

        while (captions.size() < photoCount) {
            captions.add("");
        }

        wish.setPhotoCaptionsJson(
                objectMapper.writeValueAsString(captions)
        );

        // Store uploaded media.
        if (!uploadedFiles.isEmpty() || (audioFile != null && !audioFile.isEmpty())) {

            Path wishStorageDir = Paths.get(uploadDir, token);
            Files.createDirectories(wishStorageDir);

            List<String> storedFilenames = new ArrayList<>();

            try {
                for (MultipartFile file : uploadedFiles) {

                    String extension = getSafeExtension(
                            file.getOriginalFilename()
                    );

                    if (!List.of(
                            ".jpg", ".jpeg", ".png",
                            ".webp", ".mp4", ".mov"
                    ).contains(extension)) {
                        throw new IllegalArgumentException(
                                "Unsupported media file."
                        );
                    }

                    String randomFilename =
                            UUID.randomUUID() + extension;

                    Path destination = wishStorageDir
                            .resolve(randomFilename)
                            .normalize();

                    if (!destination.startsWith(
                            wishStorageDir.normalize())) {
                        throw new IOException("Invalid upload path.");
                    }

                    file.transferTo(destination);
                    storedFilenames.add(randomFilename);
                }

                if (audioFile != null && !audioFile.isEmpty()) {
                    String audioExtension =
                            getSafeExtension(audioFile.getOriginalFilename());
                    String audioFilename = UUID.randomUUID() + audioExtension;
                    Path audioDestination = wishStorageDir
                            .resolve(audioFilename)
                            .normalize();

                    if (!audioDestination.startsWith(
                            wishStorageDir.normalize())) {
                        throw new IOException("Invalid audio upload path.");
                    }

                    audioFile.transferTo(audioDestination);
                    storedFilenames.add(audioFilename);
                }

                wish.setMediaMetadataJson(
                        String.join(",", storedFilenames)
                );

            } catch (IOException | RuntimeException e) {
                deleteDirectory(wishStorageDir);
                throw e;
            }
        }

        return wishRepository.save(wish);
    }

    // Safely reads the incoming caption JSON.
    private List<String> parseCaptions(String captionsJson)
            throws IOException {

        if (captionsJson == null || captionsJson.isBlank()) {
            return new ArrayList<>();
        }

        List<String> captions = objectMapper.readValue(
                captionsJson,
                new TypeReference<List<String>>() {}
        );

        return captions.stream()
                .map(caption -> caption == null
                        ? ""
                        : caption.trim())
                .collect(Collectors.toCollection(ArrayList::new));
    }

    // Returns photo captions in photo order.
    public List<String> getPhotoCaptions(String token) {

        Optional<WishEntity> optionalWish =
                getWishPublicMetadata(token);

        if (optionalWish.isEmpty()) {
            return Collections.emptyList();
        }

        String captionsJson =
                optionalWish.get().getPhotoCaptionsJson();

        if (captionsJson == null || captionsJson.isBlank()) {
            return Collections.emptyList();
        }

        try {
            return objectMapper.readValue(
                    captionsJson,
                    new TypeReference<List<String>>() {}
            );
        } catch (IOException e) {
            return Collections.emptyList();
        }
    }

    private List<String> generatePinClues(String pin) {

        return List.of(
                "The first digit is " + pin.charAt(0),
                "The last digit is " + pin.charAt(3),
                "The second digit is " + pin.charAt(1)
        );
    }

    public List<String> getPinClues(WishEntity wish) {

        if (!wish.isPinProtected()) {
            return Collections.emptyList();
        }

        return Arrays.asList(
                wish.getPinClue1(),
                wish.getPinClue2(),
                wish.getPinClue3()
        );
    }

    public boolean hasFinalVideo(WishEntity wish) {

        return getStoredFilenames(wish).stream()
                .anyMatch(this::isVideoFilename);
    }

    public List<String> getPhotoFilenames(String token) {

        Optional<WishEntity> optionalWish =
                getWishPublicMetadata(token);

        if (optionalWish.isEmpty()) {
            return Collections.emptyList();
        }

        return getStoredFilenames(optionalWish.get()).stream()
                .filter(this::isPhotoFilename)
                .collect(Collectors.toList());
    }

    public Resource getPhotoResource(
            String token,
            String filename
    ) throws IOException {

        WishEntity wish = getExistingWish(token);

        if (!isSafeFilename(filename)
                || !getStoredFilenames(wish).contains(filename)
                || !isPhotoFilename(filename)) {
            throw new IllegalArgumentException("Invalid photo.");
        }

        return loadResource(token, filename);
    }

    // Returns the optional voice note for a story.
    public boolean hasAudio(WishEntity wish) {
        return getStoredFilenames(wish).stream()
                .anyMatch(this::isAudioFilename);
    }

    public Resource getAudioResource(String token) throws IOException {
        WishEntity wish = getExistingWish(token);

        String audioFilename = getStoredFilenames(wish).stream()
                .filter(this::isAudioFilename)
                .findFirst()
                .orElseThrow(() ->
                        new IllegalArgumentException("Voice note not found.")
                );

        if (!isSafeFilename(audioFilename)) {
            throw new IllegalArgumentException("Invalid audio file.");
        }

        return loadResource(token, audioFilename);
    }

    public Resource getFinalVideoResource(String token)
            throws IOException {

        WishEntity wish = getExistingWish(token);

        if (!wish.isPinProtected()) {
            throw new IllegalArgumentException(
                    "This vault does not have a protected video."
            );
        }

        String videoFilename = getStoredFilenames(wish).stream()
                .filter(this::isVideoFilename)
                .findFirst()
                .orElseThrow(() ->
                        new IllegalArgumentException("Video not found.")
                );

        return loadResource(token, videoFilename);
    }

    public Optional<WishEntity> getWishPublicMetadata(String token) {

        Optional<WishEntity> optionalWish =
                wishRepository.findByToken(token);

        if (optionalWish.isEmpty()) {
            return Optional.empty();
        }

        WishEntity wish = optionalWish.get();

        if (wish.getExpiresAt() == null
                || !LocalDateTime.now().isBefore(wish.getExpiresAt())) {
            purgeWish(wish);
            return Optional.empty();
        }

        return Optional.of(wish);
    }

    private WishEntity getExistingWish(String token) {

        return getWishPublicMetadata(token)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Wish vault not found or expired."
                        )
                );
    }

    public boolean verifyPin(WishEntity wish, String enteredPin) {

        if (!wish.isPinProtected()
                || enteredPin == null
                || wish.getHashedPin() == null) {
            return false;
        }

        return passwordEncoder.matches(
                enteredPin.trim(),
                wish.getHashedPin()
        );
    }

    public String decryptMessage(WishEntity wish) {

        if (wish.getEncryptedMessage() == null) {
            return "";
        }

        return EncryptionUtil.decrypt(
                wish.getEncryptedMessage(),
                masterSecretKey
        );
    }

    private Resource loadResource(
            String token,
            String filename
    ) throws IOException {

        Path baseDirectory = Paths.get(uploadDir, token)
                .toAbsolutePath()
                .normalize();

        Path filePath = baseDirectory.resolve(filename)
                .normalize();

        if (!filePath.startsWith(baseDirectory)
                || !Files.exists(filePath)
                || !Files.isRegularFile(filePath)) {
            throw new IOException("Media file not found.");
        }

        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            throw new IOException("Media file cannot be read.");
        }

        return resource;
    }

    private List<String> getStoredFilenames(WishEntity wish) {

        if (wish.getMediaMetadataJson() == null
                || wish.getMediaMetadataJson().isBlank()) {
            return Collections.emptyList();
        }

        return Arrays.stream(wish.getMediaMetadataJson().split(","))
                .map(String::trim)
                .filter(name -> !name.isEmpty())
                .collect(Collectors.toList());
    }

    private boolean isSafeFilename(String filename) {

        return filename != null
                && filename.matches(
                        "[a-fA-F0-9-]+\\.(jpg|jpeg|png|webp|mp4|mov|mp3|wav|m4a|ogg|webm|aac)"
                );
    }

    private boolean isPhotoFilename(String filename) {

        String name = filename.toLowerCase(Locale.ROOT);

        return name.endsWith(".jpg")
                || name.endsWith(".jpeg")
                || name.endsWith(".png")
                || name.endsWith(".webp");
    }

    private boolean isVideoFilename(String filename) {

        String name = filename.toLowerCase(Locale.ROOT);

        return name.endsWith(".mp4") || name.endsWith(".mov");
    }

    private boolean isAudioFilename(String filename) {
        return isAudioExtension(
                filename == null
                        ? ""
                        : filename.substring(filename.lastIndexOf('.'))
                                .toLowerCase(Locale.ROOT)
        );
    }

    private boolean isAudioExtension(String extension) {
        return List.of(
                ".mp3", ".wav", ".m4a", ".ogg", ".webm", ".aac"
        ).contains(extension);
    }

    private boolean isVideo(MultipartFile file) {

        String extension = getSafeExtension(
                file.getOriginalFilename()
        );

        return extension.equals(".mp4")
                || extension.equals(".mov");
    }

    private String getSafeExtension(String originalFilename) {

        if (originalFilename != null
                && originalFilename.contains(".")) {

            String extension = originalFilename
                    .substring(originalFilename.lastIndexOf("."))
                    .toLowerCase(Locale.ROOT);

            if (List.of(
                    ".jpg", ".jpeg", ".png",
                    ".webp", ".mp4", ".mov",
                    ".mp3", ".wav", ".m4a", ".ogg", ".webm", ".aac"
            ).contains(extension)) {
                return extension;
            }
        }

        return ".bin";
    }

    public void purgeWish(WishEntity wish) {

        Path wishStorageDir = Paths.get(
                uploadDir,
                wish.getToken()
        );

        deleteDirectory(wishStorageDir);
        wishRepository.delete(wish);
    }

    private void deleteDirectory(Path directory) {

        try {
            if (Files.exists(directory)) {
                try (var paths = Files.walk(directory)) {
                    paths.sorted(Comparator.reverseOrder())
                            .map(Path::toFile)
                            .forEach(File::delete);
                }
            }
        } catch (Exception e) {
            System.err.println(
                    "Error deleting WishVault media directory."
            );
        }
    }
}
