# Bundle Optimization Plan

## Overview

Current split bundles are re-exports from main module. For true bundle optimization, we need to move actual implementations to separate entry points while maintaining all functionality.

## Current State Analysis

### Current Bundle Structure
```
packages/@quiet-space/core-authentication/src/
├── AuthModule.ts (268 lines, 8,401 bytes)
├── AuthOrchestrator.ts (367 lines, 12,569 bytes)
├── ProviderManager.ts (26,874 bytes)
├── AuthValidator.ts (40,350 bytes)
├── mfa/ (17 files, ~50,000 bytes)
├── providers/ (7 files, ~160,000 bytes)
├── security/ (2 files, ~1,000 bytes)
├── utils/ (2 files, ~15,000 bytes)
├── constants/ (4 files, ~5,000 bytes)
├── interfaces/ (7 files, ~10,000 bytes)
├── features/ (4 files, re-exports only)
├── enterprise/ (3 files, ~20,000 bytes)
├── config/ (3 files, ~8,000 bytes)
├── types/ (1 file, ~2,000 bytes)
├── docs/ (5 files, ~2,000 bytes)
├── index.ts (183 lines, 4,201 bytes)
```

### Current Split Bundles (Re-exports Only)
- **basic**: 1,512 bytes - Re-exports from main module
- **mfa**: 1,160 bytes - Re-exports from main module  
- **providers**: 963 bytes - Re-exports from main module
- **security**: 1,003 bytes - Re-exports from main module
- **workflows**: (not implemented yet)

## Bundle Optimization Strategy

### Phase 3.1: Move Core Implementations

#### 1. Extract Core Authentication Logic
Move core authentication logic to dedicated entry points:
- `core-auth-essentials` - Basic auth without providers
- `core-auth-orchestrator` - Main orchestrator
- `core-auth-validator` - Validation services
- `core-auth-repository` - Data repository implementation

#### 2. Extract Provider Implementations
Move provider implementations to dedicated entry points:
- `core-auth-jwt-provider` - JWT provider implementation
- `core-auth-oauth-provider` - OAuth provider implementation
- `core-auth-ldap-provider` - LDAP provider implementation
- `core-auth-saml-provider` - SAML provider implementation

#### 3. Extract MFA Implementations
Move MFA implementations to dedicated entry points:
- `core-auth-totp` - TOTP implementation
- `core-auth-sms` - SMS implementation
- `core-auth-backup-codes` - Backup codes implementation

#### 4. Extract Security Implementations
Move security implementations to dedicated entry points:
- `core-auth-rate-limiter` - Rate limiting implementation
- `core-auth-security-service` - Security service implementation

### Phase 3.2: Update Bundle Configuration

#### 1. Update vite.config.ts
Add new entry points for true bundle splitting:
```typescript
entry: {
  'index': resolve(__dirname, 'src/index.ts'),
  'essentials': resolve(__dirname, 'src/essentials/index.ts'),
  'orchestrator': resolve(__dirname, 'src/orchestrator/index.ts'),
  'validator': resolve(__dirname, 'src/validator/index.ts'),
  'repository': resolve(__dirname, 'src/repository/index.ts'),
  'jwt-provider': resolve(__dirname, 'src/providers/jwt/index.ts'),
  'oauth-provider': resolve(__dirname, 'src/providers/oauth/index.ts'),
  'ldap-provider': resolve(__dirname, 'src/providers/ldap/index.ts'),
  'saml-provider': resolve(__dirname, 'src/providers/saml/index.ts'),
  'totp': resolve(__dirname, 'src/mfa/totp/index.ts'),
  'sms': resolve(__dirname, 'src/mfa/sms/index.ts'),
  'backup-codes': resolve(__dirname, 'src/mfa/backup-codes/index.ts'),
  'rate-limiter': resolve(__dirname, 'src/security/rate-limiter/index.ts'),
  'security-service': resolve(__dirname, 'src/security/security-service/index.ts'),
  // Keep existing re-export bundles for backward compatibility
  'basic': resolve(__dirname, 'src/features/basic/index.ts'),
  'mfa': resolve(__dirname, 'src/features/mfa/index.ts'),
  'providers': resolve(__dirname, 'src/features/providers/index.ts'),
  'security': resolve(__dirname, 'src/features/security/index.ts'),
  'workflows': resolve(__dirname, 'src/features/workflows/index.ts')
}
```

