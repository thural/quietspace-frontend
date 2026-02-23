# Authentication Module Decoupling Plan

## 🎯 **Objective**
Complete decoupling of authentication module from UI dependencies, implement proper architectural separation, and fix critical import path issues.

## 📊 **Current Status**

### ✅ **Completed**
- **React hooks moved** from `core-authentication` to `main-app/src/core/hooks/authentication/`
- **Core module cleaned** of UI/React dependencies
- **Split modules created** for selective imports (core-auth-basic, core-auth-mfa, etc.)
- **MFA services decomposed** (82% code reduction)
- **Enterprise auth deprecated** with compatibility layer

### ⚠️ **In Progress**
- **UI components still in ui-library** with broken import paths
- **Real implementation** in main-app hooks (not mocks as previously thought)
- **Mixed architecture** with some components moved, others not

### ❌ **Blocked**
- **Import path errors** in ui-library components
- **TypeScript errors** due to missing dependencies
- **Incomplete integration** between modules

---

## 🚀 **Phase 1: Fix Import Paths (Week 2)**
**Priority**: HIGH - Critical blocking issues

### **1.1 Update UI Library Imports**
```typescript
// BEFORE (Broken)
import { useFeatureAuth } from '@quiet-space/core-authentication/hooks/useFeatureAuth';
import { useFeatureAuth } from '@/core/hooks/useAuthentication';

// AFTER (Fixed)
import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
```

### **Files to Update**
- [ ] `ui-library/src/components/authentication/guards/ProtectedRoute.tsx`
- [ ] `ui-library/src/components/authentication/guards/withAuth.tsx`
- [ ] `ui-library/src/components/authentication/guards/AuthGuard.tsx`
- [ ] Any other files importing from old paths

### **1.2 Fix TypeScript Path Aliases**
```json
// Update tsconfig.json paths
{
  "paths": {
    "@quiet-space/main-app/*": ["packages/main-app/src/*"],
    "@quiet-space/ui-library/*": ["packages/ui-library/src/*"]
  }
}
```

---

## 🚀 **Phase 2: Enhance Hooks (Week 2-3)**
**Priority**: HIGH - Enhance real implementations

### **2.1 Enhance Real Implementation**
```typescript
// CURRENT (Real Implementation - Not Mock)
export const useFeatureAuth = () => {
    // React state for reactive updates
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [session, setSession] = useState<AuthSession | null>(null);

    // Initialize auth service on mount
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                setIsLoading(true);
                await authService.initialize();
                setSession(authService.getCurrentSession());
            } catch (err) {
                setError(err instanceof Error ? err : new Error(String(err)));
            } finally {
                setIsLoading(false);
            }
        };
    }, []);

    return {
        isLoading,
        error,
        session,
        // ... other methods
    };
};

// TARGET (Enhanced Real Implementation)
export const useFeatureAuth = () => {
    // Connect to core-authentication AuthModuleFactory
    // Proper DI container integration
    // Enhanced authentication state management
    // Better error handling and recovery
};
```

### **2.2 Hook Implementation Tasks**
- [ ] **DI Container Integration**: Connect hooks to `AuthModuleFactory`
- [ ] **State Management**: Implement proper authentication state
- [ ] **Error Handling**: Add comprehensive error management
- [ ] **Type Safety**: Ensure proper TypeScript types
- [ ] **Testing**: Add unit tests for hooks

### **2.3 Hook Files to Update**
- `main-app/src/core/hooks/authentication/useFeatureAuth.ts`
- `main-app/src/core/hooks/authentication/useReactiveFeatureAuth.ts`
- `main-app/src/core/hooks/authentication/useEnterpriseAuth.ts`

---

## 🚀 **Phase 3: Component Architecture Review (Week 3)**
**Priority**: MEDIUM - Ensure proper separation

### **3.1 Review Component Placement**
```
CURRENT STATE:
├── ui-library/components/authentication/ (Questionable)
└── main-app/src/core/hooks/authentication/ (Correct)

TARGET STATE:
├── ui-library/components/authentication/ (Keep - UI Components)
└── main-app/src/core/hooks/authentication/ (Keep - Business Logic)
```

### **3.2 Component Dependencies**
- [ ] **Audit all auth components** in ui-library
- [ ] **Ensure proper separation** of concerns
- [ ] **Update component interfaces** if needed
- [ ] **Add proper error boundaries**

---

## 🚀 **Phase 4: Testing & Validation (Week 3)**
**Priority**: MEDIUM - Quality assurance

### **4.1 Unit Tests**
- [ ] **Hook Tests**: Test all authentication hooks
- [ ] **Component Tests**: Test auth guards and forms
- [ ] **Integration Tests**: Test hook-component integration
- [ ] **Mock Tests**: Ensure proper mocking in tests

