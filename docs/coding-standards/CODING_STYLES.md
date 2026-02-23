# Coding Style Standards

## 🎯 **Overview**

Comprehensive **Java-like coding style standards** for writing clean, maintainable, and consistent code across the QuietSpace Frontend project. This guide emphasizes class-first architecture, explicit access modifiers, and Java-style naming conventions.

---

## 📋 **Table of Contents**

1. [Java-Like General Principles](#java-like-general-principles)
2. [Java-Style Naming Conventions](#java-style-naming-conventions)
3. [Class-First Code Organization](#class-first-code-organization)
4. [Java-Style Comment Standards](#java-style-comment-standards)
5. [File Structure](#file-structure)
6. [Import/Export Standards](#import-export-standards)

---

## ☕ **Java-Like General Principles**

### **Class-First Architecture**
- Prefer classes over functional components for enterprise applications
- Use explicit access modifiers (public, private, protected) like Java
- Follow Java-style member organization (fields first, then methods)
- Implement proper encapsulation with getters/setters
- Use interfaces for contracts and abstract classes for base functionality

### **Explicit Typing**
- All variables and functions must have explicit types like Java
- Use explicit return types for all methods
- Avoid implicit any types - use strict typing like Java
- Use generics for reusable components like Java generics
- Apply explicit parameter types in all function signatures

### **Readability First**
- Write code as if explaining to another developer
- Use clear, descriptive variable and function names
- Add JSDoc comments for all public APIs like Java documentation
- Keep methods small and focused on single responsibility

### **Java-Like Simplicity**
- Favor simple solutions over complex ones
- Avoid over-engineering when not necessary
- Use straightforward algorithms and data structures
- Apply Java-style patterns for common problems

### **Consistency**
- Follow established Java-like patterns throughout codebase
- Use consistent naming conventions and formatting
- Apply same error handling patterns across all modules
- Maintain consistent class structure and organization

### **Maintainability**
- Write code that's easy to modify and extend like Java classes
- Structure code for logical separation of concerns
- Use meaningful variable and function names
- Apply Java-style dependency injection patterns

---

## 📝 **Java-Style Naming Conventions**

### **Class and Interface Naming**
```typescript
// ✅ Good: PascalCase for classes and interfaces like Java
public class UserService {}
public interface IUserProfile {}
public class AuthenticationComponent {}
public abstract class BaseService {}

// ✅ Good: Interface prefix with 'I' like Java conventions
public interface IUserRepository {}
public interface ICacheService {}
public interface IComponentProps {}

// ❌ Avoid: Inconsistent casing
class userservice {} // Should be UserService
interface userprofile {} // Should be IUserProfile
```

### **Method and Variable Naming**
```typescript
// ✅ Good: camelCase with explicit types like Java methods
public class UserService {
  private readonly repository: IUserRepository;
  
  constructor(repository: IUserRepository) {
    this.repository = repository;
  }
  
  public async getUserById(id: string): Promise<User | null> {
    return this.repository.findById(id);
  }
  
  public calculateTotal(items: Item[]): number {
    return items.reduce((sum: number, item: Item) => sum + item.value, 0);
  }
  
  private validateInput(input: UserInput): boolean {
    return input.email && input.name;
  }
}

// ❌ Avoid: Single letters or unclear names
const x = calculateTotal(items); // Should be totalAmount
const data = processUserInfo(u); // Should be userData
```

### **Constants and Enums**
```typescript
// ✅ Good: UPPER_SNAKE_CASE like Java constants
public const API_BASE_URL: string = 'https://api.example.com';
public const MAX_RETRY_ATTEMPTS: number = 3;
public const DEFAULT_TIMEOUT: number = 5000;

// ✅ Good: Enums like Java enums
public enum HttpStatus {
  OK = 200,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500
}

public enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  GUEST = 'GUEST'
}

// ❌ Avoid: Inconsistent casing
const apiBaseUrl = 'https://api.example.com'; // Should be API_BASE_URL
const maxRetryAttempts = 3; // Should be MAX_RETRY_ATTEMPTS
```

### **File and Directory Naming**
```typescript
// ✅ Good: PascalCase for classes, camelCase for files
UserService.ts           // Service class
IUserProfile.ts          // Interface
UserProfileComponent.tsx  // Component
UserProfile.styles.ts     // Styles
UserProfile.test.tsx      // Tests

// ✅ Good: Descriptive directory names
services/                // Service classes
components/              // UI components
types/                   // Type definitions
utils/                   // Utility functions
constants/              // Application constants

// ❌ Avoid: Generic names
service.ts               // Should be UserService.ts
helper.ts                // Should be specific utility name
component.ts             // Should be descriptive component name
```

---

## 🗂️ **Class-First Code Organization**

### **Java-Like Directory Structure**
```
src/
├── components/          # Reusable UI components (class-based)
│   ├── common/           # Shared components
│   ├── forms/            # Form components
│   └── layout/           # Layout components
├── features/            # Feature-specific components
│   ├── auth/              # Authentication feature
│   │   ├── services/      # Feature services
│   │   ├── components/    # Feature components
│   │   └── types/          # Feature types
│   ├── dashboard/          # Dashboard feature
│   └── profile/           # Profile feature
├── services/             # Business logic services (class-based)
├── repositories/         # Data access layer (interface-based)
├── utils/               # Utility functions (static classes)
├── types/               # TypeScript type definitions
├── constants/           # Application constants (enums)
└── styles/              # Styling files
```

### **Java-Style File Naming**
```typescript
// ✅ Good: Consistent naming patterns like Java packages
UserService.ts           // Service class
IUserService.ts          // Service interface
UserService.test.tsx    // Service tests

UserProfileComponent.tsx // Component class
IUserProfileProps.ts     // Component interface
UserProfile.styles.ts   // Component styles

user.types.ts           // Type definitions
user.constants.ts       // Constants and enums

// ❌ Avoid: Inconsistent naming patterns
service.ts              // Should be UserService.ts
component.tsx          // Should be descriptive component name
```

### **Class File Organization**
```typescript
// ✅ Good: Java-style class file structure
// UserService.ts
export interface IUserService {
  public getUserById(id: string): Promise<User | null>;
  public createUser(userData: CreateUserRequest): Promise<User>;
}

export class UserService implements IUserService {
  private readonly repository: IUserRepository;
  
  constructor(repository: IUserRepository) {
    this.repository = repository;
  }
  
  public async getUserById(id: string): Promise<User | null> {
    return this.repository.findById(id);
  }
  
  public async createUser(userData: CreateUserRequest): Promise<User> {
    return this.repository.create(userData);
  }
}
```

---

## 📝 **Java-Style Comment Standards**

### **JSDoc Documentation Guidelines**
```typescript
// ✅ Good: Java-style JSDoc for all public APIs
/**
 * Service for managing user data and authentication.
 * 
 * This service provides methods for user CRUD operations,
 * authentication, and profile management.
 * 
 * @author QuietSpace Team
 * @version 1.0
 * @since 2023-01-01
 */
export class UserService {
  private readonly repository: IUserRepository;
  
  /**
   * Creates a new UserService instance.
   * 
   * @param {IUserRepository} repository - The user repository for data access
   * @throws {Error} When repository is null or undefined
   */
  constructor(repository: IUserRepository) {
    if (!repository) {
      throw new Error('Repository is required');
    }
    this.repository = repository;
  }
  
  /**
   * Retrieves a user by their unique identifier.
   * 
   * @param {string} id - The unique identifier of the user
   * @returns {Promise<User | null>} The user object if found, null otherwise
   * @throws {ValidationError} When id is empty or invalid
   * @example
   * ```typescript
   * const user = await userService.getUserById('123');
   * if (user) {
   *   console.log(`User: ${user.name}`);
   * }
   * ```
   */
  public async getUserById(id: string): Promise<User | null> {
    if (!id || id.trim() === '') {
      throw new ValidationError('User ID cannot be empty');
    }
    
    return this.repository.findById(id);
  }
  
  /**
   * Creates a new user in the system.
   * 
   * @param {CreateUserRequest} userData - The user data to create
   * @returns {Promise<User>} The created user object
   * @throws {ValidationError} When user data is invalid
   * @throws {DuplicateUserError} When user already exists
   */
  public async createUser(userData: CreateUserRequest): Promise<User> {
    this.validateUserData(userData);
    
    const existingUser = await this.repository.findByEmail(userData.email);
    if (existingUser) {
      throw new DuplicateUserError(`User with email ${userData.email} already exists`);
    }
    
    return this.repository.create(userData);
  }
  
  /**
   * Validates user input data.
   * 
   * @private
   * @param {CreateUserRequest} userData - The user data to validate
   * @returns {void}
   * @throws {ValidationError} When validation fails
   */
  private validateUserData(userData: CreateUserRequest): void {
    if (!userData.email || !userData.email.includes('@')) {
      throw new ValidationError('Valid email address is required');
    }
    
    if (!userData.name || userData.name.trim().length < 2) {
      throw new ValidationError('Name must be at least 2 characters long');
    }
  }
}
```

### **TODO and FIXME Comments**
```typescript
// ✅ Good: Structured TODO comments like Java
/**
 * TODO: Implement password strength validation
 * 
 * This method should validate password according to security requirements:
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 * 
 * @param {string} password - Password to validate
 * @returns {boolean} Whether password meets requirements
 * @author John Doe
 * @since 2023-02-01
 */
public validatePasswordStrength(password: string): boolean {
  // Implementation needed
  return false; // Placeholder
}

// ✅ Good: FIXME comments for known issues
/**
 * FIXME: This method has performance issues with large datasets
 * 
 * The current implementation uses O(n²) complexity which causes
 * performance problems with datasets larger than 1000 items.
 * 
 * @see https://github.com/quiet-space/issues/123
 * @author Jane Smith
 * @since 2023-01-15
 */
public processDataLargeDataset(data: any[]): any[] {
  // Current implementation - needs optimization
  return data.map(item => this.processItem(item));
}
```

### **Inline Comments**
```typescript
// ✅ Good: Explanatory comments for complex logic
public class DataProcessor {
  /**
   * Calculates user age from birth date considering leap years.
   * 
   * @param {Date} birthDate - User's birth date
   * @returns {number} User's age in years
   */
  public calculateUserAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    
    // Adjust age if birthday hasn't occurred yet this year
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--; // Subtract 1 if birthday hasn't occurred yet
    }
    
    return age;
  }
  
  /**
   * Validates user input and returns validation result.
   * 
   * @param {UserInput} input - User input to validate
   * @returns {ValidationResult} Validation result with errors array
   */
  public validateUserInput(input: UserInput): ValidationResult {
    const errors: string[] = [];
    
    // Validate email format
    if (!input.email?.includes('@')) {
      errors.push('Invalid email format');
    }
    
    // Validate name length
    if (!input.name || input.name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// ❌ Avoid: Vague or outdated comments
// TODO: Fix this
// This needs to be updated
// Bad comment
```

---

## 📁 **Java-Like File Structure**

### **Class-Based Component Organization**
```typescript
// ✅ Good: Co-located files with Java-like package structure
Button/
├── Button.tsx              // Component class
├── IButtonProps.ts         // Component interface
├── Button.styles.ts         // Component styles
├── Button.test.tsx         // Component tests
├── Button.stories.tsx      // Storybook stories
└── index.ts                // Barrel export

// ✅ Good: Service structure like Java packages
UserService/
├── UserService.ts          // Service class
├── IUserService.ts         // Service interface
├── UserService.test.ts     // Service tests
└── index.ts                // Barrel export

// ❌ Avoid: Scattered related files
Button.tsx
ButtonStyles.ts
Button.test.tsx
Button.stories.tsx
ButtonUtils.ts
```

### **Java-Style Package Organization**
```typescript
// ✅ Good: Feature package structure like Java
features/auth/
├── services/
│   ├── AuthService.ts
│   ├── IAuthService.ts
│   └── index.ts
├── components/
│   ├── LoginForm.tsx
│   ├── ILoginFormProps.ts
│   └── index.ts
├── types/
│   ├── AuthTypes.ts
│   └── index.ts
└── index.ts                // Feature barrel export

// ✅ Good: Shared package structure
shared/components/
├── Button/
├── Input/
├── Modal/
└── index.ts                // Shared barrel export
```

---

## 🚀 **Java-Style Import/Export Standards**

### **Import Statements**
```typescript
// ✅ Good: Named imports with explicit types like Java imports
import { UserService } from '../services/UserService';
import type { IUserProfile } from '../types/UserProfile';
import { IAuthService, ICacheService } from '../interfaces';

// ✅ Good: Interface imports with type-only imports
import type { IUserRepository } from '../interfaces/IUserRepository';
import type { IComponentProps } from '../types/IComponentProps';

// ✅ Good: Organized import groups like Java packages
// External libraries
import React from 'react';
import { Router } from 'express';

// Internal modules
import { UserService } from '../services/UserService';
import { LoggerService } from '../services/LoggerService';

// Types
import type { IUser } from '../types/User';
import type { IComponentProps } from '../types/Component';

// ❌ Avoid: Default exports (use named exports like Java)
export default UserService; // Should be named export

// ❌ Avoid: Mixed import styles
import UserService, { LoggerService } from '../services'; // Be consistent
```

### **Export Organization**
```typescript
// ✅ Good: Named exports like Java classes
export { UserService } from './UserService';
export { LoggerService } from './LoggerService';
export type { IUser } from './types/User';
export type { IComponentProps } from './types/Component';

// ✅ Good: Barrel exports for clean APIs like Java packages
// index.ts - Main export file
export * from './services/UserService';
export * from './services/LoggerService';
export * from './types/User';
export * from './constants/AppConstants';

// ✅ Good: Interface exports
export type { IUserRepository } from './interfaces/IUserRepository';
export type { ICacheService } from './interfaces/ICacheService';
export type { IComponentProps } from './interfaces/IComponentProps';

// ❌ Avoid: Mixed default and named exports
export default UserService; // Confusing with named exports
export { LoggerService }; // Inconsistent export style
```

### **Import/Export Best Practices**
```typescript
// ✅ Good: Explicit type imports
import type { IUser } from '../types/User';
import type { IComponentProps } from '../types/Component';

// ✅ Good: Consistent named exports
export class UserService {
  // Class implementation
}

export interface IUserService {
  // Interface definition
}

// ✅ Good: Barrel exports for clean public APIs
// services/index.ts
export { UserService } from './UserService';
export { AuthService } from './AuthService';

// ❌ Avoid: Default exports in class-based architecture
export default class UserService {
  // Should use named export
}
```

---

## 📊 **Java-Like Quality Metrics**

### **Code Quality Indicators**
- **TypeScript Compilation**: Zero errors with strict mode enabled
- **ESLint Compliance**: Zero warnings for Java-like rules
- **Test Coverage**: 85% average for class-based components
- **Documentation Coverage**: 90% of public APIs with JSDoc
- **Code Consistency**: 95% adherence to Java-like standards

### **Java-Like Quality Gates**
- **Explicit Access Modifiers**: 100% of class members have explicit modifiers
- **Interface Usage**: 90% of contracts use interfaces over type aliases
- **Class Organization**: 95% follow Java-style member ordering
- **JSDoc Documentation**: 90% of public APIs documented
- **Named Exports**: 100% use named exports over default exports
- **Type Safety**: 100% explicit typing for all variables and functions

### **Standards Compliance**
- **Class-First Architecture**: 90% of components use class-based patterns
- **Explicit Typing**: 95% of code has explicit type annotations
- **Java-Style Naming**: 95% follow Java naming conventions
- **Import Organization**: 90% follow Java-like import patterns
- **Error Handling**: 85% use proper exception handling patterns

---

*Last Updated: February 23, 2026*  
*Version: 2.0 - Java-Like Coding Standards*  
*Scope: Java-Style Coding Standards & Conventions*
