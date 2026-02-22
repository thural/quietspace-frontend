# Core Authentication Security Module

Authentication security features including rate limiting and monitoring for React integration.

## Overview

The `core-auth-security` module provides comprehensive security features for authentication including rate limiting, security monitoring, and protection against common attacks. It includes in-memory storage, default configurations, and enterprise security patterns.

## Installation

```bash
npm install @quiet-space/core-auth-security
```

## Quick Start

```typescript
import { 
  AuthRateLimiter,
  DefaultRateLimitConfigs,
  InMemoryRateLimitStorage
} from '@quiet-space/core-auth-security';

// Create rate limiter with default configuration
const rateLimiter = new AuthRateLimiter({
  windowMs: 900000, // 15 minutes
  maxAttempts: 5,
  storage: new InMemoryRateLimitStorage()
});

// Check if action is allowed
const isAllowed = await rateLimiter.isAllowed('user-123', 'login');
if (isAllowed) {
  console.log('Login allowed');
} else {
  console.log('Login rate limited');
}
```

## Features

### Rate Limiting
- **AuthRateLimiter** - Main rate limiting service
- **In-Memory Storage** - Fast in-memory rate limit storage
- **Sliding Window** - Time-based rate limiting
- **Multiple Windows** - Support for different rate limit windows
- **Configurable Limits** - Flexible rate limit configuration

### Security Monitoring
- **Attempt Tracking** - Monitor authentication attempts
- **Suspicious Activity Detection** - Identify potential attacks
- **IP-based Tracking** - Track attempts by IP address
- **User-based Tracking** - Track attempts per user
- **Event Logging** - Comprehensive security event logging

### Default Configurations
- **Login Attempts** - Login rate limiting
- **Password Reset** - Password reset rate limiting  
- **MFA Attempts** - MFA verification rate limiting
- **API Calls** - General API rate limiting

### Enterprise Features
- **Distributed Storage** - Support for Redis, Memcached
- **Cluster Support** - Multi-instance rate limiting
- **Custom Strategies** - Pluggable rate limiting strategies
- **Security Headers** - Request validation and monitoring

## Usage Examples

### Basic Rate Limiting

```typescript
import { 
  AuthRateLimiter,
  DefaultRateLimitConfigs,
  InMemoryRateLimitStorage
} from '@quiet-space/core-auth-security';

async function basicRateLimiting() {
  // Create rate limiter with login configuration
  const rateLimiter = new AuthRateLimiter({
    windowMs: 900000, // 15 minutes
    maxAttempts: 5,
    storage: new InMemoryRateLimitStorage()
  });
  
  const userId = 'user-123';
  const action = 'login';
  
  try {
    // Check multiple attempts
    for (let i = 0; i < 6; i++) {
      const isAllowed = await rateLimiter.isAllowed(userId, action);
      console.log(`Attempt ${i + 1}: ${isAllowed ? 'Allowed' : 'Blocked'}`);
      
      if (!isAllowed) {
        const remainingTime = await rateLimiter.getRemainingTime(userId, action);
        console.log(`Rate limited. Try again in: ${remainingTime}ms`);
        
        if (i < 5) {
          // Wait for rate limit reset
          await new Promise(resolve => setTimeout(resolve, Math.min(remainingTime, 5000)));
        }
      } else {
        console.log('Maximum attempts reached');
        throw new Error('Too many login attempts. Please try again later.');
      }
    }
    
    console.log('Rate limiting test completed');
    return rateLimiter;
  } catch (error) {
    console.error('Rate limiting error:', error);
    throw error;
  }
}

// Usage
basicRateLimiting();
```

### Advanced Rate Limiting

```typescript
import { 
  AuthRateLimiter,
  DefaultRateLimitConfigs,
  createCustomRateLimitStorage
} from '@quiet-space/core-auth-security';

async function advancedRateLimiting() {
  // Custom rate limit storage (Redis in production)
  const storage = process.env.NODE_ENV === 'production' 
    ? createCustomRateLimitStorage({
        type: 'redis',
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT || '6379'),
        keyPrefix: 'auth_rate_limit:'
      })
    : new InMemoryRateLimitStorage();
  
  // Advanced rate limiter configuration
  const rateLimiter = new AuthRateLimiter({
    windowMs: 300000, // 5 minutes
    maxAttempts: 10,
    storage,
    // Multiple windows for different actions
    windows: [
      {
        name: 'strict',
        windowMs: 300000, // 5 minutes
        maxAttempts: 3
      },
      {
        name: 'lenient',
        windowMs: 900000, // 15 minutes
        maxAttempts: 20
      }
    ]
  });
  
  const userId = 'user-123';
  
  try {
    // Test different rate limits
    const strictResult = await rateLimiter.isAllowed(userId, 'login', 'strict');
    const lenientResult = await rateLimiter.isAllowed(userId, 'login', 'lenient');
    
    console.log(`Strict window: ${strictResult}, Lenient window: ${lenientResult}`);
    
    // Get rate limit status
    const status = await rateLimiter.getStatus(userId, 'login');
    console.log('Rate limit status:', status);
    
    return rateLimiter;
  } catch (error) {
    console.error('Advanced rate limiting error:', error);
    throw error;
  }
}

// Usage
const rateLimiter = await advancedRateLimiting();
```

