# Authentication Migration Guide

## 🎯 Overview

This guide provides step-by-step instructions for migrating to the new decoupled authentication architecture, including upgrading from legacy LoginForm/SignupForm components to the new container-based approach.

## 📋 Migration Checklist

### Pre-Migration Preparation
- [ ] Backup current authentication configuration
- [ ] Review current LoginForm/SignupForm usage
- [ ] Identify custom authentication components
- [ ] Document existing authentication flows
- [ ] Test current authentication functionality

### Migration Steps
- [ ] Update import statements to use container components
- [ ] Replace LoginForm with LoginContainer
- [ ] Replace SignupForm with SignupContainer
- [ ] Update authentication callbacks
- [ ] Test authentication flows
- [ ] Update documentation

### Post-Migration Validation
- [ ] Verify all authentication flows work
- [ ] Test form validation
- [ ] Validate error handling
- [ ] Check performance metrics
- [ ] Update team documentation

## 🔄 Migration from Legacy Components

### Step 1: Update Import Statements

#### Before (Legacy LoginForm)
```typescript
// Old import path
import { LoginForm } from '@/features/auth/presentation/components/LoginForm';
```

#### After (Decoupled LoginContainer)
```typescript
// New import path
import { LoginContainer } from '@/features/auth/presentation/components/LoginContainer';
```

#### Before (Legacy SignupForm)
```typescript
// Old import path
import { SignupForm } from '@/features/auth/presentation/components/SignupForm';
```

#### After (Decoupled SignupContainer)
```typescript
// New import path
import { SignupContainer } from '@/features/auth/presentation/components/SignupContainer';
```

### Step 2: Migrate LoginForm Usage

#### Before (Legacy LoginForm)
```typescript
import { LoginForm } from '@/features/auth/presentation/components/LoginForm';
import { useTheme } from '@/core/providers/theme';

function LoginPage() {
  const theme = useTheme();
  const authService = useAuthService();
  
  return (
    <LoginForm
      theme={theme}
      authService={authService}
      onLoginSuccess={(user) => {
        console.log('User logged in:', user);
        navigate('/dashboard');
      }}
      onLoginError={(error) => {
        console.error('Login failed:', error);
      }}
    />
  );
}
```

#### After (LoginContainer)
```typescript
import { LoginContainer } from '@/features/auth/presentation/components/LoginContainer';
import { useTheme } from '@/core/providers/theme';

function LoginPage() {
  const theme = useTheme();
  const authService = useAuthService();
  
  return (
    <LoginContainer
      theme={theme}
      authService={authService}
      onLoginSuccess={(user) => {
        console.log('User logged in:', user);
        navigate('/dashboard');
      }}
      onLoginError={(error) => {
        console.error('Login failed:', error);
      }}
    />
  );
}
```

**Note**: The API remains the same, only the import path and component name change.

### Step 3: Migrate SignupForm Usage

#### Before (Legacy SignupForm)
```typescript
import { SignupForm } from '@/features/auth/presentation/components/SignupForm';
import { useTheme } from '@/core/providers/theme';

function SignupPage() {
  const theme = useTheme();
  const authService = useAuthService();
  
  return (
    <SignupForm
      theme={theme}
      authService={authService}
      onSignupSuccess={(user) => {
        console.log('User registered:', user);
        navigate('/welcome');
      }}
      onSignupError={(error) => {
        console.error('Registration failed:', error);
      }}
    />
  );
}
```

#### After (SignupContainer)
```typescript
import { SignupContainer } from '@/features/auth/presentation/components/SignupContainer';
import { useTheme } from '@/core/providers/theme';

function SignupPage() {
  const theme = useTheme();
  const authService = useAuthService();
  
  return (
    <SignupContainer
      theme={theme}
      authService={authService}
      onSignupSuccess={(user) => {
        console.log('User registered:', user);
        navigate('/welcome');
      }}
      onSignupError={(error) => {
        console.error('Registration failed:', error);
      }}
    />
  );
}
```

### Step 4: Update AuthContainer Usage

The AuthContainer has been updated to use the new container components automatically. No changes needed if you're using AuthContainer:

