# Authentication API Reference

## 📖 Overview

Complete API documentation for all authentication components, services, and utilities in the Authentication feature module.

## 🔐 Components

### LoginForm

Authentication form for user login with comprehensive validation and error handling.

#### Props
```typescript
interface ILoginFormProps extends ISharedComponentProps {
  /** Callback function when form is submitted */
  onSubmit: (credentials: LoginCredentials) => Promise<void>;
  
  /** Show remember me checkbox */
  showRememberMe?: boolean;
  
  /** Show forgot password link */
  showForgotPassword?: boolean;
  
  /** Enable social login options */
  enableSocialLogin?: boolean;
  
  /** Custom validation rules */
  validationRules?: ValidationRules;
  
  /** Initial form values */
  initialValues?: Partial<LoginCredentials>;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Error state */
  error?: Error | null;
  
  /** Success callback */
  onSuccess?: (user: User) => void;
  
  /** Error callback */
  onError?: (error: Error) => void;
}
```

#### Usage Example
```typescript
import { LoginForm } from '@/features/auth';

const LoginPage = () => {
  const handleLogin = async (credentials) => {
    try {
      await authService.login(credentials);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    }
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

### SignupForm

Registration form with comprehensive field validation and user onboarding.

#### Props
```typescript
interface ISignupFormProps extends ISharedComponentProps {
  /** Callback function when form is submitted */
  onSubmit: (userData: SignupData) => Promise<void>;
  
  /** Enable email verification */
  requireEmailVerification?: boolean;
  
  /** Enable phone verification */
  requirePhoneVerification?: boolean;
  
  /** Show terms and conditions */
  showTermsAndConditions?: boolean;
  
  /** Custom validation rules */
  validationRules?: SignupValidationRules;
  
  /** Password strength requirements */
  passwordRequirements?: PasswordRequirements;
  
  /** Loading state */
  isLoading?: boolean;
  
  /** Error state */
  error?: Error | null;
  
  /** Success callback */
  onSuccess?: (user: User) => void;
  
  /** Error callback */
  onError?: (error: Error) => void;
}
```

#### Usage Example
```typescript
import { SignupForm } from '@/features/auth';

