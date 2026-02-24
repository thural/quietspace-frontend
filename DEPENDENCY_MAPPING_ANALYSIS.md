# Main-App Dependency Mapping Analysis

**Date**: February 23, 2026  
**Phase**: 1.2 - Dependency Mapping  
**Status**: COMPLETED

## 🎯 Executive Summary

The dependency mapping reveals a well-structured enterprise architecture with clear separation between service layers and UI components. The main-app follows a dependency injection pattern with centralized service management.

## 📊 Service Dependency Patterns

### **1. Authentication Service Dependencies**

#### **Core Authentication Services**
- **EnterpriseAuthService**: Centralized authentication logic
- **AuthFeatureService**: Feature-specific auth operations
- **AuthDataService**: Data layer for authentication

#### **Dependency Injection Pattern**
```typescript
// Standard DI pattern across features
const container = useDIContainer();
const authService = createFeatureAuthService(container);
```

#### **Service Locations**
- `/core/auth/` - Enterprise auth system
- `/features/auth/application/services/` - Feature auth services
- `/features/auth/data/repositories/` - Auth data repositories

### **2. Feature Service Dependencies**

#### **Feed Feature Services**
- **FeedService**: Feed data management
- **PostDataService**: Post CRUD operations
- **CommentDataService**: Comment management

#### **Chat Feature Services**
- **ChatService**: Chat functionality
- **ChatPresenceService**: Real-time presence
- **MessageService**: Message handling

#### **Notification Feature Services**
- **NotificationService**: Notification management
- **PushNotificationService**: Push notifications

#### **Profile Feature Services**
- **ProfileService**: User profile operations
- **ProfileDataService**: Profile data management

#### **Search Feature Services**
- **SearchService**: Search functionality
- **SearchDataService**: Search data operations

### **3. Cross-Cutting Service Dependencies**

#### **Shared Services**
- **CacheProvider**: Centralized caching
- **LoggingService**: Application logging
- **NetworkService**: HTTP client management
- **ThemeService**: Theme management

#### **Utility Services**
- **FileUploadService**: File handling
- **NavigationService**: Navigation management
- **ErrorReportingService**: Error tracking

## 🔧 Business Logic Patterns

### **1. Container Component Pattern**

#### **Standard Container Structure**
```typescript
class FeatureContainer extends PureComponent {
  private featureService: FeatureService;
  private dataService: DataService;

  constructor(props) {
    super(props);
    // DI-based service initialization
    this.featureService = this.props.featureService;
    this.dataService = this.props.dataService;
  }

  // Business logic methods
  private handleAction = async () => {
    try {
      await this.featureService.executeAction();
      this.props.onSuccess();
    } catch (error) {
      this.props.onError(error);
    }
  };

  render() {
    return (
      <PureUIComponent
        theme={this.props.theme}
        data={this.state.data}
        onAction={this.handleAction}
      />
    );
  }
}
```

#### **Identified Container Components**
- **AuthContainer**: Authentication orchestration
- **FeedContainer**: Feed management
- **ChatContainer**: Chat orchestration
- **ProfileContainer**: Profile management
- **NotificationContainer**: Notification management

### **2. Service Layer Pattern**

#### **Service Interface Pattern**
```typescript
interface IFeatureService {
  // Standard CRUD operations
  create(data: CreateData): Promise<Result>;
  read(id: string): Promise<Result>;
  update(id: string, data: UpdateData): Promise<Result>;
  delete(id: string): Promise<Result>;
  
  // Feature-specific operations
  featureSpecificAction(params: Params): Promise<Result>;
}
```

#### **Service Implementation Pattern**
```typescript
class FeatureService implements IFeatureService {
  constructor(
    private repository: FeatureRepository,
    private cacheProvider: ICacheProvider
  ) {}

  async create(data: CreateData): Promise<Result> {
    // Validation
    const validatedData = this.validateData(data);
    
    // Persistence
    const result = await this.repository.create(validatedData);
    
    // Caching
    await this.cacheProvider.set(result.id, result);
    
    return result;
  }
}
```

### **3. Repository Pattern**

#### **Repository Interface**
```typescript
interface IFeatureRepository {
  create(data: any): Promise<any>;
  findById(id: string): Promise<any>;
  findAll(params?: any): Promise<any[]>;
  update(id: string, data: any): Promise<any>;
  delete(id: string): Promise<void>;
}
```

#### **Repository Implementation**
```typescript
class FeatureRepository implements IFeatureRepository {
  constructor(
    private apiClient: AxiosInstance,
    private authService: IAuthService
  ) {}

  async create(data: any): Promise<any> {
    const token = await this.authService.getToken();
    const response = await this.apiClient.post('/api/feature', data, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  }
}
```

## 🎯 Prop Injection Opportunities

### **1. Current Direct Service Usage**

#### **Problematic Patterns**
```typescript
// ❌ DIRECT SERVICE IMPORT - TIGHT COUPLING
import { authService } from '@/services/authService';

const Component = () => {
  const handleLogin = async () => {
    await authService.login(credentials); // Direct service call
  };
};
```

