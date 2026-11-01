package com.wishvault.service;

import com.wishvault.model.WishEntity;
import com.wishvault.repository.WishRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class PurgeExpiredWishesTask {

    private final WishRepository wishRepository;
    private final WishService wishService;

    public PurgeExpiredWishesTask(WishRepository wishRepository, WishService wishService) {
        this.wishRepository = wishRepository;
        this.wishService = wishService;
    }

    /**
     * Executes every hour to permanently scrub expired wishes from storage and database.
     */
    @Scheduled(cron = "${wishvault.purge.cron}")
    public void purgeExpiredMemories() {
        LocalDateTime now = LocalDateTime.now();
        List<WishEntity> expiredWishes = wishRepository.findAllByExpiresAtBefore(now);
        
        if (!expiredWishes.isEmpty()) {
            System.out.println("[WishVault Security] Purging " + expiredWishes.size() + " expired birthday vaults...");
            for (WishEntity wish : expiredWishes) {
                wishService.purgeWish(wish);
            }
            System.out.println("[WishVault Security] All expired files and data permanently destroyed.");
        }
    }
}
