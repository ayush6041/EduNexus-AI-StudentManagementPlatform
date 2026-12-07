package com.ayush.SMS.Security;

import com.ayush.SMS.Entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {

    private static final Logger log = LoggerFactory.getLogger(JwtService.class);

    private final SecretKey key;
    private final long expirationMillis;

    public JwtService(@Value("${app.jwt.secret}") String secret,
                      @Value("${app.jwt.expiration-minutes:60}") long expirationMinutes) {
        byte[] bytes = secret.getBytes(StandardCharsets.UTF_8);
        if (bytes.length < 32) {
            throw new IllegalStateException("app.jwt.secret (JWT_SECRET) must be at least 32 characters long");
        }
        if (secret.startsWith("DEV-ONLY")) {
            log.warn("Using the built-in development JWT secret. Set JWT_SECRET before deploying.");
        }
        if (expirationMinutes <= 0) {
            throw new IllegalStateException(
                    "app.jwt.expiration-minutes must be greater than 0"
            );
        }

        this.key = Keys.hmacShaKeyFor(bytes);

        try {
            this.expirationMillis = Math.multiplyExact(expirationMinutes, 60_000L);
        } catch (ArithmeticException e) {
            throw new IllegalStateException(
                    "app.jwt.expiration-minutes value is too large"
            );
        };
    }

    public String generateToken(User user) {
        Date now = new Date();

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("role", user.getRole().name())
                .claim("uid", user.getId())
                .claim("tokenVersion", user.getTokenVersion())
                .issuedAt(now)
                .expiration(new Date(now.getTime() + expirationMillis))
                .signWith(key)
                .compact();
    }

    /** Throws io.jsonwebtoken.JwtException when the token is invalid or expired. */
    public Claims parse(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }
}