#### **Prop Injection Solution**
```typescript
// ✅ PROP INJECTION - LOOSE COUPLING
interface IComponentProps {
  theme: ThemeTokens;
  onLogin: (credentials: LoginCredentials) => Promise<void>;
  isLoading?: boolean;
  error?: string;
}

const Component = ({ theme, onLogin, isLoading, error }: IComponentProps) => {
  return (
    <LoginForm
      theme={theme}
      onSubmit={onLogin}
      isLoading={isLoading}
      error={error}
    />
  );
};
```

### **2. Identified Prop Injection Points**

#### **Authentication Components**
- **LoginForm**: `onLoginSubmit`, `isLoading`, `error`
- **SignupForm**: `onSignupSubmit`, `isLoading`, `error`
- **ActivationForm**: `onActivate`, `isLoading`, `error`

#### **Feed Components**
- **CreatePostForm**: `onSubmit`, `isLoading`, `error`
- **PostCard**: `onLike`, `onComment`, `onShare`
- **LikeToggle**: `onLike`, `isActive`

#### **Chat Components**
- **MessageInput**: `onSendMessage`, `isLoading`
- **MessageList**: `messages`, `onLoadMore`

#### **Profile Components**
- **ProfileHeader**: `user`, `onEditProfile`
- **ProfileStats**: `stats`, `onRefresh`

### **3. Standard Prop Interface Pattern**

#### **Component Props Interface**
```typescript
interface IStandardComponentProps {
  // Required theme prop
  theme: ThemeTokens;
  
  // Data props
  data?: any;
  items?: any[];
  
  // Callback props
  onAction?: (data: any) => void;
  onSubmit?: (data: any) => Promise<void>;
  onChange?: (value: any) => void;
  
  // State props
  isLoading?: boolean;
  error?: string;
  disabled?: boolean;
  
  // Configuration props
  variant?: 'default' | 'compact' | 'mobile';
  size?: 'sm' | 'md' | 'lg';
  
  // Accessibility props
  testId?: string;
  ariaLabel?: string;
  className?: string;
}
```

## 🏗️ Service Layer Extraction Strategy

### **Phase 1: Service Interface Standardization**

#### **1.1 Create Service Interfaces**
```typescript
// Standard service interface
interface IFeatureService {
  // CRUD operations
  create(data: CreateData): Promise<Feature>;
  read(id: string): Promise<Feature>;
  update(id: string, data: UpdateData): Promise<Feature>;
  delete(id: string): Promise<void>;
  
  // Feature operations
  featureAction(params: FeatureParams): Promise<FeatureResult>;
  
  // Cache operations
  invalidateCache?(id?: string): void;
  clearCache?(): void;
}
```

#### **1.2 Standardize Repository Interfaces**
```typescript
interface IFeatureRepository {
  // Base CRUD
  create(data: any): Promise<any>;
  findById(id: string): Promise<any>;
  findAll(params?: QueryParams): Promise<any[]>;
  update(id: string, data: any): Promise<any>;
  delete(id: string): Promise<void>;
  
  // Query operations
  findByCriteria(criteria: SearchCriteria): Promise<any[]>;
  count(criteria?: SearchCriteria): Promise<number>;
  
  // Batch operations
  createBatch(items: any[]): Promise<any[]>;
  updateBatch(updates: BatchUpdate[]): Promise<any[]>;
  deleteBatch(ids: string[]): Promise<void>;
}
```

### **Phase 2: Container Component Refactoring**

#### **2.1 Standard Container Pattern**
```typescript
class FeatureContainer extends PureComponent<IContainerProps, IContainerState> {
  private featureService: IFeatureService;
  private unsubscribe?: () => void;

  constructor(props: IContainerProps) {
    super(props);
    
    // Service injection via DI
    this.featureService = this.props.featureService;
    
    this.state = {
      data: null,
      isLoading: false,
      error: null
    };
  }

  componentDidMount() {
    this.loadData();
    this.setupSubscriptions();
  }

  componentWillUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  private loadData = async () => {
    this.setState({ isLoading: true, error: null });
    
    try {
      const data = await this.featureService.read(this.props.id);
      this.setState({ data, isLoading: false });
    } catch (error) {
      this.setState({ error: error.message, isLoading: false });
    }
  };

  private handleAction = async (actionData: any) => {
    try {
      await this.featureService.featureAction(actionData);
      await this.loadData(); // Refresh data
    } catch (error) {
      this.setState({ error: error.message });
    }
  };

  render() {
    const { theme } = this.props;
    const { data, isLoading, error } = this.state;

    return (
      <PureUIComponent
        theme={theme}
        data={data}
        isLoading={isLoading}
        error={error}
        onAction={this.handleAction}
      />
    );
  }
}
```

### **Phase 3: UI Component Migration**

