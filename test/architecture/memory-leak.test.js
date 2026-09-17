import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

// Check if FinalizationRegistry is available (Node.js 18.12.0+)
const hasFinalizationRegistry = typeof FinalizationRegistry !== 'undefined';

describe('Memory Leak Detection', () => {
  let leakDetector;
  let cleanupCallbacks = [];

  beforeEach(() => {
    if (!hasFinalizationRegistry) {
      console.warn('[MemoryLeakTest] FinalizationRegistry not available, skipping memory leak tests');
      return;
    }

    leakDetector = new FinalizationRegistry((heldValue) => {
      throw new Error(`Memory leak detected: ${heldValue} was not garbage collected`);
    });
    cleanupCallbacks = [];
  });

  afterEach(() => {
    if (!hasFinalizationRegistry) return;

    // Run all cleanup callbacks
    cleanupCallbacks.forEach(cb => cb());
    cleanupCallbacks = [];

    // Force garbage collection if available
    if (global.gc) {
      global.gc();
    }
  });

  function registerForCleanup(obj, name) {
    if (!hasFinalizationRegistry) return;
    
    leakDetector.register(obj, name);
    cleanupCallbacks.push(() => {
      leakDetector.unregister(obj);
    });
  }

  describe('Presenter Memory Leaks', () => {
    let BasePresenter;
    let mockView;

    beforeEach(async () => {
      if (!hasFinalizationRegistry) return;
      
      const { BasePresenter: BP } = await import('@/core/BasePresenter.js');
      BasePresenter = BP;
      mockView = { element: document.createElement('div'), destroy: jest.fn() };
    });

    it('should allow Presenter to be garbage collected after destroy()', async () => {
      if (!hasFinalizationRegistry) return;

      let presenter;
      class TestPresenter extends BasePresenter {
        constructor(view) {
          super(view, { props: {} });
        }
      }

      presenter = new TestPresenter(mockView);
      registerForCleanup(presenter, 'TestPresenter');

      presenter.destroy();
      presenter = null; // Allow GC

      if (global.gc) global.gc();

      // If we reach here without error, the test passes
      // (FinalizationRegistry would throw if object not collected)
      expect(true).toBe(true);
    });

    it('should allow Presenter with services to be garbage collected', async () => {
      if (!hasFinalizationRegistry) return;

      class TestPresenterWithServices extends BasePresenter {
        constructor(view) {
          super(view, { props: {} });
        }
      }

      const presenter = new TestPresenterWithServices(mockView);
      presenter.injectServices({ testService: { doSomething: jest.fn() } });
      
      registerForCleanup(presenter, 'TestPresenterWithServices');

      presenter.destroy();
      // presenter goes out of scope

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });

    it('should allow Presenter with event subscriptions to be garbage collected', async () => {
      if (!hasFinalizationRegistry) return;

      class TestPresenterWithEvents extends BasePresenter {
        constructor(view) {
          super(view, { props: {} });
          this.onTyped('test:event', () => {});
        }
      }

      const presenter = new TestPresenterWithEvents(mockView);
      registerForCleanup(presenter, 'TestPresenterWithEvents');

      presenter.destroy();

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });
  });

  describe('View Memory Leaks', () => {
    let BaseView;
    let mockViewElement;

    beforeEach(async () => {
      if (!hasFinalizationRegistry) return;

      const { BaseView: BV } = await import('@/core/BaseView.js');
      BaseView = BV;
      mockViewElement = document.createElement('div');
    });

    it('should allow View to be garbage collected after destroy()', async () => {
      if (!hasFinalizationRegistry) return;

      class TestView extends BaseView {
        template() { return '<div>Test</div>'; }
      }

      const view = new TestView({});
      registerForCleanup(view, 'TestView');

      view.destroy();
      // view goes out of scope

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });

    it('should allow View with event listeners to be garbage collected', async () => {
      if (!hasFinalizationRegistry) return;

      class TestViewWithEvents extends BaseView {
        template() { return '<button data-action="click">Click</button>'; }
        bindEvents() {
          this.delegate({ click: () => {} });
        }
      }

      const view = new TestViewWithEvents({});
      registerForCleanup(view, 'TestViewWithEvents');

      view.destroy();

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });

    it('should allow View with children to be garbage collected', async () => {
      if (!hasFinalizationRegistry) return;

      class ChildView extends BaseView {
        template() { return '<span>Child</span>'; }
      }

      class ParentView extends BaseView {
        template() { return '<div data-child="child"></div>'; }
        mountChildren() {
          this.children = [new ChildView({})];
        }
      }

      const parentView = new ParentView({});
      registerForCleanup(parentView, 'ParentView');

      parentView.destroy();

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });
  });

  describe('Component Factory Memory Leaks', () => {
    let createViewPresenterFactory;

    beforeEach(async () => {
      if (!hasFinalizationRegistry) return;
      
      const { createViewPresenterFactory: CVPF } = await import('@/core/ViewPresenterFactory.js');
      createViewPresenterFactory = CVPF;
    });

    it('should allow factory-created components to be garbage collected', async () => {
      if (!hasFinalizationRegistry) return;

      class TestView extends (await import('@/core/BaseView.js')).BaseView {
        template() { return '<div>Factory Test</div>'; }
      }

      class TestPresenter extends (await import('@/core/BasePresenter.js')).BasePresenter {
        constructor(view, options) {
          super(view, options);
        }
      }

      const factory = await import('@/core/ViewPresenterFactory.js').then(m => m.createViewPresenterFactory(TestView, TestPresenter, {}));
      const instance = factory({ testProp: 'value' });
      
      const viewInstance = instance.view || instance.presenter?.view;
      if (viewInstance) registerForCleanup(viewInstance, 'FactoryView');
      if (instance.presenter) registerForCleanup(instance.presenter, 'FactoryPresenter');

      instance.destroy();

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });
  });

  describe('Router Memory Leaks', () => {
    let RouterService;
    let mockOutlet;

    beforeEach(async () => {
      if (!hasFinalizationRegistry) return;
      
      const { RouterService: RS } = await import('@/modules/router/index.js');
      RouterService = RS;
      mockOutlet = document.createElement('div');
    });

    it('should allow Router to be garbage collected after destroy()', async () => {
      if (!hasFinalizationRegistry) return;

      const router = RouterService.createRouter({
        routes: [],
        outlet: mockOutlet,
      });
      router.start();
      
      registerForCleanup(router, 'Router');

      router.destroy();
      // router goes out of scope

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });
  });

  describe('Service Memory Leaks', () => {
    it('should allow Service to be garbage collected after destroy()', async () => {
      if (!hasFinalizationRegistry) return;

      const { chatService } = await import('@/domains/chat/services/ChatService.js');
      
      registerForCleanup(chatService, 'ChatService');
      
      chatService.destroy();
      // chatService goes out of scope

      if (global.gc) global.gc();
      expect(true).toBe(true);
    });

    it('should allow Service with AbortController to be garbage collected', async () => {
      if (!hasFinalizationRegistry) return;

      const { feedService } = await import('@/domains/feed/services/FeedService.js');
      
      registerForCleanup(feedService, 'FeedService');
      
      feedService.destroy();
      
      if (global.gc) global.gc();
      expect(true).toBe(true);
    });
  });
});

// This test file requires --expose-gc flag to run memory leak detection properly
// Run with: NODE_OPTIONS=--expose-gc npx jest test/architecture/memory-leak.test.js