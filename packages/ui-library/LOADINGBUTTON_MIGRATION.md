# LoadingButton Migration Guide

## Overview

The `LoadingButton` component has been refactored from a complex atom (501 lines) to a clean molecule that composes focused atomic components. This change improves maintainability, follows single responsibility principles, and enables better reusability.

## Breaking Changes

### Location Change
- **Before**: `import { LoadingButton } from '@quiet-space/ui-library/atoms'`
- **After**: `import { LoadingButton } from '@quiet-space/ui-library/molecules'`

### New Atomic Components

The refactored `LoadingButton` now composes these new atomic components:

#### LoadingSpinner
```typescript
import { LoadingSpinner } from '@quiet-space/ui-library/atoms';

<LoadingSpinner 
  theme={theme}
  type="default" // 'default' | 'dots' | 'pulse' | 'bounce'
  size="md"     // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  color="currentColor"
/>
```

#### StatusIndicator
```typescript
import { StatusIndicator } from '@quiet-space/ui-library/atoms';

<StatusIndicator 
  theme={theme}
  status="success" // 'success' | 'error' | 'loading' | 'warning' | 'info'
  text="Operation completed"
  position="inline" // 'inline' | 'overlay' | 'absolute'
  variant="solid"   // 'solid' | 'subtle' | 'outline'
/>
```

#### Enhanced Progress
```typescript
import { Progress } from '@quiet-space/ui-library/atoms';

<Progress 
  theme={theme}
  value={75}
  max={100}
  labelFormat="percentage" // 'percentage' | 'fraction' | 'value' | 'custom'
  position="absolute"     // 'static' | 'absolute' | 'fixed'
/>
```

## Migration Steps

### Step 1: Update Import
```typescript
// Old
import { LoadingButton } from '@quiet-space/ui-library/atoms';

// New
import { LoadingButton } from '@quiet-space/ui-library/molecules';
```

### Step 2: Update Usage (if needed)
The `LoadingButton` API remains the same for backward compatibility:

```typescript
<LoadingButton
  theme={theme}
  loading={isLoading}
  loadingText="Processing..."
  spinnerPosition="left"
  spinnerType="default"
  progress={progress}
  showProgress={true}
  success={isSuccess}
  error={hasError}
  onClick={handleClick}
>
  Submit
</LoadingButton>
```

### Step 3: Use Individual Atoms (Optional)
If you need more control, you can now use the atomic components directly:

```typescript
import { LoadingSpinner, StatusIndicator, Progress, Button } from '@quiet-space/ui-library/atoms';

// Custom loading button implementation
<div className="custom-loading-button">
  <Button theme={theme} onClick={handleClick}>
    {loading ? (
      <>
        <LoadingSpinner theme={theme} type="dots" size="sm" />
        <span>Loading...</span>
      </>
    ) : (
      <span>Click me</span>
    )}
  </Button>
  
  {showProgress && (
    <Progress theme={theme} value={progress} position="absolute" />
  )}
  
  {success && (
    <StatusIndicator theme={theme} status="success" position="absolute" />
  )}
</div>
```

## Backward Compatibility

### Legacy Export
For gradual migration, the legacy `LoadingButton` is still available:

```typescript
import { LoadingButtonLegacy } from '@quiet-space/ui-library/atoms';

// This is the old 501-line implementation
// DEPRECATED: Will be removed in v3.0.0
```

## Benefits of Refactoring

### 1. Single Responsibility Principle
- **LoadingSpinner**: Only handles loading animations
- **StatusIndicator**: Only handles status display
- **Progress**: Only handles progress indication
- **LoadingButton**: Only composes and coordinates atoms

### 2. Reusability
- Use `LoadingSpinner` independently in other components
- Use `StatusIndicator` for form validation, notifications, etc.
- Use `Progress` for file uploads, multi-step forms, etc.

### 3. Maintainability
- Each component is under 200 lines of code
- Clear separation of concerns
- Easier to test and debug
- Better TypeScript support

### 4. Performance
- Smaller bundle size through tree-shaking
- Faster component rendering
- Reduced memory footprint

## Timeline

- **Phase 1** (Current): Legacy export available for backward compatibility
- **Phase 2** (Next major version): Remove legacy export
- **Phase 3** (Future): Full deprecation and removal

## Common Issues & Solutions

### Issue: Import not found
**Solution**: Update import path from `/atoms` to `/molecules`

### Issue: TypeScript errors
**Solution**: Update type imports from `ILoadingButtonProps` in atoms to molecules

### Issue: Styling changes
**Solution**: The refactored component maintains the same visual appearance. If you see differences, ensure you're using the new import.

### Issue: Missing props
**Solution**: All original props are maintained. Check that you're importing from the correct location.

## Support

For questions or issues during migration:
1. Check the component documentation
2. Review the implementation examples
3. Create an issue with migration details
4. Use the legacy export as a temporary fallback

## Next Steps

1. Update your imports
2. Test the new implementation
3. Consider using individual atoms for custom use cases
4. Remove legacy imports before next major version