#### **3.1 Pure UI Component Pattern**
```typescript
class PureUIComponent extends PureComponent<IPureUIProps> {
  static defaultProps: Partial<IPureUIProps> = {
    variant: 'default',
    size: 'md',
    disabled: false
  };

  render() {
    const { theme, data, onAction, variant, size, disabled } = this.props;
    
    const styles = createComponentStyles({
      theme,
      variant,
      size,
      disabled
    });

    return (
      <div className={styles.container}>
        {/* Pure UI rendering - no service calls */}
        <button
          className={styles.button}
          onClick={() => onAction?.(data)}
          disabled={disabled}
        >
          {data?.label}
        </button>
      </div>
    );
  }
}
```

## 📋 Migration Priority Matrix

### **High Priority (Week 2) - Pure UI Components**

#### **Form Components**
| Component | Current Dependencies | Prop Injection Points | Migration Effort |
|-----------|---------------------|---------------------|------------------|
| TextInput | Internal styles | `value`, `onChange`, `disabled` | 2 hours |
| TitleInput | Internal styles | `value`, `onChange`, `disabled` | 2 hours |
| ReplyInput | Internal styles | `value`, `onChange`, `onSubmit` | 2 hours |
| FormControls | Internal styles | `onSubmit`, `isLoading`, `disabled` | 1 hour |

#### **Interaction Components**
| Component | Current Dependencies | Prop Injection Points | Migration Effort |
|-----------|---------------------|---------------------|------------------|
| LikeToggle | Icons, interfaces | `isActive`, `onLike` | 1 hour |
| DislikeToggle | Icons, interfaces | `isActive`, `onDislike` | 1 hour |
| CommentToggle | Icons, interfaces | `hasCommented`, `toggleForm` | 1 hour |
| ShareMenu | Icons, interfaces | `isVisible`, `onShare`, `onRepost` | 2 hours |

#### **Display Components**
| Component | Current Dependencies | Prop Injection Points | Migration Effort |
|-----------|---------------------|---------------------|------------------|
| PostStats | Interfaces | `post`, `commentCount` | 1 hour |
| PostContent | Interfaces | `post`, `showFullContent` | 2 hours |
| PostHeader | Interfaces | `author`, `createdAt`, `onAuthorClick` | 2 hours |
| PostMenu | Icons, interfaces | `postId`, `onMenuClick` | 2 hours |

### **Medium Priority (Week 3) - Hybrid Components**

#### **Auth Forms**
| Component | Service Dependencies | Business Logic | Migration Effort |
|-----------|---------------------|----------------|------------------|
| LoginForm | AuthService | Authentication, validation | 4 hours |
| SignupForm | AuthService | Registration, validation | 4 hours |
| ActivationForm | AuthService | Account activation | 3 hours |
| MFAVerification | AuthService | MFA verification | 3 hours |

#### **Content Forms**
| Component | Service Dependencies | Business Logic | Migration Effort |
|-----------|---------------------|----------------|------------------|
| CreatePostForm | PostService, FileUploadService | Post creation, file upload | 6 hours |
| EditPostForm | PostService | Post editing | 4 hours |
| CreateRepostForm | PostService | Repost creation | 3 hours |
| PollForm | PostService | Poll creation | 3 hours |

### **Low Priority (Week 4) - Complex Components**

#### **Container Components**
| Component | Service Dependencies | Business Logic | Migration Effort |
|-----------|---------------------|----------------|------------------|
| FeedContainer | FeedService, PostService | Feed orchestration | 8 hours |
| ChatContainer | ChatService, MessageService | Chat orchestration | 8 hours |
| ProfileContainer | ProfileService, PostService | Profile orchestration | 6 hours |

## 🎯 Implementation Strategy

### **Phase 1: Service Layer Standardization**
1. **Create standard service interfaces** for all features
2. **Standardize repository interfaces** across data layers
3. **Implement DI container patterns** for service injection
4. **Create service factory functions** for clean initialization

### **Phase 2: Container Component Refactoring**
1. **Extract business logic** from hybrid components
2. **Implement container pattern** with proper service injection
3. **Add proper error handling** and loading states
4. **Implement subscription patterns** for reactive updates

### **Phase 3: UI Component Migration**
1. **Migrate pure UI components** to ui-library
2. **Implement prop injection patterns** for all UI components
3. **Standardize theme integration** using ThemeTokens interface
4. **Add comprehensive TypeScript interfaces** for all components

### **Phase 4: Integration & Testing**
1. **Update all imports** to use new component locations
2. **Test component integration** between containers and UI
3. **Validate theme consistency** across all components
4. **Performance testing** and optimization

## 📊 Success Metrics

### **Code Quality Metrics**
- **Service Coupling**: Zero direct service imports in UI components
- **Prop Injection**: 100% of UI components use prop injection
- **Interface Compliance**: 100% of services implement standard interfaces
- **Type Safety**: 100% TypeScript coverage for all components

### **Architecture Metrics**
- **Component Reusability**: UI components usable across features
- **Testability**: Easy mocking of services for unit testing
- **Maintainability**: Clear separation between UI and business logic
- **Bundle Optimization**: Tree-shaking support for optimal bundle sizes

---

**Status**: ✅ Dependency mapping complete  
**Next**: Phase 2 - UI Component Migration  
**Confidence**: High - Clear migration path with detailed implementation strategy
