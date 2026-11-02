
package com.wishvault.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriUtils;
import org.springframework.web.client.RestClientResponseException;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.Arrays;
import java.util.stream.Collectors;

@Service
public class SupabaseStorageService {

    private final RestClient client;
    private final String bucket;
    private final String baseUrl;

    public SupabaseStorageService(
            @Value("${supabase.url}") String supabaseUrl,
            @Value("${supabase.key}") String apiKey,
            @Value("${supabase.bucket}") String bucket) {

        this.baseUrl = supabaseUrl + "/storage/v1";
        this.bucket = bucket;

        this.client = RestClient.builder()
                .defaultHeader("apikey", apiKey)
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .build();
    }

  public void upload(String path, byte[] data, String contentType) {
    try {
        client.post()
                .uri(objectUri(path))
                .contentType(MediaType.parseMediaType(contentType))
                .header("x-upsert", "false")
                .body(data)
                .retrieve()
                .toBodilessEntity();

    } catch (RestClientResponseException e) {
        System.err.println("SUPABASE UPLOAD FAILED");
        System.err.println("HTTP STATUS: " + e.getStatusCode());
        System.err.println("RESPONSE BODY: " + e.getResponseBodyAsString());
        throw e;
    }
}
 
public Resource download(String path) {
    byte[] data = client.get()
            .uri(objectUri(path))
            .retrieve()
            .body(byte[].class);

    if (data == null) {
        throw new IllegalStateException("Media not found.");
    }

    // Preserve the original filename so Spring can detect the media type.
    String filename = path.substring(path.lastIndexOf("/") + 1);

    return new ByteArrayResource(data) {
        @Override
        public String getFilename() {
            return filename;
        }
    };
}


    public void delete(String path) {
        client.method(HttpMethod.DELETE)
                .uri(baseUrl + "/object/" + encode(bucket))
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("prefixes", List.of(path)))
                .retrieve()
                .toBodilessEntity();
    }

    private URI objectUri(String path) {
        String encodedPath = Arrays.stream(path.split("/"))
                .map(this::encode)
                .collect(Collectors.joining("/"));

        return URI.create(
                baseUrl + "/object/" + encode(bucket) + "/" + encodedPath
        );
    }

    private String encode(String value) {
        return UriUtils.encodePathSegment(
                value, StandardCharsets.UTF_8
        );
    }
}
