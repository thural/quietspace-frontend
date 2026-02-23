# @quiet-space/core-state-management

Enterprise state management utilities for QuietSpace applications.

## Overview

The Core State Management package provides lightweight, enterprise-grade state management utilities following the Black Box pattern. It offers state utilities, store patterns, and seamless integration with existing state management solutions.

## Features

- **State Utilities**: Helper functions for state management
- **Store Patterns**: Lightweight store implementations
- **React Integration**: Hooks for React components
- **Type Safety**: Full TypeScript support
- **Black Box Pattern**: Clean public APIs with hidden implementation

## Installation

```bash
yarn add @quiet-space/core-state-management
```

## Usage

```typescript
import { StateManager, useStore } from '@quiet-space/core-state-management';

// Create store
const store = StateManager.createStore({
  count: 0,
  user: null
});

// Use in React component
function Counter() {
  const [state, setState] = useStore(store);
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => setState({ count: state.count + 1 })}>
        Increment
      </button>
    </div>
  );
}
```

## API

### StateManager

State management utilities:

- `createStore(initialState)` - Create new store
- `createSlice(config)` - Create state slice
- `combineStores(stores)` - Combine multiple stores

### React Hooks

- `useStore(store)` - Subscribe to store changes
- `useSelector(store, selector)` - Select store slice
- `useDispatch(store)` - Get dispatch function

### State Utilities

- `createReducer(initialState, reducers)` - Create reducer
- `createAction(type)` - Create action creator
- `combineReducers(reducers)` - Combine reducers

## Advanced Features

### Performance
- Optimized re-renders
- Shallow comparison
- Memoized selectors
- Batch updates

### Developer Experience
- TypeScript support
- DevTools integration
- Hot module replacement
- Time travel debugging

### Patterns
- Redux-like patterns
- Zustand-inspired API
- Context integration
- Local component state

## Black Box Pattern

This package follows the Black Box pattern, exposing only:

- **Interfaces**: IStore, IStateManager, IStateSelector
- **Factory Functions**: StateManager for creating instances
- **Utilities**: State helpers and React hooks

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