```typescript
import { AuthContainer } from '@/features/auth/presentation/components/AuthContainer';

// This now uses LoginContainer and SignupContainer internally
<AuthContainer />
```

## 🚀 Advanced Migration Scenarios

### Custom Business Logic

If you have custom business logic in your forms, you can now use the pure components directly:

#### Before (Custom LoginForm with Business Logic)
```typescript
import { LoginForm } from '@/features/auth/presentation/components/LoginForm';

function CustomLoginPage() {
  const theme = useTheme();
  
  const handleLogin = async (formData) => {
    // Custom validation
    if (!isValidEmail(formData.email)) {
      throw new Error('Invalid email domain');
    }
    
    // Custom service call
    const result = await customAuthService.login(formData);
    
    // Custom success handling
    await trackLoginEvent(result.user);
    return result;
  };
  
  return (
    <LoginForm
      theme={theme}
      authService={customAuthService}
      onLoginSuccess={handleLogin}
    />
  );
}
```

#### After (PureLoginForm with Custom Business Logic)
```typescript
import { PureLoginForm } from '@quiet-space/ui-library';

function CustomLoginPage() {
  const theme = useTheme();
  
  const handleLogin = async (formData) => {
    // Custom validation
    if (!isValidEmail(formData.email)) {
      throw new Error('Invalid email domain');
    }
    
    // Custom service call
    const result = await customAuthService.login(formData);
    
    // Custom success handling
    await trackLoginEvent(result.user);
    return result;
  };
  
  return (
    <PureLoginForm
      theme={theme}
      onLoginSubmit={handleLogin}
      onValidationError={(errors) => {
        // Custom error handling
        logValidationErrors(errors);
      }}
    />
  );
}
```

### Pre-filled Forms

Both container components support pre-filled data:

```typescript
function LoginWithPrefill() {
  const theme = useTheme();
  
  return (
    <LoginContainer
      theme={theme}
      initialData={{ email: 'user@example.com' }}
      onChange={(formData) => {
        // Track form changes
        console.log('Form data changed:', formData);
      }}
      onLoginSuccess={(user) => {
        // Custom success handling
        navigate('/dashboard');
      }}
    />
  );
}

function SignupWithPrefill() {
  const theme = useTheme();
  
  return (
    <SignupContainer
      theme={theme}
      initialData={{ 
        email: 'user@example.com',
        firstname: 'John',
        lastname: 'Doe'
      }}
      onChange={(formData) => {
        // Track form changes
        console.log('Form data changed:', formData);
      }}
      onSignupSuccess={(user) => {
        // Custom success handling
        navigate('/welcome');
      }}
    />
  );
}
```

### Custom Styling

You can still use custom styling with the new components:

```typescript
import { LoginContainer } from '@/features/auth/presentation/components/LoginContainer';
import { css } from '@emotion/css';

function StyledLoginPage() {
  const theme = useTheme();
  
  const customWrapperStyles = css`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, ${theme.colors.brand['500']}, ${theme.colors.brand['600']});
  `;
  
  return (
    <div className={customWrapperStyles}>
      <LoginContainer
        theme={theme}
        onLoginSuccess={(user) => {
          navigate('/dashboard');
        }}
      />
    </div>
  );
}
```

## 🔧 Troubleshooting

### Common Issues

#### Issue: Import errors after migration
**Solution**: Update import paths to use the new container components
```typescript
// Wrong
import { LoginForm } from '@/features/auth/presentation/components/LoginForm';

// Correct
import { LoginContainer } from '@/features/auth/presentation/components/LoginContainer';
```

#### Issue: Props not working as expected
**Solution**: The container components have the same API as the legacy components
```typescript
// This should work exactly the same
<LoginContainer
  theme={theme}
  authService={authService}
  onLoginSuccess={handleSuccess}
  onLoginError={handleError}
/>
```

#### Issue: Custom styling not applying
**Solution**: Use wrapper elements or style exports
```typescript
// Option 1: Wrapper element
<div className={customStyles}>
  <LoginContainer theme={theme} />
</div>

// Option 2: Use pure component directly
<PureLoginForm
  theme={theme}
  onLoginSubmit={handleSubmit}
  className={customStyles}
/>
```

