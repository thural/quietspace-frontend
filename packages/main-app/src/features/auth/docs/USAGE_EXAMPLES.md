# Authentication Usage Examples

## 🎯 Overview

Practical implementation examples for the Authentication feature module, demonstrating common use cases and best practices.

## 🔐 Basic Authentication

### Simple Login Page
```typescript
import { LoginForm, useAuth } from '@/features/auth';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();

  const handleLogin = async (credentials) => {
    try {
      await login(credentials);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="login-container">
      <h1>Welcome Back</h1>
      <LoginForm
        onSubmit={handleLogin}
        isLoading={isLoading}
        error={error}
        showRememberMe={true}
        showForgotPassword={true}
        enableSocialLogin={true}
      />
    </div>
  );
};
```

### Registration Page
```typescript
import { SignupForm, useAuth } from '@/features/auth';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuth();

  const handleSignup = async (userData) => {
    try {
      await register(userData);
      navigate('/verify-email');
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return (
    <div className="register-container">
      <h1>Create Account</h1>
      <SignupForm
        onSubmit={handleSignup}
        isLoading={isLoading}
        error={error}
        requireEmailVerification={true}
        showTermsAndConditions={true}
        passwordRequirements={{
          minLength: 8,
          requireUppercase: true,
          requireNumbers: true,
          requireSpecialChars: true
        }}
      />
    </div>
  );
};
```

## 🛡️ Protected Routes

### Route Protection with Roles
```typescript
import { AuthGuard } from '@/features/auth';
import { AdminDashboard } from './AdminDashboard';
import { UserDashboard } from './UserDashboard';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Protected admin routes */}
      <Route
        path="/admin/*"
        element={
          <AuthGuard
            requireAuth={true}
            requiredRoles={['admin']}
            redirectTo="/login"
            fallback={<div>Access denied. Admin privileges required.</div>}
          >
            <AdminDashboard />
          </AuthGuard>
        }
      />
      
      {/* Protected user routes */}
      <Route
        path="/dashboard/*"
        element={
          <AuthGuard
            requireAuth={true}
            requiredRoles={['user', 'admin']}
            redirectTo="/login"
          >
            <UserDashboard />
          </AuthGuard>
        }
      />
    </Routes>
  );
};
```

### Conditional Content Based on Auth
```typescript
import { useAuth } from '@/features/auth';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="app-header">
      <div className="logo">
        <h1>QuietSpace</h1>
      </div>
      
      <nav className="navigation">
        {isAuthenticated ? (
          <>
            <span>Welcome, {user?.firstName}!</span>
            <button onClick={logout}>Logout</button>
            {user?.roles.includes('admin') && (
              <button onClick={() => navigate('/admin')}>
                Admin Panel
              </button>
            )}
          </>
        ) : (
          <>
            <button onClick={() => navigate('/login')}>Login</button>
            <button onClick={() => navigate('/register')}>Sign Up</button>
          </>
        )}
      </nav>
    </header>
  );
};
```

## 🔐 Multi-Factor Authentication

### MFA Setup Flow
```typescript
import { MFAEnrollment, MFAVerification } from '@/features/auth';
import { useState } from 'react';

const MFASetup = () => {
  const [step, setStep] = useState<'enroll' | 'verify'>('enroll');
  const [method, setMethod] = useState<MFAMethod>('authenticator');
  const [userId] = useState('user123'); // Get from auth context

  const handleEnrollmentComplete = (result) => {
    console.log('MFA enrollment completed:', result);
    setMethod(result.method);
    setStep('verify');
  };

  const handleVerificationSuccess = (result) => {
    console.log('MFA verified:', result);
    navigate('/dashboard');
  };

  if (step === 'enroll') {
    return (
      <div className="mfa-enrollment">
        <h2>Set Up Multi-Factor Authentication</h2>
        <MFAEnrollment
          userId={userId}
          supportedMethods={['sms', 'email', 'authenticator']}
          onEnrollmentComplete={handleEnrollmentComplete}
          showBackupCodes={true}
          autoEnroll={false}
        />
      </div>
    );
  }

  return (
    <div className="mfa-verification">
      <h2>Verify Multi-Factor Authentication</h2>
      <MFAVerification
        userId={userId}
        method={method}
        onSuccess={handleVerificationSuccess}
        allowMethodSwitch={true}
        allowResend={true}
        resendCooldown={30}
      />
    </div>
  );
};
```

