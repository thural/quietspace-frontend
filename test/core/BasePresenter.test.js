import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const { BasePresenter } = await import('@/core/BasePresenter.js');

describe('BasePresenter', () => {
  let presenter;
  let mockView;

  beforeEach(() => {
    mockView = { element: document.createElement('div') };
    presenter = new BasePresenter(mockView);
  });

  describe('constructor', () => {
    it('stores view reference', () => {
      expect(presenter.view).toBe(mockView);
    });

    it('initializes empty services object', () => {
      expect(presenter.services).toEqual({});
    });

    it('initializes empty state object', () => {
      expect(presenter.state).toEqual({});
    });

    it('initializes empty disposers array', () => {
      expect(presenter.disposers).toEqual([]);
    });
  });

  describe('injectServices', () => {
    it('merges services into services object', () => {
      const services = { feed: { getPosts: jest.fn() }, chat: { sendMessage: jest.fn() } };
      presenter.injectServices(services);

      expect(presenter.services.feed).toBe(services.feed);
      expect(presenter.services.chat).toBe(services.chat);
    });

    it('overwrites existing services with same name', () => {
      const v1 = { version: 1 };
      const v2 = { version: 2 };

      presenter.injectServices({ feed: v1 });
      expect(presenter.services.feed).toBe(v1);

      presenter.injectServices({ feed: v2 });
      expect(presenter.services.feed).toBe(v2);
    });

    it('preserves previously injected services', () => {
      presenter.injectServices({ feed: { a: 1 } });
      presenter.injectServices({ chat: { b: 2 } });

      expect(presenter.services.feed).toEqual({ a: 1 });
      expect(presenter.services.chat).toEqual({ b: 2 });
    });
  });

  describe('setState', () => {
    it('merges partial state into state', () => {
      presenter.setState({ count: 1 });
      expect(presenter.state.count).toBe(1);

      presenter.setState({ name: 'test' });
      expect(presenter.state).toEqual({ count: 1, name: 'test' });
    });

    it('calls onStateChange with previous and next state', () => {
      const spy = jest.spyOn(presenter, 'onStateChange');

      presenter.setState({ count: 1 });

      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy).toHaveBeenCalledWith({}, { count: 1 });
    });

    it('provides correct prevState and nextState in onStateChange', () => {
      const calls = [];
      presenter.onStateChange = (prev, next) => calls.push({ prev: { ...prev }, next: { ...next } });

      presenter.setState({ count: 1 });
      presenter.setState({ count: 2, name: 'test' });

      expect(calls[0]).toEqual({ prev: {}, next: { count: 1 } });
      expect(calls[1]).toEqual({ prev: { count: 1 }, next: { count: 2, name: 'test' } });
    });

    it('onStateChange is a no-op by default', () => {
      expect(() => presenter.setState({ x: 1 })).not.toThrow();
    });
  });

  describe('autoDispose', () => {
    it('adds cleanup callback to disposers', () => {
      const fn = jest.fn();
      presenter.autoDispose(fn);

      expect(presenter.disposers).toContain(fn);
    });

    it('adds multiple cleanup callbacks', () => {
      const fn1 = jest.fn();
      const fn2 = jest.fn();
      presenter.autoDispose(fn1);
      presenter.autoDispose(fn2);

      expect(presenter.disposers).toHaveLength(2);
      expect(presenter.disposers).toContain(fn1);
      expect(presenter.disposers).toContain(fn2);
    });
  });

  describe('destroy', () => {
    it('calls all registered disposers', () => {
      const fn1 = jest.fn();
      const fn2 = jest.fn();
      presenter.autoDispose(fn1);
      presenter.autoDispose(fn2);

      presenter.destroy();

      expect(fn1).toHaveBeenCalledTimes(1);
      expect(fn2).toHaveBeenCalledTimes(1);
    });

    it('clears disposers array after destroy', () => {
      presenter.autoDispose(jest.fn());
      presenter.destroy();

      expect(presenter.disposers).toEqual([]);
    });

    it('does not throw when no disposers registered', () => {
      expect(() => presenter.destroy()).not.toThrow();
    });

    it('calls disposers in order they were registered', () => {
      const order = [];
      presenter.autoDispose(() => order.push(1));
      presenter.autoDispose(() => order.push(2));
      presenter.autoDispose(() => order.push(3));

      presenter.destroy();

      expect(order).toEqual([1, 2, 3]);
    });
  });

  describe('subclassing', () => {
    it('allows subclass to override onStateChange', () => {
      class CustomPresenter extends BasePresenter {
        onStateChange(prev, next) {
          this._lastPrev = prev;
          this._lastNext = next;
        }
      }

      const custom = new CustomPresenter(mockView);
      custom.setState({ x: 1 });

      expect(custom._lastPrev).toEqual({});
      expect(custom._lastNext).toEqual({ x: 1 });
    });

    it('allows subclass to add custom methods', () => {
      class CustomPresenter extends BasePresenter {
        fetchData() {
          this.setState({ loading: true });
        }
      }

      const custom = new CustomPresenter(mockView);
      custom.fetchData();

      expect(custom.state.loading).toBe(true);
    });
  });
});
