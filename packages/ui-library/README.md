# QuietSpace Shared UI Library

Enterprise-grade shared UI component library for the QuietSpace application.

## Overview

The QuietSpace Shared UI Library provides a comprehensive collection of reusable, enterprise-grade React components with TypeScript support, following modern architectural patterns and best practices.

## Architecture

### Component Structure
```
src/shared/ui/components/
├── authentication/     # Authentication components (9 components)
├── chat/              # Chat components (8 components)
├── notification/       # Notification components (6 components)
└── index.ts          # Main export file
```

### Design Principles

1. **Interface-First Development**: All components have comprehensive TypeScript interfaces
2. **Enterprise Architecture**: Components extend BaseClassComponent for consistency
3. **Decoupled Design**: Clean separation of concerns with barrel exports
4. **Accessibility First**: WCAG compliance with proper ARIA support
5. **Performance Optimized**: Lazy loading, infinite scroll, and efficient rendering

## Components

### Authentication Components

#### Form Components
- **LoginForm**: Enterprise login form with validation and error handling
- **SignupForm**: Complete registration form with field validation
- **ActivationForm**: Account activation with PIN input and countdown timer
- **AuthContainer**: Main authentication container with mode management

#### MFA Components
- **MFAEnrollment**: Multi-factor enrollment with multiple authentication methods
- **MFAVerification**: MFA verification with comprehensive method support

#### Guard Components
- **AuthGuard**: Role and permission-based authentication guard
- **ProtectedRoute**: Route-level protection with redirects
- **EnterpriseRoutesPattern**: Enterprise route management system
- **withAuth**: HOC for component-level authentication

### Chat Components

#### Main Container
- **ChatContainer**: Main chat container with analytics and real-time features

#### Chat Components
- **ChatCard**: Individual chat card with avatar and message preview
- **ChatSidebar**: Complete sidebar with search and chat list
- **ChatHeadline**: Chat header with participant information

#### Message Components
- **MessageList**: Message list with infinite scroll and presence indicators
- **MessageInput**: Message input with attachments and emoji support
- **MessageBox**: Individual message bubble component
- **ChatPanel**: Main chat panel with message area

### Notification Components

#### Main Components
- **NotificationCenter**: Main notification center with filtering and management
- **NotificationContainer**: Container with tabbed navigation and loading states
- **NotificationList**: List component with infinite scroll and grouping
- **NotificationCard**: Individual notification card with actions

#### Enterprise Components
- **EnterpriseNotificationCenter**: Enterprise-grade notification center with settings
- **RealTimeNotificationManager**: WebSocket-based real-time notification manager

## Usage

### Importing Components

```typescript
// Import specific components
import { LoginForm, ChatContainer, NotificationCenter } from '@/shared/ui/components';

// Import with types
import { 
  LoginForm, 
  type ILoginFormProps,
  ChatContainer,
  type IChatContainerProps 
} from '@/shared/ui/components';

// Import from specific categories
import { AuthGuard, ProtectedRoute } from '@/shared/ui/components/authentication';
import { ChatCard, MessageList } from '@/shared/ui/components/chat';
import { NotificationCard, NotificationCenter } from '@/shared/ui/components/notification';
```

### Basic Usage Examples

#### Authentication
```typescript
import { LoginForm, AuthGuard } from '@/shared/ui/components/authentication';

const LoginPage = () => {
  const handleLogin = async (credentials) => {
    // Handle login logic
  };

  return (
    <LoginForm
      onSubmit={handleLogin}
      showRememberMe={true}
      showForgotPassword={true}
    />
  );
};

const ProtectedPage = () => {
  return (
    <AuthGuard requiredRoles={['user']}>
      <div>Protected content</div>
    </AuthGuard>
  );
};
```

#### Chat
```typescript
import { ChatContainer, ChatSidebar, MessageList } from '@/shared/ui/components/chat';

const ChatPage = () => {
  return (
    <ChatContainer
      userId="user123"
      enableRealTime={true}
      showAnalytics={true}
    >
      <ChatSidebar
        chats={chats}
        onChatSelect={handleChatSelect}
        showSearch={true}
      />
      <MessageList
        messages={messages}
        currentUserId="user123"
        enableInfiniteScroll={true}
      />
    </ChatContainer>
  );
};
```

