
package com.wishvault.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "wishes")
public class WishEntity {

    @Id
    private String token;

    @Column(nullable = false)
    private String recipientName;

    private String milestone;

    @Column(nullable = false)
    private String themeId;

    @Column(length = 4000)
    private String encryptedMessage;

    private String hashedPin;

    private boolean pinProtected;

    @Column(length = 255)
    private String pinClue1;

    @Column(length = 255)
    private String pinClue2;

    @Column(length = 255)
    private String pinClue3;

    private boolean allowDownload;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime expiresAt;

    @Lob
    @Column(length = 10000)
    private String mediaMetadataJson;

    // Stores individual photo captions as JSON.
    @Lob
    @Column
    private String photoCaptionsJson;

    public WishEntity() {
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRecipientName() {
        return recipientName;
    }

    public void setRecipientName(String recipientName) {
        this.recipientName = recipientName;
    }

    public String getMilestone() {
        return milestone;
    }

    public void setMilestone(String milestone) {
        this.milestone = milestone;
    }

    public String getThemeId() {
        return themeId;
    }

    public void setThemeId(String themeId) {
        this.themeId = themeId;
    }

    public String getEncryptedMessage() {
        return encryptedMessage;
    }

    public void setEncryptedMessage(String encryptedMessage) {
        this.encryptedMessage = encryptedMessage;
    }

    public String getHashedPin() {
        return hashedPin;
    }

    public void setHashedPin(String hashedPin) {
        this.hashedPin = hashedPin;
    }

    public boolean isPinProtected() {
        return pinProtected;
    }

    public void setPinProtected(boolean pinProtected) {
        this.pinProtected = pinProtected;
    }

    public String getPinClue1() {
        return pinClue1;
    }

    public void setPinClue1(String pinClue1) {
        this.pinClue1 = pinClue1;
    }

    public String getPinClue2() {
        return pinClue2;
    }

    public void setPinClue2(String pinClue2) {
        this.pinClue2 = pinClue2;
    }

    public String getPinClue3() {
        return pinClue3;
    }

    public void setPinClue3(String pinClue3) {
        this.pinClue3 = pinClue3;
    }

    public boolean isAllowDownload() {
        return allowDownload;
    }

    public void setAllowDownload(boolean allowDownload) {
        this.allowDownload = allowDownload;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }

    public void setExpiresAt(LocalDateTime expiresAt) {
        this.expiresAt = expiresAt;
    }

    public String getMediaMetadataJson() {
        return mediaMetadataJson;
    }

    public void setMediaMetadataJson(String mediaMetadataJson) {
        this.mediaMetadataJson = mediaMetadataJson;
    }

    public String getPhotoCaptionsJson() {
        return photoCaptionsJson;
    }

    public void setPhotoCaptionsJson(String photoCaptionsJson) {
        this.photoCaptionsJson = photoCaptionsJson;
    }
}