### MFA Required During Login
```typescript
import { LoginForm, MFAVerification, useAuth } from '@/features/auth';

const SecureLoginPage = () => {
  const { login, authenticateWithMFA } = useAuth();
  const [showMFA, setShowMFA] = useState(false);
  const [tempUserId, setTempUserId] = useState<string | null>(null);

  const handleLogin = async (credentials) => {
    try {
      const result = await login(credentials);
      
      if (result.mfaRequired) {
        setTempUserId(result.userId);
        setShowMFA(true);
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleMFAVerification = async (mfaResult) => {
    try {
      await authenticateWithMFA(tempUserId!, mfaResult);
      navigate('/dashboard');
    } catch (error) {
      console.error('MFA verification failed:', error);
    }
  };

  return (
    <div className="secure-login">
      {!showMFA ? (
        <LoginForm onSubmit={handleLogin} />
      ) : (
        <MFAVerification
          userId={tempUserId!}
          method="authenticator"
          onSuccess={handleMFAVerification}
        />
      )}
    </div>
  );
};
```

## 🔒 Security Monitoring

### Real-time Security Monitoring
```typescript
import { SecurityMonitor, useSecurity } from '@/features/auth';

const SecureApp = () => {
  const { user } = useAuth();
  const [threats, setThreats] = useState<SecurityThreat[]>([]);

  const handleThreatDetected = (threat: SecurityThreat) => {
    console.warn('Security threat detected:', threat);
    setThreats(prev => [...prev, threat]);
    
    // Implement threat response logic
    if (threat.severity === 'critical') {
      // Force logout or take immediate action
      logout();
      navigate('/security-alert');
    }
  };

  const handleThreatResponse = async (threatId: string, action: string) => {
    try {
      await securityService.respondToThreat(threatId, action);
      setThreats(prev => prev.filter(t => t.id !== threatId));
    } catch (error) {
      console.error('Failed to respond to threat:', error);
    }
  };

  return (
    <SecurityMonitor
      userId={user?.id || ''}
      onThreatDetected={handleThreatDetected}
      enableRealTimeMonitoring={true}
      sensitivityLevel="medium"
      enableAutomatedResponses={true}
    >
      <div className="app-content">
        {threats.length > 0 && (
          <div className="security-alerts">
            <h3>Security Alerts</h3>
            {threats.map(threat => (
              <div key={threat.id} className={`threat ${threat.severity}`}>
                <p>{threat.description}</p>
                <div className="threat-actions">
                  <button onClick={() => handleThreatResponse(threat.id, 'acknowledge')}>
                    Acknowledge
                  </button>
                  <button onClick={() => handleThreatResponse(threat.id, 'block')}>
                    Block User
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <AppContent />
      </div>
    </SecurityMonitor>
  );
};
```

### Security Dashboard
```typescript
import { useSecurity } from '@/features/auth';

const SecurityDashboard = () => {
  const { threats, isMonitoring, lastCheck, checkThreats } = useSecurity('user123');
  const [loading, setLoading] = useState(false);

  const handleRefreshThreats = async () => {
    setLoading(true);
    try {
      await checkThreats();
    } catch (error) {
      console.error('Failed to refresh threats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getThreatStats = () => {
    const stats = {
      total: threats.length,
      critical: threats.filter(t => t.severity === 'critical').length,
      high: threats.filter(t => t.severity === 'high').length,
      medium: threats.filter(t => t.severity === 'medium').length,
      low: threats.filter(t => t.severity === 'low').length
    };
    return stats;
  };

  const stats = getThreatStats();

  return (
    <div className="security-dashboard">
      <div className="dashboard-header">
        <h2>Security Dashboard</h2>
        <div className="status-indicator">
          <span className={`status ${isMonitoring ? 'active' : 'inactive'}`}>
            {isMonitoring ? 'Monitoring Active' : 'Monitoring Inactive'}
          </span>
          <span className="last-check">
            Last check: {lastCheck ? lastCheck.toLocaleString() : 'Never'}
          </span>
        </div>
        <button onClick={handleRefreshThreats} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Threats'}
        </button>
      </div>

      <div className="threat-stats">
        <div className="stat-card">
          <h3>{stats.total}</h3>
          <p>Total Threats</p>
        </div>
        <div className="stat-card critical">
          <h3>{stats.critical}</h3>
          <p>Critical</p>
        </div>
        <div className="stat-card high">
          <h3>{stats.high}</h3>
          <p>High</p>
        </div>
        <div className="stat-card medium">
          <h3>{stats.medium}</h3>
          <p>Medium</p>
        </div>
        <div className="stat-card low">
          <h3>{stats.low}</h3>
          <p>Low</p>
        </div>
      </div>

      <div className="threat-list">
        <h3>Recent Threats</h3>
        {threats.length === 0 ? (
          <p>No threats detected</p>
        ) : (
          threats.map(threat => (
            <div key={threat.id} className={`threat-item ${threat.severity}`}>
              <div className="threat-info">
                <h4>{threat.type.replace('_', ' ').toUpperCase()}</h4>
                <p>{threat.description}</p>
                <small>Detected: {threat.detectedAt.toLocaleString()}</small>
              </div>
              <div className="threat-status">
                <span className={`severity ${threat.severity}`}>
                  {threat.severity.toUpperCase()}
                </span>
                <span className={`resolved ${threat.resolved ? 'yes' : 'no'}`}>
                  {threat.resolved ? 'Resolved' : 'Active'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
```

