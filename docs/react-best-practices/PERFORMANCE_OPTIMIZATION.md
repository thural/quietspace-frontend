# Performance Optimization

## 🎯 **Overview**

Comprehensive guidelines for optimizing React component performance, ensuring fast rendering, efficient memory usage, and smooth user experience.

---

## 📋 **Table of Contents**

1. [Rendering Optimization](#rendering-optimization)
2. [Memory Management](#memory-management)
3. [Bundle Optimization](#bundle-optimization)
4. [Profiling Tools](#profiling-tools)
5. [Performance Metrics](#performance-metrics)
6. [Common Pitfalls](#common-pitfalls)
7. [Examples](#examples)

---

## ⚡ **Rendering Optimization**

### **PureComponent**
```typescript
// ✅ Good: Use PureComponent for expensive components
class ExpensiveComponent extends PureComponent<IExpensiveProps> {
  shouldComponentUpdate(nextProps: IExpensiveProps): boolean {
    // Only re-render if props actually changed
    return nextProps.data !== this.props.data;
  }

  render() {
    return <div>{this.props.data}</div>;
  }
}
```

### **React.memo for Legacy Components**
```typescript
// ✅ Good: Use PureComponent for class-based components (recommended)
class ExpensiveComponent extends React.PureComponent<IExpensiveProps> {
  public render(): React.ReactNode {
    return <div>{this.props.data}</div>;
  }
}

// ⚠️ Legacy: React.memo for remaining functional components (historical reference)
const LegacyExpensiveComponent = React.memo<IExpensiveProps>(({ data }) => {
  return <div>{data}</div>;
});
```

### **shouldComponentUpdate**
```typescript
// ✅ Good: Custom update logic
class OptimizedComponent extends React.Component<IOptimizedProps> {
  shouldComponentUpdate(nextProps: IOptimizedProps): boolean {
    // Only re-render if relevant props changed
    return nextProps.data !== this.props.data || 
           nextProps.config !== this.props.config;
  }

  render() {
    return <div>{this.props.data}</div>;
  }
}
```

---

## 🧠 **Memory Management**

### **State Optimization**
```typescript
// ✅ Good: Minimal state and derived values
class OptimizedComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      // Avoid storing derived values in state
      items: [],
      filteredItems: []
    };
  }

  get filteredItems() {
    return this.state.items.filter(item => 
      item.isActive && item.category === this.props.filter
    );
  }

  render() {
    return (
      <div>
        {this.state.filteredItems.map(item => (
          <Item key={item.id} data={item} />
        ))}
      </div>
    );
  }
}
```

### **Cleanup in useEffect**
```typescript
// ✅ Good: Cleanup subscriptions and timers
class ComponentWithSubscriptions extends React.Component {
  componentDidMount() {
    this.subscription = dataService.subscribe(this.handleDataUpdate);
  }

  componentWillUnmount() {
    this.subscription?.unsubscribe();
  }

  handleDataUpdate = (data: any) => {
    this.setState({ data });
  };

  render() {
    return <div>{this.state.data}</div>;
  }
}
```

---

## 📦 **Bundle Optimization**

### **Code Splitting**
```typescript
// ✅ Good: Lazy loading for large components
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

const App = () => (
  <Suspense fallback={<LoadingSpinner />}>
    <HeavyComponent />
  </Suspense>
);
```

### **Tree Shaking**
```typescript
// ✅ Good: Named exports for tree shaking
// utils.ts
export { formatDate, calculateTotal, validateEmail };

// ✅ Good: Side-effect free utilities
export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

// ❌ Avoid: Side effects in exported functions
export const processData = () => {
  globalState = {}; // Side effect
};
```

---

## 🔧 **Profiling Tools**

### **React DevTools Profiler**
```typescript
// ✅ Good: Performance profiling setup
import { Profiler } from 'react';

const onRenderCallback = (id: string, phase: string, actualDuration: number) => {
  console.log(`${id} ${phase} took ${actualDuration}ms`);
};

const ProfiledComponent = (props: Props) => (
  <Profiler id="ProfiledComponent" onRender={onRenderCallback}>
    <ProfileComponent {...props} />
  </Profiler>
);
```

### **Chrome DevTools**
```typescript
// ✅ Good: Performance monitoring
// Open Chrome DevTools
// Go to Performance tab
// Record performance while interacting with components
// Analyze flame graphs and component render times
```

---

## 📊 **Performance Metrics**

### **Key Metrics**
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Time to Interactive (TTI)**: < 100ms
- **Bundle Size**: < 500KB (gzipped)
- **Memory Usage**: < 50MB peak
- **Render Time**: < 16ms per component

### **Measurement Tools**
```typescript
// ✅ Good: Performance measurement
const measurePerformance = (name: string, fn: () => void) => {
  const start = performance.now();
  fn();
  const end = performance.now();
  console.log(`${name} took ${end - start}ms`);
};

// Usage
measurePerformance('Component Render', () => {
  // Component rendering logic
});
```

---
### **Unnecessary Re-renders**
```typescript
// ❌ Avoid: Creating new objects in render without optimization
class BadComponent extends React.Component<IBadComponentProps> {
  public render(): React.ReactNode {
    return (
      <div>
        {this.props.data.map(item => (
          <Item key={item.id} data={item} />
        ))}
      </div>
    );
  }
}

// ✅ Good: Use PureComponent for automatic optimization
class GoodComponent extends React.PureComponent<IGoodComponentProps> {
  public render(): React.ReactNode {
    return (
      <div>
        {this.props.data.map(item => (
          <Item key={item.id} data={item} />
        ))}
      </div>
    );
  }
}
```

### **Inline Functions**
```typescript
// ❌ Avoid: Creating new functions in render
class BadComponent extends React.Component<IBadComponentProps> {
  public render(): React.ReactNode {
    return (
      <div>
        {this.props.items.map(item => (
          <div key={item.id}>
            {(() => {
              console.log('Rendering item:', item);
              return <Item data={item} />;
            })()}
          </div>
        ))}
      </div>
    );
  }
}

// ✅ Good: Use bound methods or extract functions
class GoodComponent extends React.Component<IGoodComponentProps> {
  constructor(props: IGoodComponentProps) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
  }

  private renderItem = (item: ItemType): React.ReactNode => {
    console.log('Rendering item:', item);
    return <Item key={item.id} data={item} />;
  };

  public render(): React.ReactNode {
    return (
      <div>
        {this.props.items.map(this.renderItem)}
      </div>
    );
  }
}
```

---

## 📋 **Examples**

### **Complete Optimized Component**
```typescript
interface IOptimizedListProps {
  items: Item[];
  onItemClick?: (item: Item) => void;
}

interface IOptimizedListState {
  selectedItem: Item | null;
  expandedItems: Set<string>;
}

class OptimizedList extends React.PureComponent<IOptimizedListProps, IOptimizedListState> {
  constructor(props: IOptimizedListProps) {
    super(props);
    this.state = {
      selectedItem: null,
      expandedItems: new Set()
    };
    this.handleItemClick = this.handleItemClick.bind(this);
    this.toggleExpanded = this.toggleExpanded.bind(this);
  }

  private handleItemClick = (item: Item): void => {
    this.setState(prevState => ({
      selectedItem: item
    }));
    if (this.props.onItemClick) {
      this.props.onItemClick(item);
    }
  };

  private toggleExpanded = (itemId: string): void => {
    this.setState(prevState => {
      const newExpandedItems = new Set(prevState.expandedItems);
      if (newExpandedItems.has(itemId)) {
        newExpandedItems.delete(itemId);
      } else {
        newExpandedItems.add(itemId);
      }
      return { expandedItems: newExpandedItems };
    });
  };

  public render(): React.ReactNode {
    const { items } = this.props;
    const { selectedItem, expandedItems } = this.state;
    
    return (
      <div className="optimized-list">
        {items.map(item => (
          <OptimizedItem
            key={item.id}
            data={item}
            isExpanded={expandedItems.has(item.id)}
            isSelected={selectedItem?.id === item.id}
            onClick={this.handleItemClick}
            onToggleExpand={this.toggleExpanded}
          />
        ))}
      </div>
    );
  }
}
```

---

## 📈 **OVERALL PERFORMANCE STRATEGY**

### **Development Phase**
1. **Profile Components**: Identify performance bottlenecks
2. **Optimize Rendering**: Implement PureComponent and memoization
3. **Lazy Loading**: Apply code splitting for heavy components
4. **Memory Management**: Optimize state and cleanup patterns
5. **Bundle Analysis**: Regular bundle size monitoring

### **Production Phase**
1. **Performance Monitoring**: Implement real-user performance tracking
2. **Bundle Optimization**: Tree shaking and compression
3. **CDN Optimization**: Asset delivery optimization
4. **A/B Testing**: Performance comparison testing

---

*Last Updated: February 23, 2026*  
*Version: 1.0*  
*Scope: Performance Optimization*