#### Issue: Form validation not working
**Solution**: Validation is now handled in the pure components
```typescript
// Validation errors are passed via props
<PureLoginForm
  theme={theme}
  onLoginSubmit={handleSubmit}
  validationErrors={validationErrors}
  onValidationError={handleValidationError}
/>
```

### Performance Considerations

The new architecture uses `PureComponent` for better performance:

- **Shallow Comparison**: Props are compared shallowly
- **Reduced Re-renders**: Only re-renders when props actually change
- **Memory Efficiency**: Better memory usage patterns

If you experience performance issues:

1. **Check prop objects**: Avoid creating new objects on every render
2. **Use useCallback**: Memoize callback functions
3. **Use useMemo**: Memoize computed values

```typescript
// Good - memoized callbacks
const handleLoginSuccess = useCallback((user) => {
  navigate('/dashboard');
}, [navigate]);

const handleLoginError = useCallback((error) => {
  showNotification('Login failed: ' + error.message);
}, []);

// Bad - new functions on every render
<LoginContainer
  onLoginSuccess={(user) => navigate('/dashboard')}
  onLoginError={(error) => showNotification('Login failed: ' + error.message)}
/>
```

## 📚 Additional Resources

### Documentation
- [Authentication Decoupling Guide](./DECOUPLING_GUIDE.md)
- [Component API Reference](./API_REFERENCE.md)
- [Usage Examples](./USAGE_EXAMPLES.md)

### Architecture
- [Decoupled Architecture Overview](./DECOUPLED_ARCHITECTURE.md)
- [Enterprise Patterns Guide](../../docs/ENTERPRISE_PATTERNS.md)
- [Theme Integration Guide](../../../docs/THEME_SYSTEM_GUIDE.md)

### Support
- Check existing issues in the authentication module
- Review the component examples in the examples directory
- Contact the frontend team for migration assistance

## ✅ Migration Validation

After completing the migration, validate the following:

### Functional Testing
- [ ] Login form submits successfully
- [ ] Signup form submits successfully
- [ ] Form validation works correctly
- [ ] Error messages display properly
- [ ] Loading states work correctly
- [ ] Navigation after success works

### Integration Testing
- [ ] Authentication service integration works
- [ ] Theme integration works
- [ ] Routing works correctly
- [ ] Error handling works end-to-end

### Performance Testing
- [ ] Forms load quickly
- [ ] No memory leaks
- [ ] Smooth animations
- [ ] Responsive design works

### Accessibility Testing
- [ ] Screen readers work
- [ ] Keyboard navigation works
- [ ] ARIA labels are correct
- [ ] Focus management works

## 🎉 Conclusion

The migration to the decoupled authentication architecture provides:

- **Better Separation**: UI and business logic are properly separated
- **Improved Reusability**: Components can be used in different contexts
- **Enhanced Testability**: Pure components are easier to test
- **Better Performance**: PureComponent optimization
- **Cleaner Architecture**: Enterprise-grade patterns

If you encounter any issues during migration, refer to the troubleshooting section or contact the frontend team for assistance.
```

### Step 2: Migrate Authentication Components

#### Legacy LoginForm Migration
```typescript
// Legacy component
const LegacyLoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onLogin({ email, password });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
};

// Migrated component
import { LoginForm } from '@/features/auth';

