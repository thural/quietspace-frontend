# @quiet-space/core-theming

Enterprise theming system for QuietSpace applications.

## Overview

The Core Theming package provides a comprehensive, enterprise-grade theming system following the Black Box pattern. It offers theme composition, accessibility features, plugin architecture, and seamless integration with styled-components and Emotion.

## Features

- **Theme Composition**: Flexible theme building and composition
- **Accessibility**: WCAG compliance testing and high contrast modes
- **Plugin Architecture**: Extensible theme system with sandboxing
- **Design Tokens**: Comprehensive color, typography, and spacing tokens
- **Multiple Frameworks**: Support for styled-components and Emotion
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-theming
```

## Usage

```typescript
import { ThemeSystem, ThemeFactory } from '@quiet-space/core-theming';

// Create theme
const theme = ThemeFactory.createTheme({
  colors: {
    primary: '#007bff',
    secondary: '#6c757d'
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '16px'
  }
});

// Use with ThemeProvider
<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

## API

### ThemeFactory

Factory methods for creating themes:

- `createTheme(config)` - Create custom theme
- `createDarkTheme(baseTheme)` - Create dark variant
- `createHighContrastTheme(baseTheme)` - Create high contrast variant
- `createAccessibleTheme(config)` - Create WCAG compliant theme

### ThemeSystem

Main theme system interface:

- `composeThemes(themes)` - Combine multiple themes
- `extendTheme(baseTheme, extensions)` - Extend existing theme
- `validateTheme(theme)` - Validate theme structure
- `getThemeMetrics(theme)` - Get theme analytics

### Accessibility Features

- `AccessibilityTester` - WCAG compliance testing
- `ContrastCalculator` - Color contrast calculations
- `AccessibilityExtensions` - Accessibility-focused theme extensions

### Plugin System

- `ThemePluginManager` - Plugin lifecycle management
- `IThemePlugin` - Plugin interface
- `PluginFactory` - Create common plugin types

## Advanced Features

### Theme Composition
- Multiple theme inheritance
- Dynamic theme switching
- Theme variants and modes
- Responsive theme breakpoints

### Accessibility
- WCAG AA/AAA compliance testing
- Color blind friendly palettes
- High contrast mode support
- Reduced motion preferences

### Plugin Architecture
- Theme transformation plugins
- Component style plugins
- Validation plugins
- Custom property plugins

### Design Tokens
- Comprehensive color systems
- Typography scales
- Spacing and layout grids
- Shadow and elevation systems

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: ITheme, IThemeSystem, IThemePlugin
- **Factory Functions**: ThemeFactory for creating instances
- **Utilities**: Theme helpers and validation utilities

Implementation details are hidden to maintain clean architecture.

## Development

```bash
# Install dependencies
yarn install

# Build the package
yarn build

# Run tests
yarn test

# Type checking
yarn type-check

# Linting
yarn lint
yarn lint:fix
```

## License

UNLICENSED - Private proprietary package.