## 📱 Mobile Authentication

### React Native Authentication
```typescript
import { LoginForm, useAuth } from '@/features/auth';
import { View, Text, StyleSheet } from 'react-native';

const MobileLogin = () => {
  const { login, isLoading, error } = useAuth();
  const navigation = useNavigation();

  const handleLogin = async (credentials) => {
    try {
      await login(credentials);
      navigation.navigate('MainApp');
    } catch (err) {
      console.error('Mobile login failed:', err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to QuietSpace</Text>
      <LoginForm
        onSubmit={handleLogin}
        isLoading={isLoading}
        error={error}
        mobileOptimized={true}
        keyboardType="email-address"
        autoCapitalize="none"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30
  }
});
```

## 🔧 Custom Authentication Flows

### Custom Authentication Provider
```typescript
import { AuthProvider, useAuth } from '@/features/auth';

const CustomAuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null
  });

  const customLogin = async (credentials) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Custom authentication logic
      const result = await customAuthService.authenticate(credentials);
      
      if (result.success) {
        setAuthState({
          user: result.user,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error as Error
      }));
      throw error;
    }
  };

  const customLogout = async () => {
    try {
      await customAuthService.logout();
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <AuthProvider
      value={{
        ...authState,
        login: customLogin,
        logout: customLogout,
        // ... other auth methods
      }}
    >
      {children}
    </AuthProvider>
  );
};
```

### Social Authentication Integration
```typescript
import { LoginForm } from '@/features/auth';

const SocialLoginPage = () => {
  const handleSocialLogin = async (provider: string) => {
    try {
      // Custom social login logic
      const result = await socialAuthService.login(provider);
      
      if (result.success) {
        navigate('/dashboard');
      } else {
        console.error('Social login failed:', result.error);
      }
    } catch (error) {
      console.error('Social login error:', error);
    }
  };

  const handleEmailLogin = async (credentials) => {
    try {
      await authService.login(credentials);
      navigate('/dashboard');
    } catch (error) {
      console.error('Email login failed:', error);
    }
  };

  return (
    <div className="social-login">
      <h1>Login to QuietSpace</h1>
      
      <div className="social-buttons">
        <button onClick={() => handleSocialLogin('google')}>
          Continue with Google
        </button>
        <button onClick={() => handleSocialLogin('github')}>
          Continue with GitHub
        </button>
        <button onClick={() => handleSocialLogin('microsoft')}>
          Continue with Microsoft
        </button>
      </div>
      
      <div className="divider">
        <span>OR</span>
      </div>
      
      <LoginForm
        onSubmit={handleEmailLogin}
        showSocialLogin={false}
        showRememberMe={true}
        showForgotPassword={true}
      />
    </div>
  );
};
```

## 🧪 Testing Examples

### Component Testing
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from '@/features/auth';
import { AuthProvider } from '@/features/auth';

describe('LoginForm', () => {
  const renderWithProvider = (component) => {
    return render(
      <AuthProvider>
        {component}
      </AuthProvider>
    );
  };

  test('renders login form correctly', () => {
    renderWithProvider(<LoginForm onSubmit={jest.fn()} />);
    
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  test('submits form with valid credentials', async () => {
    const mockOnSubmit = jest.fn();
    
    renderWithProvider(<LoginForm onSubmit={mockOnSubmit} />);
    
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

  test('shows error message when provided', () => {
    const error = new Error('Invalid credentials');
    
    renderWithProvider(
      <LoginForm onSubmit={jest.fn()} error={error} />
    );
    
    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
  });

  test('shows loading state', () => {
    renderWithProvider(
      <LoginForm onSubmit={jest.fn()} isLoading={true} />
    );
    
    expect(screen.getByText('Login')).toBeDisabled();
  });
});
```

### Hook Testing
```typescript
import { renderHook, act } from '@testing-library/react';
import { useAuth } from '@/features/auth';
import { AuthProvider } from '@/features/auth';

describe('useAuth', () => {
  const wrapper = ({ children }) => (
    <AuthProvider>
      {children}
    </AuthProvider>
  );

  test('initial auth state is correct', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test('login updates auth state correctly', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    const mockCredentials = {
      email: 'test@example.com',
      password: 'password123'
    };

    await act(async () => {
      await result.current.login(mockCredentials);
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBeDefined();
    expect(result.current.user?.email).toBe('test@example.com');
  });

  test('logout clears auth state', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    // First login
    await act(async () => {
      await result.current.login({
        email: 'test@example.com',
        password: 'password123'
      });
    });

    // Then logout
    await act(async () => {
      await result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });
});
```

---

**Last Updated**: 2026-02-21  
**Examples Version**: 2.0.0  
**Maintained by**: QuietSpace Authentication Team