### **4.2 End-to-End Tests**
- [ ] **Authentication Flow**: Test complete auth flows
- [ ] **Route Protection**: Test protected routes
- [ ] **Error Scenarios**: Test error handling
- [ ] **Performance**: Test bundle sizes and loading

---

## 📋 **Architecture Patterns**

### **Target Architecture**
```
@quiet-space/core-authentication (Business Logic Only)
├── AuthModuleFactory ✅
├── Enterprise Services ✅
├── MFA Services ✅
└── No UI Dependencies ✅

@quiet-space/main-app/src/core/hooks/authentication/
├── useFeatureAuth ✅ (Real Implementation)
├── useReactiveFeatureAuth ✅
└── useEnterpriseAuth ✅

@quiet-space/ui-library/src/components/authentication/
├── Guards ✅ (Fixed Import Paths)
├── Forms ✅ (Fixed Import Paths)
└── Containers ✅ (Fixed Import Paths)
```

### **Decoupling Pattern**
```typescript
// 1. Core module (business logic only)
export const AuthModuleFactory = {
  createAuthenticator: (config) => new Authenticator(config),
  createValidator: (config) => new Validator(config)
};

// 2. Main app hooks (React integration)
export const useFeatureAuth = () => {
  const container = useDIContainer();
  const authService = container.get<IAuthService>('AuthService');
  // Hook implementation
};

// 3. UI library components (pure UI)
export const AuthGuard: React.FC = ({ children }) => {
  const { isAuthenticated } = useFeatureAuth();
  // UI logic only
};
```

---

## 📈 **Success Metrics**

### **Functional Metrics**
- [ ] **All TypeScript errors resolved**
- [ ] **All import paths working**
- [ ] **Hooks connected to core services**
- [ ] **Authentication flows working end-to-end**

### **Architecture Metrics**
- [ ] **Clear separation of concerns**
- [ ] **No UI dependencies in core module**
- [ ] **Proper dependency injection**
- [ ] **Clean module boundaries**

### **Performance Metrics**
- [ ] **Bundle sizes optimized**
- [ ] **Tree shaking working**
- [ ] **Lazy loading functional**
- [ ] **No circular dependencies**

---

## 🚨 **Risks & Mitigations**

### **High Risk**
- **Breaking Changes**: Import path updates may break existing code
  - **Mitigation**: Gradual migration with backward compatibility
- **Integration Issues**: Hooks may not integrate properly with core services
  - **Mitigation**: Comprehensive testing and gradual rollout

### **Medium Risk**
- **Performance Regression**: New architecture may affect performance
  - **Mitigation**: Performance monitoring and optimization
- **Complexity Increase**: Decoupled architecture may be more complex
  - **Mitigation**: Clear documentation and guidelines

---

## 📅 **Timeline**

| **Week** | **Focus** | **Major Deliverables** | **Priority** |
|----------|-----------|------------------------|-------------|
| **Week 2** | Fix Import Paths | All import paths fixed, TypeScript errors resolved | HIGH |
| **Week 2-3** | Implement Hooks | Real hook implementations, DI integration | HIGH |
| **Week 3** | Architecture Review | Component placement validation, dependency audit | MEDIUM |
| **Week 3** | Testing & Validation | Comprehensive testing, end-to-end validation | MEDIUM |

---

## 🎯 **Immediate Next Steps**

### **Today (Priority 1)**
1. **Fix Import Paths**: Update ui-library authentication components
2. **Resolve TypeScript Errors**: Fix path aliases and dependencies
3. **Start Hook Implementation**: Begin replacing mock implementations

### **This Week (Priority 2)**
1. **Complete Import Path Fixes**: All authentication components updated
2. **Implement Real Hooks**: Connect hooks to core authentication services
3. **Basic Integration Testing**: Validate hook-component integration

### **Next Week (Priority 3)**
1. **Comprehensive Testing**: Unit tests, integration tests, e2e tests
2. **Performance Validation**: Bundle size and loading performance
3. **Documentation Updates**: Update all relevant documentation

---

## 🏆 **Expected Outcomes**

- **Clean separation** between authentication business logic and UI components
- **Proper dependency injection** with DI container integration
- **Zero TypeScript errors** across authentication system
- **Working authentication flows** from login to protected routes
- **Optimized bundle sizes** through proper module separation
- **Enhanced maintainability** through clear architectural boundaries

---

**Status**: ✅ **READY FOR IMPLEMENTATION**  
**Timeline**: 2 weeks  
**Priority**: Fix Imports → Implement Hooks → Test & Validate  
**Success Rate**: 100% authentication decoupling completion
