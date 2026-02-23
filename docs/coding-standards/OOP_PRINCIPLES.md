# OOP Principles

## 🎯 **Overview**

Comprehensive guidelines for implementing object-oriented programming principles that promote maintainability, reusability, and code clarity in the QuietSpace Frontend project.

---

## 📋 **Table of Contents**

1. [Core Principles](#core-principles)
2. [Design Patterns](#design-patterns)
3. [Implementation Patterns](#implementation-patterns)
4. [Best Practices](#best-practices)
5. [Code Examples](#code-examples)

---

## 🏗️ **Core Principles**

### **Single Responsibility Principle (SRP)**
- **Definition**: Each class should have one, and only one, reason to change
- **Benefits**: Easier testing, better maintainability, reduced coupling
- **Implementation**: Classes focused on single business capability
- **Examples**: Database repository, authentication service, cache manager

```typescript
// ✅ Good: Single responsibility
class UserRepository {
  constructor(private database: Database) {}
  
  async findById(id: string): Promise<User | null> {
    return this.database.findById(id);
  }
  
  async save(user: User): Promise<void> {
    return this.database.save(user);
  }
  
  async delete(id: string): Promise<void> {
    return this.database.delete(id);
  }
}

// ❌ Avoid: Multiple responsibilities
class UserAndAuthRepository {
  // Handles both user data and authentication
  async save(user: User): Promise<void>
  async authenticate(credentials: Credentials): Promise<AuthResult>
  
  // Mixed responsibilities - violates SRP
}
```

### **Open/Closed Principle (OCP)**
- **Definition**: Software entities should be open for extension but closed for modification
- **Benefits**: Flexibility, testability, plugin architecture
- **Implementation**: Interfaces, abstract classes, dependency injection
- **Examples**: Plugin system, theme system, repository pattern

```typescript
// ✅ Good: Open for extension
interface IPlugin {
  name: string;
  version: string;
  install(container: any): void;
  uninstall(): void;
}

class PluginManager {
  private plugins: Map<string, IPlugin> = new Map();
  
  register(plugin: IPlugin): void {
    this.plugins.set(plugin.name, plugin);
  }
  
  install(pluginName: string): void {
    const plugin = this.plugins.get(pluginName);
    if (plugin) {
      plugin.install(this.container);
    }
  }
}
```

### **Liskov Substitution Principle (LSP)**
- **Definition**: Subtypes must be substitutable for their base types without altering the correctness of the program
- **Benefits**: Code reusability, flexibility, maintainable inheritance hierarchies
- **Implementation**: Proper inheritance design, interface contracts
- **Examples**: Component replacement, service substitution

```typescript
// ✅ Good: Liskov Substitution compliant
interface IComponent {
  render(): React.ReactNode;
  props: IComponentProps;
}

class Button implements IComponent {
  constructor(public props: IButtonProps) {}
  
  render(): React.ReactNode {
    return <button {...this.props}>{this.props.children}</button>;
  }
}

class IconButton implements IComponent {
  constructor(public props: IIconButtonProps) {}
  
  render(): React.ReactNode {
    return <button {...this.props}>
      <Icon name={this.props.icon} />
      {this.props.children}
    </button>;
  }
}

// Can substitute IconButton for Button without breaking functionality
const renderComponent = (component: IComponent) => component.render();
```

### **Interface Segregation Principle (ISP)**
- **Definition**: Clients should not be forced to depend on interfaces they do not use
- **Benefits**: Reduced coupling, better modularity, focused interfaces
- **Implementation**: Small, specific interfaces for different use cases
- **Examples**: Component props interfaces, service contracts

```typescript
// ✅ Good: Interface segregation
interface IBaseComponentProps {
  className?: string;
  children?: React.ReactNode;
  testId?: string;
}

interface IInteractiveProps {
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

interface IButtonProps extends IBaseComponentProps, IInteractiveProps {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

// Components only depend on what they need
class TextComponent implements IBaseComponentProps {
  constructor(public props: IBaseComponentProps) {}
}

class ButtonComponent implements IButtonProps {
  constructor(public props: IButtonProps) {}
}
```

### **Dependency Inversion Principle (DIP)**
- **Definition**: High-level modules should not depend on low-level modules; both should depend on abstractions
- **Benefits**: Loose coupling, better testability, flexibility
- **Implementation**: Dependency injection, interface-based design
- **Examples**: Service containers, factory patterns

```typescript
// ✅ Good: Dependency inversion
interface IDataRepository {
  findById(id: string): Promise<any>;
  save(data: any): Promise<void>;
}

interface ICacheService {
  get(key: string): Promise<any>;
  set(key: string, value: any): Promise<void>;
}

class UserService {
  constructor(
    private repository: IDataRepository,
    private cache: ICacheService
  ) {}
  
  async getUser(id: string): Promise<User> {
    // Try cache first
    const cached = await this.cache.get(`user:${id}`);
    if (cached) return cached;
    
    // Fetch from repository
    const user = await this.repository.findById(id);
    await this.cache.set(`user:${id}`, user);
    return user;
  }
}
```

---

## 🎨 **Design Patterns**

### **Factory Pattern**
```typescript
// ✅ Good: Service factory with dependency injection
interface IServiceFactory {
  create<T>(config?: ServiceConfig): Service<T>;
}

class ServiceFactory implements IServiceFactory {
  create<T>(config?: ServiceConfig): Service<T> {
    const defaultConfig = { timeout: 5000 };
    const finalConfig = { ...defaultConfig, ...config };
    
    return new ConcreteService(finalConfig);
  }
}
```

### **Strategy Pattern**
```typescript
// ✅ Good: Strategy pattern for algorithms
interface ISortStrategy {
  sort(data: any[]): any[];
}

class BubbleSort implements ISortStrategy {
  sort(data: any[]): any[] {
    return data.sort((a, b) => a.value - b.value);
  }
}

class SortManager {
  private strategy: ISortStrategy = new BubbleSort();
  
  sort(data: any[]): any[] {
    return this.strategy.sort(data);
  }
}
```

### **Observer Pattern**
```typescript
// ✅ Good: Observer pattern for event handling
interface IObserver {
  update(data: any): void;
}

interface IObservable {
  subscribe(observer: IObserver): void;
  unsubscribe(observer: IObserver): void;
}

class DataStore implements IObservable {
  private observers: Set<IObserver> = new Set();
  
  subscribe(observer: IObserver): void {
    this.observers.add(observer);
    return () => {
      this.observers.delete(observer);
    };
  }
  
  update(data: any): void {
    this.observers.forEach(observer => observer.update(data));
  }
}
```

---

## 🏗️ **Architectural Quality Standards**

### **Loose Coupling**
- Components can be modified independently without affecting others
- Minimal dependencies between components through interface-based design
- Clear separation between UI and business logic
- Dependency injection enables easy component swapping

```typescript
// ✅ Good: Loose coupling through interfaces
interface IPostService {
  getPosts(): Promise<Post[]>;
  createPost(post: PostRequest): Promise<Post>;
}

class PostComponent {
  constructor(private postService: IPostService) {}
  
  async loadPosts() {
    return this.postService.getPosts();
  }
}

// Can easily swap implementations
class MockPostService implements IPostService {
  async getPosts(): Promise<Post[]> {
    return mockPosts;
  }
}
```

### **High Cohesion**
- Related functionality is grouped together in components
- Single, well-defined responsibility for each component
- Consistent internal structure and organization
- Clear boundaries between different concerns

```typescript
// ✅ Good: High cohesion - focused responsibility
class UserAuthenticationService {
  // Only handles authentication concerns
  async login(credentials: Credentials): Promise<AuthResult>
  async logout(): Promise<void>
  async refreshToken(): Promise<string>
  async verifyToken(token: string): Promise<boolean>
}

class UserProfileService {
  // Only handles user profile concerns
  async getProfile(userId: string): Promise<UserProfile>
  async updateProfile(userId: string, profile: UserProfile): Promise<void>
  async uploadAvatar(userId: string, avatar: File): Promise<string>
}
```

### **Interface-Based Design**
- Components depend on abstractions rather than concrete implementations
- Clean separation between component contracts and implementations
- Better testability through interface mocking
- Improved maintainability with well-defined contracts

```typescript
// ✅ Good: Interface-based design
interface IComponentFactory {
  createButton(props: IButtonProps): IButton;
  createInput(props: IInputProps): IInput;
  createModal(props: IModalProps): IModal;
}

class ComponentFactory implements IComponentFactory {
  createButton(props: IButtonProps): IButton {
    return new ButtonComponent(props);
  }
  
  createInput(props: IInputProps): IInput {
    return new InputComponent(props);
  }
  
  createModal(props: IModalProps): IModal {
    return new ModalComponent(props);
  }
}
```

---

## 🚀 **Implementation Patterns**

### **Class Design**
```typescript
// ✅ Good: Composition over inheritance
interface IShape {
  area(): number;
  perimeter(): number;
}

class Rectangle implements IShape {
  constructor(private width: number, private height: number) {}
  
  area(): number {
    return this.width * this.height;
  }
  
  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}

// ❌ Avoid: Deep inheritance hierarchies
class Animal {
  // Deep inheritance chain
}
class Dog extends Animal {}
class Cat extends Dog {}
class Bird extends Cat {} // Too deep
```

### **Encapsulation**
```typescript
// ✅ Good: Private fields with getters/setters
class BankAccount {
  private balance: number = 0;
  
  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }
  
  getBalance(): number {
    return this.balance;
  }
}
```

---

## 📚 **Code Examples**

### **Repository Pattern**
```typescript
// ✅ Good: Repository with dependency injection
interface IRepository<T> {
  findById(id: string): Promise<T | null>;
  save(entity: T): Promise<void>;
  delete(id: string): Promise<void>;
}

class UserRepository implements IRepository<User> {
  constructor(private database: Database) {}
  
  async findById(id: string): Promise<User | null> {
    return this.database.findById(id);
  }
  
  async save(user: User): Promise<void> {
    return this.database.save(user);
  }
  
  async delete(id: string): Promise<void> {
    return this.database.delete(id);
  }
}
```

---

## 📊 **Quality Metrics**

### **Design Quality**
- **Cohesion**: High (classes focused on single responsibility)
- **Coupling**: Low (dependency injection, interfaces)
- **Flexibility**: High (strategy pattern, interfaces)
- **Testability**: High (mockable dependencies)

### **Maintainability**
- **Extensibility**: High (strategy pattern, open/closed principle)
- **Readability**: Clear class structure and documentation

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: OOP Principles & Design Patterns*
