# ESLint Configuration

## 🎯 **Overview**

Comprehensive **Java-like ESLint configuration** for maintaining code quality, enforcing explicit access modifiers, class-first architecture, and consistent coding standards that mirror Java's strict typing and explicit patterns.

---

## 📋 **Table of Contents**

1. [Java-Like Base Configuration](#java-like-base-configuration)
2. [TypeScript Rules](#typescript-rules)
3. [Java-Like Class Enforcement](#java-like-class-enforcement)
4. [React Rules](#react-rules)
5. [Accessibility Rules](#accessibility-rules)
6. [Code Quality Rules](#code-quality-rules)
7. [Security Rules](#security-rules)
8. [Performance Rules](#performance-rules)
9. [Integration Setup](#integration-setup)

---

## ⚙️ **Java-Like Base Configuration**

### **.eslintrc.js for Java-Like Development**
```javascript
module.exports = {
  extends: [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "@typescript-eslint/recommended-requiring-type-checking",
    "@typescript-eslint/strict"
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    project: "./tsconfig.json"
  },
  plugins: [
    "@typescript-eslint",
    "eslint-plugin-react",
    "eslint-plugin-jsx-a11y",
    "eslint-plugin-import"
  ],
  rules: {
    // Java-Like Explicit Access Modifiers
    "@typescript-eslint/explicit-member-accessibility": ["error", {
      "accessibility": "explicit",
      "overrides": {
        "constructors": "no-public"
      }
    }],
    
    // Java-Like Explicit Types
    "@typescript-eslint/explicit-function-return-type": "error",
    "@typescript-eslint/explicit-module-boundary-types": "error",
    "@typescript-eslint/typedef": ["error", {
      "memberVariableDeclaration": true,
      "parameter": true,
      "propertyDeclaration": true
    }],
    
    // Java-Like Strict Typing
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/ban-types": "error",
    "@typescript-eslint/no-unsafe-assignment": "error",
    "@typescript-eslint/no-unsafe-member-access": "error",
    "@typescript-eslint/no-unsafe-call": "error",
    "@typescript-eslint/no-unsafe-return": "error",
    
    // Java-Like Class Enforcement
    "@typescript-eslint/prefer-interface": "warn",
    "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
    "@typescript-eslint/method-signature-style": ["error", "method"],
    "class-methods-use-this": "error",
    "@typescript-eslint/no-dupe-class-members": "error",
    
    // Java-Like Code Organization
    "@typescript-eslint/member-ordering": ["warn", {
      "default": [
        "private-field",
        "protected-field", 
        "public-field",
        "constructor",
        "private-method",
        "protected-method",
        "public-method"
      ]
    }],
    "lines-between-class-members": ["error", "always", { "exceptAfterSingleLine": true }],
    
    // Java-Like Import/Export
    "@typescript-eslint/no-namespace": "error",
    "import/order": ["error", {
      "groups": ["builtin", "external", "internal", "parent", "sibling", "index"],
      "alphabetize": { "order": "asc" }
    }],
    
    // Java-Like Error Handling
    "@typescript-eslint/no-floating-promises": "error",
    "prefer-promise-reject-errors": "error",
    
    // Java-Like Style
    "semi": ["error", "always"],
    "quotes": ["error", "double"],
    "indent": ["error", 2],
    "no-trailing-spaces": "error",
    "eol-last": "error",
    
    // React specific rules (class-first)
    "react/prop-types": "error",
    "react/jsx-uses-react": "error",
    "react/jsx-no-undef": "error",
    "react/jsx-key": "error",
    "react/no-array-destruct-key": "error",
    "react/no-children-prop": "error",
    "react/no-danger-with-children": "error",
    "react/no-unstable-nested-components": "error",
    "react/require-render-return": "error",
    "react/self-closing-comp": "error",
    "react/jsx-no-duplicate-props": "error",
    "react/jsx-no-useless-fragment": "error",
    "react/jsx-pascal-case": "error",
    "react/jsx-no-constructed-context-value": "error",
    "react/jsx-no-namespace": "error",
    "react/no-typos": "error",
    "react/no-string-refs": "error",
    "react/no-unknown-property": "error",
    
    // Accessibility rules
    "jsx-a11y/anchor-has-content": "error",
    "jsx-a11y/alt-text": "error",
    "jsx-a11y/aria-props": "error",
    "jsx-a11y/aria-role": "error",
    "jsx-a11y/aria-unsupported-elements": "error",
    "jsx-a11y/click-events-have-key-events": "error",
    "jsx-a11y/mouse-events-have-key-events": "error",
    "jsx-a11y/no-autofocus": "error",
    "jsx-a11y/no-static-element-interactions": "error",
    "jsx-a11y/no-noninteractive-tabindex": "error",
    "jsx-a11y/no-interactive-element-to-interactive-element": "error",
    "jsx-a11y/no-noninteractive-element-to-focusable-content": "error",
    "jsx-a11y/no-redundant-roles": "error",
    "jsx-a11y/role-has-required-aria-props": "error",
    "jsx-a11y/role-supports-aria-props": "error",
    
    // Code quality rules
    "no-console": "warn",
    "no-debugger": "warn",
    "no-alert": "error",
    "no-eval": "error",
    "no-implied-eval": "error",
    "prefer-const": "error",
    "no-var": "error",
    "object-shorthand": "error",
    "prefer-destructuring": "error",
    "prefer-template": "error",
    "arrow-spacing": "error",
    "no-duplicate-imports": "error",
    "no-unused-expressions": "error",
    
    // Import rules
    "import/no-cycle": "error",
    "import/no-duplicates": "error",
    "import/no-relative-packages": "error",
    "import/no-useless-path": "error",
    "import/no-webpack-loader-syntax": "error",
    
    // Performance rules
    "react/jsx-no-key": "error",
    "react/jsx-no-literals": "error",
    "react/no-array-index-key": "error"
  },
  env: {
    browser: true,
    es6: true,
    node: true
  },
  overrides: [
    {
      files: ["*.ts", "*.tsx"],
      rules: {
        "no-console": "off" // Allow console in development
      }
    },
    {
      files: ["*.test.ts", "*.test.tsx", "*.spec.ts", "*.spec.tsx"],
      rules: {
        "@typescript-eslint/no-explicit-any": "off" // Allow any in test files
      }
    }
  ]
};
```

**Key Java-Like Rules:**
- `explicit-member-accessibility` - Enforces public/private/protected like Java
- `explicit-function-return-type` - All methods must have return types
- `typedef` - Explicit type annotations required
- `prefer-interface` - Use interfaces over types for OOP
- `member-ordering` - Java-style class organization
- `no-explicit-any` - Eliminates loose typing like Java
```

---

## 🔧 **TypeScript Rules**

### **Java-Like Type Safety**
```json
{
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/ban-types": "error",
  "@typescript-eslint/no-unsafe-assignment": "error",
  "@typescript-eslint/no-unsafe-member-access": "error",
  "@typescript-eslint/no-unsafe-call": "error",
  "@typescript-eslint/no-unsafe-return": "error",
  "@typescript-eslint/prefer-nullish-coalescing": "error",
  "@typescript-eslint/prefer-optional-chain": "error",
  "@typescript-eslint/strict-boolean-expressions": "error",
  "@typescript-eslint/ban-ts-comment": "error",
  "@typescript-eslint/no-non-null-assertion": "error"
}
```

### **Java-Like Explicit Typing**
```json
{
  "@typescript-eslint/explicit-function-return-type": "error",
  "@typescript-eslint/explicit-module-boundary-types": "error",
  "@typescript-eslint/typedef": ["error", {
    "memberVariableDeclaration": true,
    "parameter": true,
    "propertyDeclaration": true
  }]
}
```

### **Configuration Options**
- **noImplicitAny**: Prevents implicit any types like Java's strict typing
- **strict**: Enables all strict type checking options like Java
- **exactOptionalPropertyTypes**: Ensures optional properties match interface definitions
- **noImplicitReturns**: All code paths must return values like Java methods

---

## ☕ **Java-Like Class Enforcement**

### **Class-First Architecture Rules**
```json
{
  "@typescript-eslint/prefer-interface": "warn",
  "@typescript-eslint/consistent-type-definitions": ["error", "interface"],
  "@typescript-eslint/method-signature-style": ["error", "method"],
  "class-methods-use-this": "error",
  "@typescript-eslint/no-dupe-class-members": "error"
}
```

### **Java-Like Member Organization**
```json
{
  "@typescript-eslint/member-ordering": ["warn", {
    "default": [
      "private-field",
      "protected-field", 
      "public-field",
      "constructor",
      "private-method",
      "protected-method",
      "public-method"
    ]
  }],
  "lines-between-class-members": ["error", "always", { "exceptAfterSingleLine": true }]
}
```

### **Java-Like Access Modifier Enforcement**
```json
{
  "@typescript-eslint/explicit-member-accessibility": ["error", {
    "accessibility": "explicit",
    "overrides": {
      "constructors": "no-public"
    }
  }]
}
```

**Key Benefits:**
- **Explicit Access Control**: Enforces public/private/protected like Java
- **Class Organization**: Java-style member ordering (fields first, then methods)
- **Interface Preference**: Promotes interfaces over type aliases for OOP
- **Method Consistency**: Ensures class methods use `this` appropriately

---

## 🎨 **React Rules**

### **Class-First Component Development**
```json
{
  "react/prop-types": "error",
  "react/jsx-uses-react": "error",
  "react/jsx-no-undef": "error",
  "react/jsx-key": "error",
  "react/no-array-destruct-key": "error",
  "react/no-children-prop": "error",
  "react/no-danger-with-children": "error",
  "react/no-unstable-nested-components": "error",
  "react/require-render-return": "error",
  "react/self-closing-comp": "error",
  "react/jsx-no-duplicate-props": "error",
  "react/jsx-no-useless-fragment": "error",
  "react/jsx-pascal-case": "error",
  "react/jsx-no-constructed-context-value": "error",
  "react/jsx-no-namespace": "error",
  "react/no-typos": "error",
  "react/no-string-refs": "error",
  "react/no-unknown-property": "error",
  "react/jsx-no-literals": "error",
  "react/jsx-no-key": "error",
  "react/jsx-no-array-index-key": "error"
  "react/no-unknown-property": "error"
```

### **Accessibility Rules**
```json
"jsx-a11y/anchor-has-content": "error",
"jsx-a11y/alt-text": "error",
"jsx-a11y/aria-props": "error",
"jsx-a11y/aria-role": "error",
"jsx-a11y/aria-unsupported-elements": "error",
"jsx-a11y/click-events-have-key-events": "error",
"jsx-a11y/mouse-events-have-key-events": "error",
"jsx-a11y/no-autofocus": "error",
"jsx-a11y/no-static-element-interactions": "error",
"jsx-a11y/no-noninteractive-tabindex": "error",
"jsx-a11y/no-interactive-element-to-interactive-element": "error",
"jsx-a11y/no-noninteractive-element-to-focusable-content": "error",
"jsx-a11y/no-redundant-roles": "error",
"jsx-a11y/role-has-required-aria-props": "error",
"jsx-a11y/role-supports-aria-props": "error",
"jsx-a11y/alt-text": "error",
"jsx-a11y/no-access-key": "error",
"jsx-a11y/no-blur": "error",
"jsx-a11y/no-noninteractive-tabindex": "error"
"jsx-a11y/no-interactive-element-to-noninteractive-element": "error",
"jsx-a11y/no-static-element-interactions": "error",
"jsx-a11y/no-noninteractive-tabindex": "error"
```

---

## 🔒 **Code Quality Rules**

### **Java-Like Code Quality**
```json
{
  "no-console": "warn",
  "no-debugger": "warn",
  "no-alert": "error",
  "no-eval": "error",
  "no-implied-eval": "error",
  "prefer-const": "error",
  "no-var": "error",
  "object-shorthand": "error",
  "prefer-destructuring": "error",
  "prefer-template": "error",
  "arrow-spacing": "error",
  "no-duplicate-imports": "error",
  "no-unused-expressions": "error",
  "no-trailing-spaces": "error",
  "eol-last": "error"
}
```

### **Java-Like Style Enforcement**
```json
{
  "semi": ["error", "always"],
  "quotes": ["error", "double"],
  "indent": ["error", 2],
  "no-multiple-empty-lines": ["error", { "max": 1 }],
  "comma-dangle": ["error", "never"],
  "max-len": ["error", { "code": 120 }]
}
```

### **Java-Like Import/Export Organization**
```json
{
  "@typescript-eslint/no-namespace": "error",
  "import/order": ["error", {
    "groups": ["builtin", "external", "internal", "parent", "sibling", "index"],
    "alphabetize": { "order": "asc" }
  }],
  "import/no-cycle": "error",
  "import/no-duplicates": "error",
  "import/no-relative-packages": "error",
  "import/no-useless-path": "error",
  "import/no-webpack-loader-syntax": "error"
}
```

---

## 🔒 **Performance Rules**

### **React Optimization**
```json
"react/jsx-no-key": "error",
"react/jsx-no-literals": "error",
"react/no-array-index-key": "error"
```

---

## ☕ **Java-Like Error Handling**

### **Exception Handling Rules**
```json
{
  "@typescript-eslint/no-floating-promises": "error",
  "prefer-promise-reject-errors": "error",
  "no-throw-literal": "error"
}
```

**Key Benefits:**
- **Promise Handling**: Ensures all promises are properly handled like Java exceptions
- **Error Types**: Enforces proper error objects like Java's exception classes
- **Consistent Throwing**: Prevents throwing literals like strings

---

## 🔒 **Security Rules**

### **Input Validation**
```json
"no-eval": "error",
"no-implied-eval": "error"
"no-script-url": "error",
"no-new-func": "error"
"no-alert": "error"
```

---

## 🔧 **Custom Rules**

### **Project-Specific Rules**
```json
"@typescript-eslint/custom/no-hardcoded-values": {
  "meta": {
    "description": "Prevent hard-coded values in components",
    "category": "Best Practices",
    "recommended": true
  },
  "fixes": "suggestUsingThemeTokens"
}
```

---

## 🚀 **Integration Setup**

### **VS Code Integration**
```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.suggest.autoImports": true,
  "eslint.enable": true,
  "eslint.validate": ["typescript", "typescriptreact"]
}
```

### **Pre-commit Hooks**
```bash
#!/bin/sh
# Run ESLint and tests before commit
npx eslint . --fix
npm test -- --watchAll=false
```

### **CI/CD Pipeline**
```yaml
# GitHub Actions example
name: Code Quality Check
on: [push, pull_request]
jobs:
  eslint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run ESLint
        run: npx eslint src --ext .ts,.tsx
      - name: Check TypeScript Compilation
        run: npx tsc --noEmit
```

---

## 📊 **Quality Metrics**

### **Java-Like Rule Categories**
- **Type Safety**: 12 rules (explicit typing, no any, strict checks)
- **Class Enforcement**: 8 rules (access modifiers, member ordering, interfaces)
- **React Best Practices**: 15 rules (class-first component development)
- **Accessibility**: 18 rules (WCAG compliance, ARIA standards)
- **Code Quality**: 12 rules (Java-style formatting, imports)
- **Security**: 5 rules (input validation, safe coding)
- **Performance**: 3 rules (React optimization, key usage)
- **Error Handling**: 3 rules (Promise handling, exception consistency)

### **Java-Like Quality Gates**
- **TypeScript Compilation**: Zero errors allowed with strict mode
- **ESLint Compliance**: Zero warnings/errors for Java-like rules
- **Access Modifier Coverage**: 100% explicit modifiers required
- **Interface Usage**: Prefer interfaces over type aliases for OOP
- **Class Organization**: Java-style member ordering enforced
- **Test Coverage**: 80% minimum required
- **Documentation**: All public APIs documented with JSDoc

---

*Last Updated: February 23, 2026*  
*Version: 2.0 - Java-Like Enforcement*  
*Scope: ESLint Configuration for Java-Like OOP Development*
