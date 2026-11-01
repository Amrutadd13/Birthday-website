package com.wishvault;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class WishVaultApplication {

    public static void main(String[] args) {
        SpringApplication.run(WishVaultApplication.class, args);
        System.out.println("==================================================");
        System.out.println("  WishVault Backend Running at http://localhost:8080");
        System.out.println("  Ready to safely store encrypted birthday memories!");
        System.out.println("==================================================");
    }
}