#### 2. Update package.json exports
Add new exports for optimized bundles:
```json
"exports": {
  ".": { "types": "./dist/index.d.ts", "import": "./dist/index.es.js", "require": "./dist/index.cjs.js" },
  "./essentials": { "types": "./dist/essentials.d.ts", "import": "./dist/essentials.es.js", "require": "./dist/essentials.cjs.js" },
  "./orchestrator": { "types": "./dist/orchestrator.d.ts", "import": "./dist/orchestrator.es.js", "require": "./dist/orchestrator.cjs.js" },
  // ... other bundles
}
```

### Phase 3.3: Create Entry Point Files

#### 1. Create Essentials Bundle
Create `src/essentials/index.ts` with:
- AuthModuleFactory
- Basic utilities
- Core constants
- Essential types

#### 2. Create Orchestrator Bundle
Create `src/orchestrator/index.ts` with:
- AuthOrchestrator class
- Core interfaces
- Factory functions

#### 3. Create Provider Bundles
Create individual provider bundles:
- `src/providers/jwt/index.ts`
- `src/providers/oauth/index.ts`
- `src/providers/ldap/index.ts`
- `src/providers/saml/index.ts`

#### 4. Create MFA Bundles
Create individual MFA service bundles:
- `src/mfa/totp/index.ts`
- `src/mfa/sms/index.ts`
- `src/mfa/backup-codes/index.ts`

#### 5. Create Security Bundles
Create security service bundles:
- `src/security/rate-limiter/index.ts`
- `src/security/security-service/index.ts`

### Phase 3.4: Optimize Bundle Sizes

#### 1. Tree Shaking
Ensure each bundle contains only necessary code
- Remove unused dependencies
- Optimize imports
- Use dynamic imports for optional features

#### 2. Bundle Analysis
Analyze bundle sizes after optimization
- Ensure functionality is preserved
- Compare with current bundle sizes

## Implementation Steps

### Step 1: Create Essentials Bundle
1. Create `src/essentials/index.ts`
2. Move AuthModuleFactory and basic utilities
3. Add core constants and types
4. Test bundle functionality

### Step 2: Create Orchestrator Bundle
1. Create `src/orchestrator/index.ts`
2. Move AuthOrchestrator class
3. Add core interfaces
4. Test orchestrator functionality

### Step 3: Create Provider Bundles
1. Create individual provider bundles
2. Move provider implementations
3. Test each provider independently

### Step 4: Create MFA Bundles
1. Create individual MFA service bundles
2. Move MFA implementations
3. Test each MFA service independently

### Step 5: Create Security Bundles
1. Create security service bundles
2. Move security implementations
3. Test security features independently

### Step 6: Update Configuration
1. Update vite.config.ts with new entry points
2. Update package.json with new exports
3. Test bundle optimization

## Success Metrics

### Bundle Size Targets
- **essentials**: ~10KB (from 682KB)
- **orchestrator**: ~15KB (from 125KB)
- **individual providers**: ~5KB each
- **individual MFA services**: ~3KB each
- **security services**: ~2KB each

### Functionality Preservation
- All existing functionality maintained
- Backward compatibility preserved
- Clear separation of concerns
- Improved tree shaking support

## Risk Mitigation

### Breaking Changes
- New entry points are additions, not breaking changes
- Existing re-export bundles preserved for compatibility
- Gradual migration path available

### Rollback Strategy
- Keep original files until optimization is verified
- Feature flags for gradual rollout
- Comprehensive testing before deployment

## Next Steps

1. Create essentials bundle
2. Update vite configuration
3. Test bundle functionality
4. Continue with other bundles
5. Update package.json exports

Ready to proceed with implementation when you confirm.