const LoginPage = () => {
  const handleLogin = async (credentials) => {
    // Login logic now handled by LoginForm
    console.log('Login attempted:', credentials);
  };

  return (
    <LoginForm
      onSubmit={handleLogin}
      showRememberMe={true}
      showForgotPassword={true}
      enableSocialLogin={true}
    />
  );
};
```

### Step 3: Update Authentication Logic

#### Legacy Authentication Hook
```typescript
// Legacy useAuth hook
const useLegacyAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const login = async (credentials) => {
    setLoading(true);
    try {
      const result = await api.login(credentials);
      setUser(result.user);
      localStorage.setItem('token', result.token);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return { user, loading, login };
};
```

#### New Authentication Hook
```typescript
// New useAuth hook
import { useAuth } from '@/features/auth';

const LoginPage = () => {
  const { user, isAuthenticated, isLoading, login, error } = useAuth();
  
  const handleLogin = async (credentials) => {
    try {
      await login(credentials);
      // Navigation and success handling built-in
    } catch (error) {
      // Error handling built-in
      console.error('Login failed:', error);
    }
  };
  
  return (
    <LoginForm
      onSubmit={handleLogin}
      isLoading={isLoading}
      error={error}
    />
  );
};
```

## 🔐 MFA Migration

### Enabling MFA

#### Step 1: Configure MFA Settings
```typescript
// In your authentication configuration
const authConfig = {
  mfa: {
    enabled: true,
    requiredMethods: ['sms', 'email'],
    optionalMethods: ['authenticator'],
    backupCodes: true,
    trustDeviceDuration: 30 // days
  }
};
```

#### Step 2: Add MFA Components
```typescript
import { MFAEnrollment, MFAVerification } from '@/features/auth';

const MFASetup = () => {
  const [step, setStep] = useState<'enroll' | 'verify'>('enroll');
  
  const handleEnrollmentComplete = (result) => {
    setStep('verify');
  };
  
  if (step === 'enroll') {
    return (
      <MFAEnrollment
        userId="user123"
        supportedMethods={['sms', 'email', 'authenticator']}
        onEnrollmentComplete={handleEnrollmentComplete}
      />
    );
  }
  
  return (
    <MFAVerification
      userId="user123"
      method="authenticator"
      onSuccess={(result) => {
        console.log('MFA verified:', result);
        navigate('/dashboard');
      }}
    />
  );
};
```

### MFA Migration from Custom Implementation
```typescript
// Legacy MFA implementation
const LegacyMFA = ({ userId, onVerify }) => {
  const [code, setCode] = useState('');
  const [method, setMethod] = useState('sms');
  
  const handleVerify = async () => {
    try {
      const result = await api.verifyMFA(userId, code, method);
      onVerify(result);
    } catch (error) {
      console.error('MFA verification failed:', error);
    }
  };
  
  return (
    <div>
      <select value={method} onChange={(e) => setMethod(e.target.value)}>
        <option value="sms">SMS</option>
        <option value="email">Email</option>
      </select>
      <input value={code} onChange={(e) => setCode(e.target.value)} />
      <button onClick={handleVerify}>Verify</button>
    </div>
  );
};

// Migrated to new MFA components
import { MFAVerification } from '@/features/auth';

const NewMFA = ({ userId, onVerify }) => {
  return (
    <MFAVerification
      userId={userId}
      method="sms"
      onSuccess={onVerify}
      allowMethodSwitch={true}
      allowResend={true}
      resendCooldown={30}
    />
  );
};
```

## 🛡️ Security Monitoring Migration

### Setting Up Security Monitoring

#### Step 1: Add Security Monitor Component
```typescript
import { SecurityMonitor } from '@/features/auth';

const App = () => {
  const handleThreatDetected = (threat) => {
    console.warn('Security threat detected:', threat);
    // Implement threat response logic
  };
  
  return (
    <SecurityMonitor
      userId="user123"
      onThreatDetected={handleThreatDetected}
      enableRealTimeMonitoring={true}
      sensitivityLevel="medium"
      enableAutomatedResponses={true}
    >
      <AppContent />
    </SecurityMonitor>
  );
};
```

#### Step 2: Configure Security Rules
```typescript
const securityConfig = {
  monitoring: {
    enabled: true,
    interval: 60, // seconds
    sensitivity: 'medium',
    automatedResponses: true
  },
  threats: {
    bruteForce: {
      enabled: true,
      maxAttempts: 5,
      timeWindow: 300, // 5 minutes
      action: 'block'
    },
    suspiciousLocation: {
      enabled: true,
      action: 'alert'
    },
    unusualDevice: {
      enabled: true,
      action: 'verify'
    }
  }
};
```

## 🔄 Route Guard Migration

### Legacy Route Guards
```typescript
// Legacy route protection
const LegacyProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && !user.roles.includes(requiredRole)) {
    return <div>Access denied</div>;
  }
  
  return children;
};
```

### New Route Guards
```typescript
// New route protection
import { AuthGuard } from '@/features/auth';

