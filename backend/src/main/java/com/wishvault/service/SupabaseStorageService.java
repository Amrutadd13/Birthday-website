
package com.wishvault.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriUtils;

import java.nio.charset.StandardCharsets;

@Service
public class SupabaseStorageService {

    private final RestClient restClient;
    private final String bucket;
    private final String apiKey;

    public SupabaseStorageService(
            @Value("${supabase.url}") String supabaseUrl,
            @Value("${supabase.key}") String apiKey,
            @Value("${supabase.bucket}") String bucket) {

        this.restClient = RestClient.builder()
                .baseUrl(supabaseUrl + "/storage/v1")
                .defaultHeader("apikey", apiKey)
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .build();

        this.apiKey = apiKey;
        this.bucket = bucket;
    }

    public void upload(String path, byte[] data, String contentType) {
        String encodedPath = encodePath(path);

        restClient.post()
                .uri("/object/{bucket}/{path}", bucket, encodedPath)
                .contentType(MediaType.parseMediaType(contentType))
                .header("x-upsert", "false")
                .body(data)
                .retrieve()
                .toBodilessEntity();
    }

    public Resource download(String path) {
        String encodedPath = encodePath(path);

        byte[] data = restClient.get()
                .uri("/object/{bucket}/{path}", bucket, encodedPath)
                .retrieve()
                .body(byte[].class);

        if (data == null) {
            throw new IllegalStateException("Media not found in storage.");
        }

        return new ByteArrayResource(data);
    }

    public void delete(String path) {
        restClient.delete()
                .uri("/object/{bucket}/{path}", bucket, encodePath(path))
                .retrieve()
                .toBodilessEntity();
    }

    private String encodePath(String path) {
        return java.util.Arrays.stream(path.split("/"))
                .map(segment -> UriUtils.encodePathSegment(
                        segment, StandardCharsets.UTF_8))
                .collect(java.util.stream.Collectors.joining("/"));
    }
}
