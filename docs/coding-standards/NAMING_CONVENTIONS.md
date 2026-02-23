# Naming Conventions

## 🎯 **Overview**

Comprehensive guidelines for consistent naming conventions across the QuietSpace Frontend project, ensuring code readability and maintainability.

---

## 📋 **Table of Contents**

1. [General Principles](#general-principles)
2. [Variable Naming](#variable-naming)
3. [Function Naming](#function-naming)
4. [Class and Interface Naming](#class-and-interface-naming)
5. [Constant Naming](#constant-naming)
6. [File and Directory Naming](#file-and-directory-naming)
7. [Component Naming](#component-naming)
8. [Service Naming](#service-naming)
9. [Hook Naming](#hook-naming)
10. [Type Naming](#type-naming)
11. [Test Naming](#test-naming)
12. [CSS Class Naming](#css-class-naming)
13. [Examples](#examples)

---

## 🌟 **General Principles**

### **Descriptive Names**
- Use clear, meaningful names that describe purpose
- Avoid abbreviations unless widely understood
- Include context in names when needed for clarity

### **Consistency**
- Follow same naming patterns throughout codebase
- Use established conventions consistently
- Maintain same style across related files

### **Readability**
- Names should be easy to read and pronounce
- Avoid single-letter names except for loop counters
- Use full words instead of abbreviations when possible

---

## 📝 **Variable Naming**

### **Camel Case Pattern**
```typescript
// ✅ Good: Descriptive camelCase
const userProfile = getUserProfile();
const calculateTotal = (items: Item[]) => {
  return items.reduce((sum, item) => sum + item.value, 0);
};

// ❌ Avoid: Single letters or unclear names
const x = calculateTotal(items);
const data = processUserInfo(u);
```

### **Boolean Variables**
```typescript
// ✅ Good: Prefix with is/has/can/should
const isLoading = false;
const hasPermission = true;
const shouldUpdate = true;
const canEdit = false;

// ✅ Good: Descriptive boolean names
const isAuthenticated = false;
const hasError = false;
const isComplete = true;
```

---

## 📋 **Function Naming**

### **Verb-Noun Pattern**
```typescript
// ✅ Good: Clear action-based names
const getUserById = (id: string) => {};
const calculateTotal = (items: Item[]) => {};
const validateInput = (data: FormData) => {};
const handleSubmit = () => {};

// ❌ Avoid: Generic or unclear names
const process = (data: any) => {};
const handle = () => {};
const doSomething = () => {};
```

### **Async Function Naming**
```typescript
// ✅ Good: Clear async function names
const fetchUser = async (id: string) => {};
const saveUser = async (user: User) => {};
const validateAndSave = async (data: FormData) => {};

// ✅ Good: Use async/await pattern consistently
const loadUserData = async () => {
  const user = await fetchUser(id);
  return user;
};
```

---

## 📋 **Class and Interface Naming**

### **Pascal Case for Classes**
```typescript
// ✅ Good: Descriptive PascalCase
class UserService {}
class UserProfile {}
class AuthenticationComponent {}
class DataRepository {}

// ❌ Avoid: Inconsistent casing
class userservice {} // Should be UserService
class userprofile {} // Should be UserProfile
```

### **Interface Naming**
```typescript
// ✅ Good: PascalCase with I prefix
interface IUserRepository {}
interface IUserProfile {}
interface IAuthService {}
interface ICacheService {}

// ✅ Good: Generic interfaces
interface Repository<T extends { id: string }> {}
interface ApiResponse<T> {}
interface ValidationResult {}
```

---

## 📋 **Constant Naming**

### **UPPER_SNAKE_CASE**
```typescript
// ✅ Good: Descriptive constants
const API_BASE_URL = 'https://api.example.com';
const MAX_RETRY_ATTEMPTS = 3;
const DEFAULT_TIMEOUT = 5000;
const HTTP_METHODS = Object.freeze({
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE'
} as const);

// ✅ Good: Configuration objects
const APP_CONFIG = {
  API_BASE_URL: 'https://api.example.com',
  TIMEOUT: 5000,
  RETRY_ATTEMPTS: 3
};

// ❌ Avoid: Inconsistent casing
const apiBaseUrl = 'https://api.example.com'; // Should be API_BASE_URL
const maxRetryAttempts = 3; // Should be MAX_RETRY_ATTEMPTS
```

---

## 📋 **File and Directory Naming**

### **Component Files**
```typescript
// ✅ Good: PascalCase for components
UserProfile.tsx
UserAuthenticationComponent.tsx
SearchBar.tsx
DataTable.tsx

// ❌ Avoid: Inconsistent naming
userprofile.tsx // Should be UserProfile.tsx
searchbar.tsx // Should be SearchBar.tsx
```

### **Service Files**
```typescript
// ✅ Good: PascalCase with Service suffix
UserService.ts
AuthenticationService.ts
DataRepository.ts
CacheService.ts

// ❌ Avoid: Generic names
service.ts // Should be UserService.ts
handler.ts // Should be specific service name
```

### **Type Definition Files**
```typescript
// ✅ Good: Descriptive with .types.ts suffix
userProfile.types.ts
authentication.types.ts
api.types.ts
common.types.ts

// ❌ Avoid: Generic names
types.ts // Should be specific
interfaces.ts // Too generic
```

---

## 📋 **Component Naming**

### **Component Files**
```typescript
// ✅ Good: PascalCase for component files
UserProfile.tsx // Component file
UserProfileProps // Props interface
UserProfile.test.tsx // Test file

// ✅ Good: Component class names
class UserProfile extends React.Component {
  // Component implementation
}

// ✅ Good: Props interfaces
interface UserProfileProps {
  userId: string;
  onUpdate?: (user: UserProfile) => void;
}
```

---

## 📋 **Service Naming**

### **Service Classes**
```typescript
// ✅ Good: Descriptive with Service suffix
class UserService {}
class AuthenticationService {}
class DataRepository {}
class CacheService {}

// ✅ Good: Service interfaces
interface IUserService {}
interface IAuthenticationService {}
interface IDataRepository {}
interface ICacheService {}
```

---

## 📋 **Hook Naming**

### **Use Prefix**
```typescript
// ✅ Good: use prefix for custom hooks
const useUserProfile = (userId: string) => {};
const useAuthentication = () => {};
const useDataFetching = () => {};

// ❌ Avoid: Generic hook names
const useData = () => {}; // Too generic
const useHook = () => {}; // Not descriptive
```

---

## 📋 **Type Naming**

### **Generic Types**
```typescript
// ✅ Good: Descriptive generic types
type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

type ValidationResult = {
  isValid: boolean;
  errors: string[];
};

type Repository<T extends { id: string }> = {
  findById(id: string): Promise<T | null>;
  save(entity: Omit<T, 'id'>): Promise<T>;
  delete(id: string): Promise<void>;
};
```

### **Specific Types**
```typescript
// ✅ Good: Domain-specific types
type User = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
};

type AuthToken = {
  token: string;
  expiresAt: Date;
  refreshToken?: string;
};

type CacheEntry = {
  key: string;
  value: any;
  expiresAt: Date;
};
```

---

## 📋 **Test Naming**

### **Test Files**
```typescript
// ✅ Good: Descriptive test file names
UserProfile.test.tsx
UserService.test.ts
AuthenticationComponent.test.tsx

// ✅ Good: Test description names
describe('UserProfile Component', () => {
  it('should render user information correctly', () => {});
  it('should handle loading state', () => {});
});

// ✅ Good: Test data naming
const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com'
};
```

---

## 📋 **CSS Class Naming**

### **BEM Methodology**
```css
/* ✅ Good: BEM naming convention */
.user-profile__header { /* Block element */ }
.user-profile__avatar { /* Element */ }
.user-profile__avatar--large { /* Modifier */ }
.user-profile__button { /* Element */ }
.user-profile__button--primary { /* Modifier */ }

/* ✅ Good: Utility classes */
.u-text-center { /* Utility: text center */ }
.u-flex { /* Utility: flex container */ }
.u-hidden { /* Utility: hidden element */ }
.u-mb-2 { /* Utility: margin-bottom: 2rem */ }
```

---

## 📋 **Examples**

### **Complete Component Example**
```typescript
// ✅ Good: Complete component with all conventions
interface UserProfileProps {
  userId: string;
  onUpdate?: (user: UserProfile) => void;
}

class UserProfile extends React.Component<UserProfileProps, UserProfileState> {
  constructor(props: UserProfileProps) {
    super(props);
    this.state = {
      user: null,
      isLoading: false,
      error: null
    };
  }

  componentDidMount() {
    this.loadUser();
  }

  private loadUser = async (): Promise<void> => {
    this.setState({ isLoading: true });
    
    try {
      const user = await userService.getUser(this.props.userId);
      this.setState({ user, isLoading: false });
    } catch (error) {
      this.setState({ error: error as Error, isLoading: false });
    }
  };

  render() {
    const { user, isLoading, error } = this.state;
    
    if (isLoading) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} />;
    if (!user) return <NotFound />;
    
    return (
      <div className="user-profile">
        <div className="user-profile__header">
          <h1>{user?.name}</h1>
        </div>
        <div className="user-profile__avatar">
          <img src={user?.avatarUrl} alt={user?.name} />
        </div>
        <div className="user-profile__info">
          <p>{user?.email}</p>
        </div>
      </div>
    );
  }
}
```

---

## 📊 **Quality Metrics**

### **Naming Consistency**
- **Type Safety**: 100% explicit typing coverage
- **Code Consistency**: 95% adherence to established patterns
- **Readability**: 90% clear and descriptive naming
- **Maintainability**: 95% easy to understand and modify

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: Naming Conventions*
