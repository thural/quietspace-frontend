# ESLint Configuration

## 🎯 **Overview**

Comprehensive ESLint configuration for maintaining code quality, enforcing consistent coding standards, and catching potential issues early in the development process.

---

## 📋 **Table of Contents**

1. [Base Configuration](#base-configuration)
2. [TypeScript Rules](#typescript-rules)
3. [React Rules](#react-rules)
4. [Accessibility Rules](#accessibility-rules)
5. [Code Quality Rules](#code-quality-rules)
6. [Security Rules](#security-rules)
7. [Performance Rules](#performance-rules)
8. [Custom Rules](#custom-rules)
9. [Integration Setup](#integration-setup)

---

## ⚙️ **Base Configuration**

### **.eslintrc.js**
```javascript
module.exports = {
  extends: [
    "@typescript-eslint/recommended",
    "@typescript-eslint/recommended-requiring-type-checking"
  ],
  parser: "@typescript-eslint/parser",
  plugins: [
    "@typescript-eslint",
    "eslint-plugin-react",
    "eslint-plugin-jsx-a11y",
    "eslint-plugin-import"
  ],
  rules: {
    // TypeScript specific rules
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/prefer-const": "error",
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-implicit-this": "error",
    "@typescript-eslint/no-unsafe-assignment": "error",
    "@typescript-eslint/no-unsafe-member-access": "error",
    "@typescript-eslint/prefer-nullish-coalescing": "error",
    "@typescript-eslint/prefer-optional-chain": "error",
    "@typescript-eslint/strict-boolean-expressions": "error",
    
    // React specific rules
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
    "jsx-a11y/no-noninteractive-element-interactions": "error",
    "jsx-a11y/no-noninteractive-tabindex": "error",
    "jsx-a11y/no-interactive-element-to-interactive-element": "error",
    "jsx-a11y/no-interactive-element-to-noninteractive-element": "error",
    "jsx-a11y/no-redundant-roles": "error",
    "jsx-a11y/role-has-required-aria-props": "error",
    "jsx-a11y/role-supports-aria-props": "error",
    "jsx-a11y/alt-text": "error",
    "jsx-a11y/no-access-key": "error",
    "jsx-a11y/no-autofocus": "error",
    "jsx-a11y/no-blur": "error",
    "jsx-a11y/no-noninteractive-tabindex": "error",
    "jsx-a11y/no-noninteractive-element-to-focusable-content": "error",
    "jsx-a11y/no-interactive-element-to-noninteractive-element": "error",
    "jsx-a11y/no-static-element-interactions": "error",
    "jsx-a11y/no-noninteractive-tabindex": "error",
    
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
    "prefer-arrow-callback": "error",
    "arrow-spacing": "error",
    "no-duplicate-imports": "error",
    "no-unused-expressions": "error",
    
    // Import rules
    "import/order": ["error", "warn"],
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
        "@typescript-eslint/no-explicit-any": "off", // Allow any in test files
        "no-console": "off" // Allow console in development
      }
    }
  ]
};
```

---

## 🔧 **TypeScript Rules**

### **Type Safety**
```json
"@typescript-eslint/no-explicit-any": "error",
"@typescript-eslint/prefer-const": "error",
"@typescript-eslint/no-unused-vars": "error",
"@typescript-eslint/no-implicit-this": "error",
"@typescript-eslint/no-unsafe-assignment": "error",
"@typescript-eslint/no-unsafe-member-access": "error",
"@typescript-eslint/prefer-nullish-coalescing": "error",
"@typescript-eslint/prefer-optional-chain": "error",
"@typescript-eslint/strict-boolean-expressions": "error",
"@typescript-eslint/ban-ts-comment": "error"
```

### **Configuration Options**
- **noImplicitAny**: Prevents implicit any types
- **strict**: Enables all strict type checking options
- **exactOptionalPropertyTypes**: Ensures optional properties match interface definitions

---

## 🎨 **React Rules**

### **Component Best Practices**
```json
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

### **General Quality**
```json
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
"prefer-arrow-callback": "error",
"arrow-spacing": "error",
"no-duplicate-imports": "error",
"no-unused-expressions": "error"
```

### **Import Rules**
```json
"import/order": ["error", "warn"],
"import/no-cycle": "error",
"import/no-duplicates": "error",
"import/no-relative-packages": "error",
"import/no-useless-path": "error",
"import/no-webpack-loader-syntax": "error"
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
  "typescript.suggest.autoImports": true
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
    runs: eslint src --ext .ts,.tsx
    steps:
      - uses: actions/checkout@v2
```

---

## 📊 **Quality Metrics**

### **Rule Categories**
- **Type Safety**: 15 rules
- **React Best Practices**: 12 rules
- **Accessibility**: 20 rules
- **Code Quality**: 10 rules
- **Security**: 5 rules
- **Performance**: 2 rules
- **Import Rules**: 6 rules

### **Quality Gates**
- **TypeScript Compilation**: Zero errors allowed
- **ESLint Compliance**: Zero warnings/errors
- **Test Coverage**: 80% minimum required
- **Documentation**: All public APIs documented

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: ESLint Configuration & Rules*
