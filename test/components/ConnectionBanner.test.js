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

const { ConnectionBannerPresenter } = await import('@/modules/ui/components/connection-banner/ConnectionBannerPresenter.js');

describe('ConnectionBannerPresenter', () => {
  let presenter;
  let mockView;

  beforeEach(() => {
    mockView = {
      setStatus: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    presenter = new ConnectionBannerPresenter(mockView);
    presenter.onInit();
  });

  afterEach(() => {
    presenter.destroy();
  });

  it('starts with connected status', () => {
    expect(mockView.setStatus).toHaveBeenCalledWith('connected', null);
  });
});
