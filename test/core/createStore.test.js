import { jest } from '@jest/globals';
import { createStore } from '@/core/createStore';

describe('createStore', () => {
  it('should return initial state', () => {
    const store = createStore({ count: 0, name: 'test' });
    expect(store.getState()).toEqual({ count: 0, name: 'test' });
  });

  it('should update state with partial object (shallow merge)', () => {
    const store = createStore({ count: 0, name: 'test' });
    store.setState({ count: 1 });
    expect(store.getState()).toEqual({ count: 1, name: 'test' });
  });

  it('should update state with updater function', () => {
    const store = createStore({ count: 0 });
    store.setState((prev) => ({ count: prev.count + 1 }));
    expect(store.getState().count).toBe(1);
  });

  it('should notify subscribers on state change', () => {
    const store = createStore({ count: 0 });
    const listener = jest.fn();
    store.subscribe(listener);
    store.setState({ count: 1 });
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith({ count: 1 });
  });

  it('should notify multiple subscribers', () => {
    const store = createStore({ count: 0 });
    const listener1 = jest.fn();
    const listener2 = jest.fn();
    store.subscribe(listener1);
    store.subscribe(listener2);
    store.setState({ count: 1 });
    expect(listener1).toHaveBeenCalledTimes(1);
    expect(listener2).toHaveBeenCalledTimes(1);
  });

  it('should unsubscribe correctly', () => {
    const store = createStore({ count: 0 });
    const listener = jest.fn();
    const unsubscribe = store.subscribe(listener);
    store.setState({ count: 1 });
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    store.setState({ count: 2 });
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('should destroy all listeners', () => {
    const store = createStore({ count: 0 });
    const listener = jest.fn();
    store.subscribe(listener);
    store.destroy();
    store.setState({ count: 1 });
    expect(listener).not.toHaveBeenCalled();
  });

  it('should support deep merge when enabled', () => {
    const store = createStore(
      { user: { name: 'Alice', age: 25 } },
      { deep: true }
    );
    store.setState({ user: { age: 26 } });
    expect(store.getState()).toEqual({ user: { name: 'Alice', age: 26 } });
  });

  it('should shallow merge by default (not deep)', () => {
    const store = createStore({ user: { name: 'Alice', age: 25 } });
    store.setState({ user: { age: 26 } });
    expect(store.getState()).toEqual({ user: { age: 26 } });
  });

  it('should not expose internal state by reference', () => {
    const store = createStore({ count: 0 });
    const state1 = store.getState();
    store.setState({ count: 1 });
    const state2 = store.getState();
    expect(state1).not.toBe(state2);
  });
});
