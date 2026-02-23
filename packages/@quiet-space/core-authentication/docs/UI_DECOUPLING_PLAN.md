# Authentication Module Decoupling Plan

## 📋 **OVERVIEW**

This document outlines the plan for completing the UI decoupling from the core authentication module and implementing proper architectural separation.

---

## 🎯 **CURRENT STATUS**

### ✅ **COMPLETED**
- **React hooks moved** from `core-authentication` to `main-app/src/core/hooks/authentication/`
- **Core module cleaned** of UI/React dependencies
- **Split modules created** for selective imports (core-auth-basic, core-auth-mfa, etc.)

### ⚠️ **IN PROGRESS**
- **UI components still in ui-library** with broken import paths
- **Mock implementation** in main-app hooks
- **Mixed architecture** with some components moved, others not

### ❌ **BLOCKED**
- **Import path errors** in ui-library components
- **TypeScript errors** due to missing dependencies
- **Incomplete integration** between modules

---

## 📊 **ARCHITECTURE ANALYSIS**

### **BEFORE (Monolithic)**
```
@quiet-space/core-authentication (682,849 bytes)
├── Business Logic ✅
├── React Hooks ❌
├── UI Components ❌
└── Dependencies ❌
```

### **AFTER (Target)**
```
@quiet-space/core-authentication (Business Logic Only)
├── AuthModuleFactory ✅
├── Enterprise Services ✅
├── MFA Services ✅
└── No UI Dependencies ✅

@quiet-space/main-app/src/core/hooks/authentication/
├── useFeatureAuth ✅ (Currently Mock)
├── useReactiveFeatureAuth ✅
└── useEnterpriseAuth ✅

@quiet-space/ui-library/src/components/authentication/
├── Guards ✅ (Import Path Issues)
├── Forms ✅ (Import Path Issues)
└── Containers ✅ (Import Path Issues)
```

---

## 🚀 **IMPLEMENTATION PLAN**

### **PHASE 1: FIX IMPORT PATHS** (Priority: HIGH)

#### **1.1 Update UI Library Imports**
```typescript
// BEFORE (Broken)
import { useFeatureAuth } from '@quiet-space/core-authentication/hooks/useFeatureAuth';
import { useFeatureAuth } from '@/core/hooks/useAuthentication';

// AFTER (Fixed)
import { useFeatureAuth } from '@quiet-space/main-app/src/core/hooks/authentication';
```

**Files to Update:**
- [ ] `ui-library/src/components/authentication/guards/ProtectedRoute.tsx`
- [ ] `ui-library/src/components/authentication/guards/withAuth.tsx`
- [ ] `ui-library/src/components/authentication/guards/AuthGuard.tsx`
- [ ] Any other files importing from old paths

#### **1.2 Fix TypeScript Path Aliases**
```json
// TODO: Update tsconfig.json paths
{
  "paths": {
    "@quiet-space/main-app/*": ["packages/main-app/src/*"],
    "@quiet-space/ui-library/*": ["packages/ui-library/src/*"]
  }
}
```

---

### **PHASE 2: IMPLEMENT PROPER HOOKS** (Priority: HIGH)

#### **2.1 Replace Mock Implementation**
```typescript
// CURRENT (Mock)
export const useFeatureAuth = () => {
    // TODO: Implement proper DI container integration
    // Mock localStorage implementation
};

// TARGET (Real Implementation)
export const useFeatureAuth = () => {
    // Connect to core-authentication AuthModuleFactory
    // Proper DI container integration
    // Real authentication state management
};
```

#### **2.2 Hook Implementation Tasks**
- [ ] **DI Container Integration**: Connect hooks to `AuthModuleFactory`
- [ ] **State Management**: Implement proper authentication state
- [ ] **Error Handling**: Add comprehensive error management
- [ ] **Type Safety**: Ensure proper TypeScript types
- [ ] **Testing**: Add unit tests for hooks

---

### **PHASE 3: COMPONENT ARCHITECTURE** (Priority: MEDIUM)

#### **3.1 Review Component Placement**
```
CURRENT STATE:
├── ui-library/components/authentication/ (Questionable)
└── main-app/src/core/hooks/authentication/ (Correct)

TARGET STATE:
├── ui-library/components/authentication/ (Keep - UI Components)
└── main-app/src/core/hooks/authentication/ (Keep - Business Logic)
```

#### **3.2 Component Dependencies**
- [ ] **Audit all auth components** in ui-library
- [ ] **Ensure proper separation** of concerns
- [ ] **Update component interfaces** if needed
- [ ] **Add proper error boundaries**

---

### **PHASE 4: TESTING & VALIDATION** (Priority: MEDIUM)

#### **4.1 Unit Tests**
- [ ] **Hook Tests**: Test all authentication hooks
- [ ] **Component Tests**: Test auth guards and forms
- [ ] **Integration Tests**: Test hook-component integration
- [ ] **Mock Tests**: Ensure proper mocking in tests

#### **4.2 End-to-End Tests**
- [ ] **Authentication Flow**: Test complete auth flows
- [ ] **Route Protection**: Test protected routes
- [ ] **Error Scenarios**: Test error handling
- [ ] **Performance**: Test bundle sizes and loading

---

### **PHASE 5: DOCUMENTATION & CLEANUP** (Priority: LOW)

#### **5.1 Documentation Updates**
- [ ] **Update README files** in all packages
- [ ] **Add migration guide** for breaking changes
- [ ] **Update API documentation**
- [ ] **Add architecture diagrams**

#### **5.2 Code Cleanup**
- [ ] **Remove unused imports** and dependencies
- [ ] **Fix ESLint warnings** and errors
- [ ] **Optimize bundle sizes**
- [ ] **Add proper JSDoc comments**

---

## 🔧 **TECHNICAL DEBT**

### **High Priority**
1. **Broken Import Paths** - Multiple TypeScript errors
2. **Mock Implementation** - Hooks not connected to core services
3. **Missing Dependencies** - UI components can't find imports

### **Medium Priority**
1. **Component Architecture** - Some components may be misplaced
2. **Type Safety** - Missing proper TypeScript types
3. **Error Handling** - Incomplete error management

### **Low Priority**
1. **Documentation** - Outdated documentation
2. **Testing** - Missing comprehensive test coverage
3. **Performance** - Bundle optimization opportunities

---

## 📈 **SUCCESS METRICS**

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

## 🚨 **RISKS & MITIGATIONS**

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

## 📅 **TIMELINE ESTIMATE**

### **Week 1: Critical Fixes**
- Fix import paths (2-3 days)
- Implement basic hook integration (2-3 days)

### **Week 2: Core Implementation**
- Complete hook implementation (3-4 days)
- Fix component integration (2-3 days)

### **Week 3: Testing & Polish**
- Comprehensive testing (2-3 days)
- Documentation updates (1-2 days)
- Code cleanup and optimization (1-2 days)

---

## 🎯 **NEXT STEPS**

1. **IMMEDIATE**: Fix import paths in ui-library components
2. **TODAY**: Start implementing proper hook integration
3. **THIS WEEK**: Complete Phase 1 and start Phase 2
4. **NEXT WEEK**: Complete implementation and testing

---

## 📝 **NOTES**

- This plan assumes the current split modules (core-auth-basic, etc.) are working as intended
- The mock implementation in main-app hooks should be replaced gradually
- UI components can remain in ui-library as long as import paths are fixed
- Consider adding a compatibility layer for gradual migration

---

**Last Updated**: February 22, 2026  
**Status**: In Progress  
**Next Review**: After Phase 1 completion
