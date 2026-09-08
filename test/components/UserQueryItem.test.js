import { describe, it, expect, jest, beforeEach } from '@jest/globals';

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

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUser: jest.fn(() => ({ id: 'u1' })),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  on: jest.fn(),
  EVENT: { ROUTE_NAVIGATE: 'app:route:navigate' },
  createScopedEmitter: () => ({ on: jest.fn(), destroy: jest.fn() }),
}));

jest.unstable_mockModule('@/modules/router/index.js', () => ({
  navigatePath: jest.fn(),
  RouterService: { navigatePath: jest.fn() },
}));

const { getSignedUser } = await import('@/api/queries/useUserQueryCache.js');
const { UserQueryItemPresenter } = await import('@/components/shared/user-query-item/UserQueryItemPresenter.js');

describe('UserQueryItemPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    getSignedUser.mockClear();
  });

  it('fetches signed user and sets data on view', () => {
    const mockData = { id: 'u2', username: 'test' };
    const presenter = new UserQueryItemPresenter(mockView);
    presenter.injectServices({ getSignedUser });
    presenter.onInit({ data: mockData, handleItemClick: jest.fn() });

    expect(getSignedUser).toHaveBeenCalled();
    expect(mockView.setData).toHaveBeenCalledWith(mockData, { id: 'u1' });
    presenter.destroy();
  });
});