const ProtectedRoute = ({ children, requiredRole }) => {
  return (
    <AuthGuard
      requireAuth={true}
      requiredRoles={requiredRole ? [requiredRole] : undefined}
      redirectTo="/login"
      fallback={<div>Access denied</div>}
    >
      {children}
    </AuthGuard>
  );
};
```

## 📱 Mobile App Migration

### React Native Authentication
```typescript
// React Native integration
import { LoginForm, useAuth } from '@/features/auth';

const MobileLogin = () => {
  const { login, isLoading, error } = useAuth();
  
  const handleLogin = async (credentials) => {
    try {
      await login(credentials);
      // Navigate to main app
    } catch (error) {
      // Handle error
    }
  };
  
  return (
    <LoginForm
      onSubmit={handleLogin}
      isLoading={isLoading}
      error={error}
      // Mobile-specific props
      mobileOptimized={true}
      keyboardType="email-address"
    />
  );
};
```

## 🔧 Configuration Migration

### Authentication Configuration
```typescript
// New authentication configuration
const authConfig = {
  providers: {
    local: {
      enabled: true,
      passwordPolicy: {
        minLength: 8,
        requireUppercase: true,
        requireNumbers: true,
        requireSpecialChars: true
      }
    },
    oauth: {
      enabled: true,
      providers: ['google', 'github', 'microsoft']
    },
    saml: {
      enabled: false,
      // SAML configuration
    }
  },
  mfa: {
    enabled: true,
    requiredForAdmin: true,
    optionalForUsers: true,
    methods: ['sms', 'email', 'authenticator']
  },
  session: {
    timeout: 3600, // 1 hour
    refreshEnabled: true,
    refreshThreshold: 300 // 5 minutes
  },
  security: {
    monitoring: true,
    bruteForceProtection: true,
    accountLockout: true,
    maxAttempts: 5
  }
};
```

## 🧪 Testing Migration

### Unit Tests
```typescript
// Testing authentication components
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from '@/features/auth';

describe('LoginForm', () => {
  test('submits form with valid credentials', async () => {
    const mockOnSubmit = jest.fn();
    
    render(<LoginForm onSubmit={mockOnSubmit} />);
    
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'test@example.com' }
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' }
    });
    fireEvent.click(screen.getByText('Login'));
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      });
    });
  });
});
```

### Integration Tests
```typescript
// Testing authentication flows
import { renderWithProviders } from '@/test/utils';
import { useAuth } from '@/features/auth';

describe('Authentication Flow', () => {
  test('complete login flow', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider
    });
    
    await act(async () => {
      await result.current.login({
        email: 'test@example.com',
        password: 'password123'
      });
    });
    
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBeDefined();
  });
});
```

## 🚨 Common Migration Issues

### Issue 1: Import Path Errors
**Problem**: Import statements not found after migration
**Solution**: Update all import paths to use new feature module structure
```typescript
// Wrong
import { LoginForm } from '@/components/auth/LoginForm';

// Correct
import { LoginForm } from '@/features/auth';
```

### Issue 2: Missing Props
**Problem**: Components expecting different props after migration
**Solution**: Update component props to match new interface
```typescript
// Legacy
<LoginForm onLogin={handleLogin} />

// New
<LoginForm onSubmit={handleLogin} />
```

### Issue 3: Authentication State Changes
**Problem**: Authentication state management changes
**Solution**: Update state management to use new useAuth hook
```typescript
// Legacy
const [user, setUser] = useState(null);

// New
const { user, isAuthenticated, login } = useAuth();
```

## 📈 Performance Considerations

### Optimization Tips
1. **Lazy Loading**: Load authentication components on demand
2. **Caching**: Cache authentication state and user data
3. **Debouncing**: Debounce form validation and API calls
4. **Memoization**: Memoize expensive operations

### Monitoring
1. **Authentication Metrics**: Track login success rates
2. **Performance Metrics**: Monitor authentication flow performance
3. **Security Metrics**: Track security events and threats
4. **User Experience**: Monitor user satisfaction with authentication

---

**Last Updated**: 2026-02-21  
**Migration Version**: 2.0.0  
**Maintained by**: QuietSpace Authentication Team
