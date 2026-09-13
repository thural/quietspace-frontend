import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';

jest.unstable_mockModule('@/core/BasePresenter', () => ({
  BasePresenter: class BasePresenter {
    constructor(view, _options = {}) {
      this.view = view;
      this.services = {};
      this.state = {};
      this.disposers = [];
    }
    injectServices(services) { this.services = { ...this.services, ...services }; }
    setState(partialState) {
      const prevState = { ...this.state };
      Object.assign(this.state, partialState);
      this.onStateChange(prevState, this.state);
    }
    onStateChange(_prevState, _nextState) {}
    autoDispose(cleanupFn) { this.disposers.push(cleanupFn); }
    destroy() { this.disposers.forEach(fn => fn()); this.disposers = []; }
  },
}));

const { NotificationBadgePresenter } = await import('@/modules/ui/components/notification-badge/NotificationBadgePresenter.js');

describe('NotificationBadgePresenter', () => {
  let presenter;
  let mockView;

  beforeEach(() => {
    mockView = {
      setCount: jest.fn(),
      render: jest.fn(() => {
        const el = document.createElement('span');
        el.style.display = 'none';
        el.textContent = '0';
        return el;
      }),
      destroy: jest.fn(),
    };
    presenter = new NotificationBadgePresenter(mockView);
    presenter.onInit();
  });

  afterEach(() => {
    presenter.destroy();
  });

  it('starts with count 0', () => {
    expect(mockView.setCount).toHaveBeenCalledWith(0);
  });
});
