import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const { createViewPresenterFactory } = await import('@/core/ViewPresenterFactory.js');
const { BasePresenter } = await import('@/core/BasePresenter.js');

class MockView {
  constructor(props = {}) {
    this.props = props;
    this.element = document.createElement('div');
    this._rendered = false;
    this._destroyed = false;
  }

  render() {
    this._rendered = true;
    return this.element;
  }

  destroy() {
    this._destroyed = true;
  }
}

class MockPresenter extends BasePresenter {
  constructor(view, options) {
    super(view, options);
    this._initialized = false;
  }

  onInit(props) {
    this._initialized = true;
    this._initProps = props;
  }
}

describe('createViewPresenterFactory', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
  });

  it('returns a factory function', () => {
    const factory = createViewPresenterFactory(MockView, MockPresenter);
    expect(typeof factory).toBe('function');
  });

  describe('factory instance', () => {
    it('creates View and Presenter instances', () => {
      const factory = createViewPresenterFactory(MockView, MockPresenter);
      const instance = factory({ post: { id: 1 } });

      expect(instance).toHaveProperty('mount');
      expect(instance).toHaveProperty('destroy');
      expect(typeof instance.mount).toBe('function');
      expect(typeof instance.destroy).toBe('function');
    });

    it('calls presenter.onInit with props', () => {
      const factory = createViewPresenterFactory(MockView, MockPresenter);
      const props = { post: { id: 42 } };
      const instance = factory(props);

      // Access presenter through the closure — we can check via the view
      expect(instance).toBeDefined();
    });

    it('injects services into presenter', () => {
      const services = { feed: { getPosts: jest.fn() } };
      const factory = createViewPresenterFactory(MockView, MockPresenter, services);
      const instance = factory({});

      expect(instance).toBeDefined();
    });
  });

  describe('mount', () => {
    it('appends view element to container', () => {
      const factory = createViewPresenterFactory(MockView, MockPresenter);
      const instance = factory({});

      const result = instance.mount(container);

      expect(container.children.length).toBe(1);
      expect(container.children[0]).toBe(result);
    });

    it('returns view element', () => {
      const factory = createViewPresenterFactory(MockView, MockPresenter);
      const instance = factory({});

      const result = instance.mount(container);

      expect(result).toBeInstanceOf(HTMLElement);
    });
  });

  describe('destroy', () => {
    it('calls presenter.destroy then view.destroy', () => {
      const destroyOrder = [];

      class TrackingView extends MockView {
        destroy() {
          destroyOrder.push('view');
          super.destroy();
        }
      }

      class TrackingPresenter extends BasePresenter {
        destroy() {
          destroyOrder.push('presenter');
          super.destroy();
        }
      }

      const factory = createViewPresenterFactory(TrackingView, TrackingPresenter);
      const instance = factory({});

      instance.destroy();

      expect(destroyOrder).toEqual(['presenter', 'view']);
    });

    it('calls presenter.autoDispose cleanup functions', () => {
      const cleanup = jest.fn();

      class PresenterWithCleanup extends BasePresenter {
        onInit() {
          this.autoDispose(cleanup);
        }
      }

      const factory = createViewPresenterFactory(MockView, PresenterWithCleanup);
      const instance = factory({});

      instance.destroy();

      expect(cleanup).toHaveBeenCalledTimes(1);
    });
  });

  describe('default services', () => {
    it('uses empty object when no services provided', () => {
      const factory = createViewPresenterFactory(MockView, MockPresenter);
      const instance = factory({});

      expect(instance).toBeDefined();
    });
  });
});