const RegisterPage = () => {
  const handleSignup = async (userData) => {
    try {
      await authService.signup(userData);
      navigate('/verify-email');
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };

  return (
    <SignupForm
      onSubmit={handleSignup}
      requireEmailVerification={true}
      showTermsAndConditions={true}
      passwordRequirements={{
        minLength: 8,
        requireUppercase: true,
        requireNumbers: true,
        requireSpecialChars: true
      }}
    />
  );
};
```

### MFAEnrollment

Multi-factor authentication enrollment component with support for multiple MFA methods.

#### Props
```typescript
interface IMFAEnrollmentProps extends ISharedComponentProps {
  /** User ID for MFA enrollment */
  userId: string;
  
  /** Supported MFA methods */
  supportedMethods?: MFAMethod[];
  
  /** Callback when enrollment is complete */
  onEnrollmentComplete: (result: MFAEnrollmentResult) => void;
  
  /** Callback when enrollment fails */
  onEnrollmentError?: (error: Error) => void;
  
  /** Show backup codes option */
  showBackupCodes?: boolean;
  
  /** Auto-enroll in available methods */
  autoEnroll?: boolean;
  
  /** Loading state */
  isLoading?: boolean;
}
```

#### Usage Example
```typescript
import { MFAEnrollment } from '@/features/auth';

const MFASetup = () => {
  const handleEnrollmentComplete = (result) => {
    console.log('MFA enrollment completed:', result);
    navigate('/dashboard');
  };

  return (
    <MFAEnrollment
      userId="user123"
      supportedMethods={['sms', 'email', 'authenticator', 'backup']}
      onEnrollmentComplete={handleEnrollmentComplete}
      showBackupCodes={true}
    />
  );
};
```

### MFAVerification

Multi-factor authentication verification component.

#### Props
```typescript
interface IMFAVerificationProps extends ISharedComponentProps {
  /** User ID for MFA verification */
  userId: string;
  
  /** MFA method to verify */
  method: MFAMethod;
  
  /** Callback when verification is successful */
  onSuccess: (result: MFAVerificationResult) => void;
  
  /** Callback when verification fails */
  onError?: (error: Error) => void;
  
  /** Allow method switching */
  allowMethodSwitch?: boolean;
  
  /** Resend code option */
  allowResend?: boolean;
  
  /** Resend cooldown in seconds */
  resendCooldown?: number;
  
  /** Loading state */
  isLoading?: boolean;
}
```

### SecurityMonitor

Real-time security monitoring and threat detection component.

#### Props
```typescript
interface ISecurityMonitorProps extends ISharedComponentProps {
  /** User ID to monitor */
  userId: string;
  
  /** Callback when threat is detected */
  onThreatDetected: (threat: SecurityThreat) => void;
  
  /** Enable real-time monitoring */
  enableRealTimeMonitoring?: boolean;
  
  ** Monitoring interval in seconds */
  monitoringInterval?: number;
  
  /** Threat sensitivity level */
  sensitivityLevel?: ThreatSensitivity;
  
  /** Enable automated responses */
  enableAutomatedResponses?: boolean;
  
  /** Custom threat detection rules */
  customRules?: ThreatDetectionRule[];
}
```

### AuthGuard

Route protection component with role-based access control.

#### Props
```typescript
interface IAuthGuardProps extends ISharedComponentProps {
  /** Children to protect */
  children: React.ReactNode;
  
  /** Required authentication status */
  requireAuth?: boolean;
  
  /** Required user roles */
  requiredRoles?: string[];
  
  /** Required permissions */
  requiredPermissions?: string[];
  
  /** Fallback component for unauthorized access */
  fallback?: React.ReactNode;
  
  /** Redirect URL for unauthorized access */
  redirectTo?: string;
  
  /** Loading component during auth check */
  loadingComponent?: React.ReactNode;
}
```

#### Usage Example
```typescript
import { AuthGuard } from '@/features/auth';

const AdminPage = () => {
  return (
    <AuthGuard
      requireAuth={true}
      requiredRoles={['admin']}
      redirectTo="/login"
      fallback={<div>Access denied</div>}
    >
      <div>Admin content</div>
    </AuthGuard>
  );
};
```

## 🔧 Services

### AuthService

Main authentication service providing core authentication functionality.

#### Methods
```typescript
class AuthService {
  /** Authenticate user with credentials */
  async authenticate(credentials: LoginCredentials): Promise<AuthResult>;
  
  /** Register new user */
  async register(userData: SignupData): Promise<RegistrationResult>;
  
  /** Logout user */
  async logout(): Promise<void>;
  
  /** Refresh authentication token */
  async refreshToken(token: string): Promise<AuthToken>;
  
  /** Get current user */
  async getCurrentUser(): Promise<User | null>;
  
  /** Update user profile */
  async updateProfile(updates: ProfileUpdates): Promise<User>;
  
  /** Change password */
  async changePassword(oldPassword: string, newPassword: string): Promise<void>;
  
  /** Reset password */
  async resetPassword(email: string): Promise<void>;
  
  /** Verify email */
  async verifyEmail(token: string): Promise<void>;
  
  /** Enable MFA */
  async enableMFA(method: MFAMethod): Promise<MFASetupResult>;
  
  /** Verify MFA */
  async verifyMFA(userId: string, code: string, method: MFAMethod): Promise<boolean>;
  
  /** Disable MFA */
  async disableMFA(userId: string): Promise<void>;
}
```

### SecurityService

Security monitoring and threat detection service.

#### Methods
```typescript
class SecurityService {
  /** Start monitoring user */
  startMonitoring(userId: string, options?: MonitoringOptions): void;
  
  /** Stop monitoring user */
  stopMonitoring(userId: string): void;
  
  /** Check for security threats */
  async checkThreats(userId: string): Promise<SecurityThreat[]>;
  
  /** Report security event */
  async reportEvent(event: SecurityEvent): Promise<void>;
  
  /** Get security metrics */
  getSecurityMetrics(userId: string): SecurityMetrics;
  
  /** Block user */
  async blockUser(userId: string, reason: string): Promise<void>;
  
  /** Unblock user */
  async unblockUser(userId: string): Promise<void>;
}
```

## 📝 Types and Interfaces

### Core Types
```typescript
interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  roles: string[];
  permissions: string[];
  isActive: boolean;
  isEmailVerified: boolean;
  mfaEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

interface SignupData {
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  acceptTerms?: boolean;
}

interface AuthResult {
  success: boolean;
  user?: User;
  token?: string;
  refreshToken?: string;
  mfaRequired?: boolean;
  error?: string;
}

interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  tokenType: string;
}
```

### MFA Types
```typescript
type MFAMethod = 'sms' | 'email' | 'authenticator' | 'backup';