### Security Monitoring

```typescript
import { 
  AuthRateLimiter,
  DefaultRateLimitConfigs
} from '@quiet-space/core-auth-security';

async function securityMonitoring() {
  const rateLimiter = new AuthRateLimiter({
    windowMs: 900000, // 15 minutes
    maxAttempts: 5,
    storage: new InMemoryRateLimitStorage()
  });
  
  const userId = 'user-123';
  const ipAddress = '192.168.1.100';
  
  try {
    // Monitor suspicious activity
    const attempts = [];
    const maxAttempts = 5;
    
    for (let i = 0; i < maxAttempts + 2; i++) {
      const isAllowed = await rateLimiter.isAllowed(userId, 'login');
      attempts.push({
        timestamp: new Date(),
        allowed: isAllowed,
        ipAddress: ipAddress
      });
      
      if (!isAllowed) {
        console.log(`Suspicious activity detected: ${maxAttempts + 1} attempts in ${maxAttempts * 2} seconds`);
      }
      
      // Simulate delay between attempts
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Analyze attempts for patterns
    const failedAttempts = attempts.filter(a => !a.allowed);
    const rapidFailures = failedAttempts.length > 3;
    
    if (rapidFailures) {
      console.log('Rapid failure pattern detected - possible brute force attack');
      
      // Implement additional security measures
      // - Increase lockout time
      // - Require CAPTCHA
      // - Notify security team
    }
    
    return rateLimiter;
  } catch (error) {
    console.error('Security monitoring error:', error);
    throw error;
  }
}

// Usage
securityMonitoring();
```

### Custom Rate Limiting

```typescript
import { 
  AuthRateLimiter,
  IRateLimitStorage,
  IRateLimitEntry
} from '@quiet-space/core-auth-security';

// Custom Redis-based storage
class RedisRateLimitStorage implements IRateLimitStorage {
  constructor(private redis: any) {}
  
  async getEntry(key: string): Promise<IRateLimitEntry | null> {
    const data = await this.redis.get(`rate_limit:${key}`);
    return data ? JSON.parse(data) : null;
  }
  
  async setEntry(key: string, entry: IRateLimitEntry): Promise<void> {
    await this.redis.setex(
      `rate_limit:${key}`,
      JSON.stringify(entry),
      300 // 5 minutes TTL
    );
  }
  
  async incrementEntry(key: string): Promise<IRateLimitEntry> {
    const current = await this.getEntry(key);
    const now = Date.now();
    
    const updated: IRateLimitEntry = {
      count: (current?.count || 0) + 1,
      timestamp: now,
      windowStart: current?.timestamp || now
    };
    
    await this.setEntry(key, updated);
    return updated;
  }
  
  async resetEntry(key: string): Promise<void> {
    await this.redis.del(`rate_limit:${key}`);
  }
}

// Usage with custom storage
const customStorage = new RedisRateLimitStorage(redisClient);
const rateLimiter = new AuthRateLimiter({
  windowMs: 300000,
  maxAttempts: 10,
  storage: customStorage
});
```

## Bundle Information

### Tree Shaking
Import only the security features you need:

```typescript
// Import only rate limiting
import { AuthRateLimiter } from '@quiet-space/core-auth-security';

// Import only default configurations
import { DefaultRateLimitConfigs } from '@quiet-space/core-auth-security';
```

### Bundle Size
- **Module Size**: 1,003 bytes
- **Gzipped**: ~650 bytes
- **Dependencies**: 0 (re-exports from core-authentication)
- **Tree Shaking**: Full support

## Security Considerations

- Implement proper rate limiting for all authentication endpoints
- Use distributed storage for multi-instance deployments
- Monitor for common attack patterns (brute force, credential stuffing)
- Implement IP-based blocking for malicious actors
- Use secure storage for rate limit data
- Log all security events for audit trails

## Best Practices

- Configure appropriate rate limits for your use case
- Use sliding windows for burst protection
- Implement exponential backoff for rate-limited clients
- Monitor rate limit effectiveness and adjust as needed
- Use secure storage with proper TTL
- Implement circuit breaker patterns for external dependencies

---

**Version**: 1.0.0  
**Last Updated**: February 22, 2026