#### Notifications
```typescript
import { NotificationCenter, NotificationCard } from '@/shared/ui/components/notification';

const NotificationPage = () => {
  return (
    <NotificationCenter
      userId="user123"
      showFilters={true}
      showMarkAllRead={true}
      onNotificationClick={handleNotificationClick}
    />
  );
};
```

## Component Props

All components follow a consistent prop structure:

```typescript
interface IComponentProps extends ISharedComponentProps {
  // Component-specific props
  specificProp: string;
  
  // Common props (inherited from ISharedComponentProps)
  className?: string;
  style?: React.CSSProperties;
  testId?: string;
  'aria-label'?: string;
}
```

## State Management

Components use the `BaseClassComponent` pattern for consistent state management:

```typescript
interface IComponentState extends IBaseComponentState {
  // Component-specific state
  isLoading: boolean;
  error: Error | null;
  data: any;
}
```

## Error Handling

All components include comprehensive error handling:

```typescript
const handleError = (error: Error) => {
  console.error('Component error:', error);
  // Error reporting logic
};

<Component onError={handleError} />
```

## Accessibility

Components are built with accessibility in mind:

- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Color contrast compliance

## Performance Features

### Lazy Loading
```typescript
const LazyComponent = React.lazy(() => import('@/shared/ui/components/Component'));
```

### Infinite Scroll
```typescript
<MessageList
  enableInfiniteScroll={true}
  onLoadMore={loadMoreMessages}
  hasMore={hasMoreMessages}
  isLoading={isLoading}
/>
```

### Real-time Updates
```typescript
<ChatContainer
  enableRealTime={true}
  enableOptimisticUpdates={true}
  cacheStrategy="moderate"
/>
```

## Styling

Components use styled-components with theme integration:

```typescript
import { ThemeProvider } from 'styled-components';

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <YourComponents />
    </ThemeProvider>
  );
};
```

## Testing

Components are designed to be testable:

```typescript
import { render, screen } from '@testing-library/react';
import { LoginForm } from '@/shared/ui/components/authentication';

test('LoginForm renders correctly', () => {
  render(<LoginForm onSubmit={jest.fn()} />);
  expect(screen.getByRole('form')).toBeInTheDocument();
});
```

## Migration Guide

### From Feature Components
1. Update import paths:
   ```typescript
   // Before
   import LoginForm from '@/features/auth/presentation/components/LoginForm';
   
   // After
   import { LoginForm } from '@/shared/ui/components/authentication';
   ```

2. Update prop types if needed (interfaces are now exported)

3. Test component functionality

### Best Practices

1. **Use TypeScript interfaces** for all props and state
2. **Follow the established patterns** for consistency
3. **Implement proper error handling** in all components
4. **Ensure accessibility** compliance
5. **Test components thoroughly** before deployment

## Documentation

📚 **Comprehensive documentation is now available in the [docs/](./docs/) directory:**

- **[Getting Started Guide](./docs/README.md)** - Navigation and overview of all documentation
- **[Guides](./docs/guides/)** - Step-by-step guides for implementation and usage
- **[Reports](./docs/reports/)** - Analysis and compliance reports
- **[Implementation](./docs/implementation/)** - Technical implementation details

### Key Documentation
- **[Styling Compliance Guide](./docs/guides/STYLING_COMPLIANCE_GUIDE.md)** - Complete styling standards
- **[UI Library Modularization Guide](./docs/guides/UI_LIBRARY_MODULARIZATION_GUIDE.md)** - Setup and configuration
- **[Theme Usage Guide](./docs/guides/theme-usage-guide.md)** - Theme system integration

## Contributing

When adding new components:

1. Follow the established directory structure
2. Create comprehensive TypeScript interfaces
3. Include proper JSDoc documentation
4. Implement accessibility features
5. Add unit tests
6. Update barrel exports

## Support

For issues, questions, or contributions:
- Check the component documentation
- Review the interface definitions
- Test with the provided examples
- Follow the established patterns

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-17  
**Author**: QuietSpace UI Library Team
