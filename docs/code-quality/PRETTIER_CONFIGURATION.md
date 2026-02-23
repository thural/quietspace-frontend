# Prettier Configuration & UI Library Styling Standards

## 🎯 **Overview**

Comprehensive guidelines for Prettier code formatting configuration and UI library styling compliance to ensure consistent code style and design system usage across the QuietSpace Frontend project.

---

## 📋 **Table of Contents**

1. [Prettier Configuration](#prettier-configuration)
2. [Formatting Rules](#formatting-rules)
3. [Integration with ESLint](#integration-with-eslint)
4. [UI Library Styling Compliance](#ui-library-styling-compliance)
5. [Theme Token Integration](#theme-token-integration)
6. [Utility Functions](#utility-functions)

---

## ⚙️ **Prettier Configuration**

### **.prettierrc.json**
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "bracketSameLine": false,
  "arrowParens": "always",
  "endOfLine": "lf",
  "quoteProps": "as-needed",
  "jsxSingleQuote": false,
  "proseWrap": "preserve"
}
```

### **.prettierignore**
```
# Dependencies
node_modules/
packages/*/node_modules/

# Build outputs
dist/
build/
coverage/

# Generated files
*.generated.ts
*.d.ts

# Configuration files
package-lock.json
yarn.lock

# Documentation
docs/**/*.md

# Logs
*.log
```

---

## 📝 **Editor Configuration**

### **VS Code Settings**
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.suggest.autoImports": true
}
```

### **Recommended Extensions**
- **ESLint**: dbaeumer.jamesolson.vscode-eslint
- **Prettier**: esbenp.prettier-vscode
- **TypeScript**: ms-vscode.typescript-next
- **Auto Import**: ms-vscode.auto-import

---

## 📊 **Quality Metrics**

### **Formatting Consistency**
- **Goal**: 100% code formatting consistency
- **Measurement**: Prettier formatting success rate
- **Target**: Zero manual formatting requirements

### **Code Quality Impact**
- **Reduced Technical Debt**: Consistent formatting reduces bugs
- **Improved Readability**: Standardized code structure
- **Team Productivity**: Automated formatting saves time

---

## 🎯 **Best Practices**

### **Commit Standards**
```bash
# ✅ Good: Prettier before commit
npx prettier --write . --check

# ✅ Good: Format staged files only
npx prettier --write . --staged

# ✅ Good: CI/CD integration
npm run lint:fix && npm run format:fix
```

### **Development Workflow**
```bash
# Pre-commit hook for formatting
#!/bin/sh
npx lint-staged --fix
npx prettier --write . --staged

# Check for formatting issues
npm run format:check
```

---

## ⚠️ **Common Issues**

### **Formatting Conflicts**
- **ESLint vs Prettier**: Configure rules to avoid conflicts
- **Editor Settings**: Ensure all team members use same configuration
- **CI/CD**: Include formatting checks in pipeline

### **Solutions**
- **Shared Configuration**: Use shared .prettierrc.json file
- **EditorConfig**: Include Prettier configuration in .editorconfig
- **Team Training**: Regular training on formatting standards and tools

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: Prettier Configuration & Code Formatting*
