
package com.ayush.SMS.Security;

import com.ayush.SMS.Exception.ApiException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.List;
import java.util.UUID;

@Component
public class RateLimiter {

    private static final String KEY_PREFIX = "edunexus:rate-limit:";

    private static final DefaultRedisScript<Long> RATE_LIMIT_SCRIPT =
            new DefaultRedisScript<>("""
                    local key = KEYS[1]
                    local maxRequests = tonumber(ARGV[1])
                    local windowMillis = tonumber(ARGV[2])
                    local requestId = ARGV[3]

                    local redisTime = redis.call('TIME')
                    local now = redisTime[1] * 1000
                              + math.floor(redisTime[2] / 1000)

                    local cutoff = now - windowMillis

                    redis.call('ZREMRANGEBYSCORE', key, '-inf', cutoff)

                    local count = redis.call('ZCARD', key)

                    if count >= maxRequests then
                        return 0
                    end

                    redis.call('ZADD', key, now, requestId)
                    redis.call('PEXPIRE', key, windowMillis)

                    return 1
                    """, Long.class);

    private final StringRedisTemplate redisTemplate;

    public RateLimiter(StringRedisTemplate redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    public void check(String key, int maxRequests, long windowMillis) {

        if (key == null || key.isBlank()) {
            throw new IllegalArgumentException("Rate limit key cannot be empty");
        }

        if (maxRequests <= 0 || windowMillis <= 0) {
            throw new IllegalArgumentException(
                    "Rate limit values must be greater than zero"
            );
        }

        String redisKey = KEY_PREFIX + hash(key);

        Long allowed = redisTemplate.execute(
                RATE_LIMIT_SCRIPT,
                List.of(redisKey),
                String.valueOf(maxRequests),
                String.valueOf(windowMillis),
                UUID.randomUUID().toString()
        );

        if (allowed == null || allowed != 1L) {
            throw ApiException.tooMany(
                    "Too many attempts. Please wait a few minutes and try again."
            );
        }
    }

    private String hash(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                    value.getBytes(StandardCharsets.UTF_8)
            );

            return HexFormat.of().formatHex(hash);

        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(
                    "SHA-256 algorithm is unavailable", e
            );
        }
    }
}
