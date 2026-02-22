# Core Authentication MFA Module

Multi-factor authentication services and orchestration for React integration.

## Overview

The `core-auth-mfa` module provides comprehensive multi-factor authentication capabilities including TOTP, SMS, backup codes, and unified orchestration. It supports enrollment, verification, and recovery workflows.

## Installation

```bash
npm install @quiet-space/core-auth-mfa
```

## Quick Start

```typescript
import { 
  createDefaultMFAOrchestrator,
  MFAMethodType
} from '@quiet-space/core-auth-mfa';

// Create MFA orchestrator
const mfa = createDefaultMFAOrchestrator();

// Get available methods for user
const methods = await mfa.getAvailableMethods('user-123');
console.log('Available MFA methods:', methods);
```

## Features

### MFA Orchestration
- **UnifiedMFAOrchestrator** - Main MFA service
- **Multiple Methods** - TOTP, SMS, backup codes
- **Device Management** - Device enrollment and tracking
- **Challenge System** - Secure challenge generation and verification
- **Recovery Options** - Backup codes and account recovery

### MFA Methods
- **TOTP** - Time-based one-time passwords
- **SMS** - SMS message verification
- **Backup Codes** - Printable backup codes
- **Email** - Email verification (future)

### Factory Functions
- `createDefaultMFAOrchestrator()` - Default configuration
- `createCustomMFAOrchestrator(config)` - Custom configuration
- `createTestMFAOrchestrator()` - Testing environment

### Type Safety
- Comprehensive TypeScript definitions
- Type-safe method parameters
- Proper error handling
- Validation of enrollment data

## Usage Examples

### TOTP Enrollment

```typescript
import { 
  createDefaultMFAOrchestrator,
  MFAMethodType
} from '@quiet-space/core-auth-mfa';

async function enrollTOTP(userId: string) {
  const mfa = createDefaultMFAOrchestrator();
  
  try {
    // Enroll user in TOTP
    const enrollment = await mfa.enrollMethod(userId, MFAMethodType.TOTP, {
      label: 'My Phone',
      algorithm: 'SHA1'
    });
    
    if (enrollment.success) {
      console.log('TOTP enrollment successful');
      console.log('Secret key (save securely):', enrollment.data.secret);
      console.log('QR code URL:', enrollment.data.qrCodeUrl);
      
      // Show QR code to user (in real app)
      return enrollment.data;
    } else {
      console.error('TOTP enrollment failed:', enrollment.error);
      throw new Error(enrollment.error.message);
    }
  } catch (error) {
    console.error('MFA enrollment error:', error);
    throw error;
  }
}

// Usage
const enrollment = await enrollTOTP('user-123');
```

### SMS MFA

```typescript
import { createCustomMFAOrchestrator, MFAMethodType } from '@quiet-space/core-auth-mfa';

async function enrollSMS(userId: string, phoneNumber: string) {
  const mfa = createCustomMFAOrchestrator({
    smsService: {
      provider: 'twilio',
      apiKey: process.env.TWILIO_API_KEY,
      fromNumber: process.env.TWILIO_FROM_NUMBER
    }
  });
  
  try {
    // Enroll user in SMS MFA
    const enrollment = await mfa.enrollMethod(userId, MFAMethodType.SMS, {
      phoneNumber,
      countryCode: '+1'
    });
    
    if (enrollment.success) {
      console.log('SMS enrollment successful');
      return enrollment.data;
    } else {
      console.error('SMS enrollment failed:', enrollment.error);
      throw new Error(enrollment.error.message);
    }
  } catch (error) {
    console.error('SMS enrollment error:', error);
    throw error;
  }
}

// Usage
const enrollment = await enrollSMS('user-123', '+1234567890');
```

### MFA Verification