interface MFAEnrollmentResult {
  success: boolean;
  method: MFAMethod;
  backupCodes?: string[];
  qrCode?: string;
  error?: string;
}

interface MFAVerificationResult {
  success: boolean;
  method: MFAMethod;
  trustDevice?: boolean;
  error?: string;
}
```

### Security Types
```typescript
interface SecurityThreat {
  id: string;
  userId: string;
  type: ThreatType;
  severity: ThreatSeverity;
  description: string;
  detectedAt: Date;
  resolved: boolean;
  actions: SecurityAction[];
}

type ThreatType = 
  | 'brute_force'
  | 'suspicious_location'
  | 'unusual_device'
  | 'multiple_failed_attempts'
  | 'account_takeover';

type ThreatSeverity = 'low' | 'medium' | 'high' | 'critical';

interface SecurityEvent {
  id: string;
  userId: string;
  type: string;
  description: string;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  location?: GeoLocation;
}
```

## 🎯 Hooks

### useAuth

React hook for authentication state and operations.

```typescript
interface UseAuthResult {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: Error | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  register: (userData: SignupData) => Promise<void>;
  refreshToken: () => Promise<void>;
  updateProfile: (updates: ProfileUpdates) => Promise<void>;
}

const useAuth = (): UseAuthResult;
```

#### Usage Example
```typescript
import { useAuth } from '@/features/auth';

const ProfilePage = () => {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.firstName}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
};
```

### useSecurity

React hook for security monitoring.

```typescript
interface UseSecurityResult {
  threats: SecurityThreat[];
  isMonitoring: boolean;
  lastCheck: Date | null;
  startMonitoring: () => void;
  stopMonitoring: () => void;
  checkThreats: () => Promise<SecurityThreat[]>;
  reportThreat: (threat: SecurityThreat) => Promise<void>;
}

const useSecurity = (userId: string): UseSecurityResult;
```

## 🔗 Integration Examples

### Complete Authentication Flow
```typescript
import { useAuth, AuthGuard } from '@/features/auth';

const App = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {isAuthenticated ? (
        <AuthGuard requireAuth={true}>
          <Dashboard user={user} />
        </AuthGuard>
      ) : (
        <LoginPage />
      )}
    </div>
  );
};
```

### MFA Integration
```typescript
import { MFAEnrollment, MFAVerification } from '@/features/auth';

const MFAFlow = () => {
  const [step, setStep] = useState<'enroll' | 'verify'>('enroll');
  const [method, setMethod] = useState<MFAMethod>('authenticator');

  if (step === 'enroll') {
    return (
      <MFAEnrollment
        userId="user123"
        supportedMethods={['sms', 'email', 'authenticator']}
        onEnrollmentComplete={(result) => {
          setMethod(result.method);
          setStep('verify');
        }}
      />
    );
  }

  return (
    <MFAVerification
      userId="user123"
      method={method}
      onSuccess={(result) => {
        console.log('MFA verified:', result);
        navigate('/dashboard');
      }}
    />
  );
};
```

---

**Last Updated**: 2026-02-21  
**API Version**: 2.0.0  
**Maintained by**: QuietSpace Authentication Team
