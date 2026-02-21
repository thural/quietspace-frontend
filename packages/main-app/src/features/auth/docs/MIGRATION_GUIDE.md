# Authentication Migration Guide

## 🎯 Overview

This guide provides step-by-step instructions for migrating to the new Authentication feature module, including upgrading from legacy authentication systems and integrating new features.

## 📋 Migration Checklist

### Pre-Migration Preparation
- [ ] Backup current authentication configuration
- [ ] Review current authentication flows
- [ ] Identify custom authentication components
- [ ] Document existing security requirements
- [ ] Test current authentication functionality

### Migration Steps
- [ ] Update import statements
- [ ] Migrate authentication components
- [ ] Update authentication logic
- [ ] Configure MFA settings
- [ ] Set up security monitoring
- [ ] Update routing and guards
- [ ] Test authentication flows
- [ ] Update documentation

### Post-Migration Validation
- [ ] Verify all authentication flows work
- [ ] Test MFA functionality
- [ ] Validate security monitoring
- [ ] Check performance metrics
- [ ] Update team documentation

## 🔄 Migration from Legacy Authentication

### Step 1: Update Import Statements

#### Before (Legacy)
```typescript
// Old import paths
import LoginForm from '@/components/auth/LoginForm';
import { useAuth } from '@/hooks/useAuth';
import { AuthGuard } from '@/components/guards/AuthGuard';
```

#### After (New Module)
```typescript
// New import paths
import { LoginForm } from '@/features/auth';
import { useAuth } from '@/features/auth';
import { AuthGuard } from '@/features/auth';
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