```typescript
import { createDefaultMFAOrchestrator, MFAMethodType } from '@quiet-space/core-auth-mfa';

async function verifyMFA(userId: string, methodType: MFAMethodType, verificationData: any) {
  const mfa = createDefaultMFAOrchestrator();
  
  try {
    // Verify MFA challenge
    const verification = await mfa.verifyChallenge(userId, methodType, verificationData);
    
    if (verification.success) {
      console.log('MFA verification successful');
      
      if (verification.data.newToken) {
        console.log('New token issued:', verification.data.newToken);
        return {
          success: true,
          data: {
            token: verification.data.newToken,
            verified: true
          }
        };
      }
      
      return {
        success: true,
        data: {
          verified: true
        }
      };
    } else {
      console.error('MFA verification failed:', verification.error);
      throw new Error(verification.error.message);
    }
  } catch (error) {
    console.error('MFA verification error:', error);
    throw error;
  }
}

// Usage
const result = await verifyMFA('user-123', MFAMethodType.TOTP, {
  code: '123456'
});
```

### Backup Codes

```typescript
import { createDefaultMFAOrchestrator, MFAMethodType } from '@quiet-space/core-auth-mfa';

async function generateBackupCodes(userId: string) {
  const mfa = createDefaultMFAOrchestrator();
  
  try {
    // Generate backup codes
    const enrollment = await mfa.enrollMethod(userId, MFAMethodType.BACKUP_CODE, {
      count: 10,
      codeLength: 8
    });
    
    if (enrollment.success) {
      console.log('Backup codes generated');
      console.log('Codes (save securely):', enrollment.data.backupCodes);
      return enrollment.data;
    } else {
      console.error('Backup codes generation failed:', enrollment.error);
      throw new Error(enrollment.error.message);
    }
  } catch (error) {
    console.error('Backup codes error:', error);
    throw error;
  }
}

// Usage
const backupCodes = await generateBackupCodes('user-123');
```

### Complete MFA Flow

```typescript
import { 
  createDefaultMFAOrchestrator,
  MFAMethodType
} from '@quiet-space/core-auth-mfa';

async function completeMFAFlow(userId: string) {
  const mfa = createDefaultMFAOrchestrator();
  
  try {
    // 1. Get available methods
    const availableMethods = await mfa.getAvailableMethods(userId);
    console.log('Available methods:', availableMethods);
    
    // 2. Enroll TOTP
    if (availableMethods.includes(MFAMethodType.TOTP)) {
      const totpEnrollment = await mfa.enrollMethod(userId, MFAMethodType.TOTP, {
        label: 'Authenticator App'
      });
      
      if (totpEnrollment.success) {
        console.log('TOTP enrolled successfully');
        
        // 3. Send verification
        const totpVerification = await mfa.verifyChallenge(userId, MFAMethodType.TOTP, {
          code: '123456' // User enters from authenticator app
        });
        
        if (totpVerification.success) {
          console.log('MFA setup complete');
          return totpVerification.data;
        }
      }
    }
    
    throw new Error('MFA setup failed');
  } catch (error) {
    console.error('MFA flow error:', error);
    throw error;
  }
}

// Usage
const mfaSetup = await completeMFAFlow('user-123');
```

## Bundle Information

### Tree Shaking
Import only the MFA functionality you need:

```typescript
// Import only TOTP
import { createDefaultMFAOrchestrator, MFAMethodType } from '@quiet-space/core-auth-mfa';

// Import only SMS
import { createCustomMFAOrchestrator } from '@quiet-space/core-auth-mfa';
```

### Bundle Size
- **Module Size**: 1,160 bytes
- **Gzipped**: ~600 bytes
- **Dependencies**: 0 (re-exports from core-authentication)
- **Tree Shaking**: Full support

## Security Considerations

- Store backup codes securely
- Use encrypted communication channels
- Implement rate limiting for MFA attempts
- Log all MFA activities for audit
- Use time-based codes with sufficient entropy

## Best Practices

- Always verify user identity before MFA enrollment
- Provide clear instructions for MFA setup
- Offer multiple MFA methods for accessibility
- Implement proper recovery mechanisms
- Use secure backup for MFA secrets

---

**Version**: 1.0.0  
**Last Updated**: February 22, 2026
