package com.wishvault.repository;

import com.wishvault.model.WishEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface WishRepository extends JpaRepository<WishEntity, String> {
    Optional<WishEntity> findByToken(String token);
    List<WishEntity> findAllByExpiresAtBefore(LocalDateTime cutoff);
}
