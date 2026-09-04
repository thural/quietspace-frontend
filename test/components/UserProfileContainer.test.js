import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/data/useUserData', () => ({
  getFollowers: jest.fn(),
  getFollowings: jest.fn(),
}));

jest.unstable_mockModule('@/services/data/usePostData', () => ({
  getPostsByUserId: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  EVENT: { ROUTE_NAVIGATE: 'app:route:navigate' },
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/DefaultContainer', () => ({
  DefaultContainerView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/profile/connections/UserConnections', () => ({
  UserConnectionsView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/profile/follow-section/FollowSection', () => ({
  FollowSectionView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/profile/profile-controls/ProfileControls', () => ({
  ProfileControlsView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/profile/tabs/UserProfileTabs', () => ({
  UserProfileTabsView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/profile/user-details/UserDetailsSection', () => ({
  UserDetailsSectionView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/buttons/OutlineButton', () => ({
  OutlineButtonView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { getFollowers, getFollowings } = await import('@/services/data/useUserData');
const { getPostsByUserId } = await import('@/services/data/usePostData');
const { getSignedUser } = await import('@/api/queries/useUserQueryCache');
const { emit } = await import('@/core/EventBus');
const { UserProfileContainerPresenter } = await import('@/components/profile/user-profile-container/UserProfileContainerPresenter.js');

describe('UserProfileContainerPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setProfileData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    getSignedUser.mockClear();
    getFollowers.mockClear();
    getFollowings.mockClear();
    getPostsByUserId.mockClear();
    emit.mockClear();
  });

  it('fetches signed user profile data', async () => {
    getSignedUser.mockReturnValue({ id: 'u1', name: 'Me' });
    getPostsByUserId.mockResolvedValue({ pages: [{ content: [], page: { totalElements: 5 } }] });
    getFollowers.mockResolvedValue({ pages: [{ content: [], page: { totalElements: 10 } }] });
    getFollowings.mockResolvedValue({ pages: [{ content: [], page: { totalElements: 15 } }] });

    const presenter = new UserProfileContainerPresenter(mockView);
    presenter.injectServices({ getSignedUser, getFollowers, getFollowings, getPostsByUserId });
    presenter.onInit();

    await new Promise(r => setTimeout(r, 10));

    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setProfileData).toHaveBeenCalled();
    const callArg = mockView.setProfileData.mock.calls[0][0];
    expect(callArg.signedUser.id).toBe('u1');
    presenter.destroy();
  });

  it('sets error when user not authenticated', async () => {
    getSignedUser.mockReturnValue(null);

    const presenter = new UserProfileContainerPresenter(mockView);
    presenter.injectServices({ getSignedUser, getFollowers, getFollowings, getPostsByUserId });
    presenter.onInit();

    await new Promise(r => setTimeout(r, 10));

    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });

  it('onSignout emits ROUTE_NAVIGATE', () => {
    const presenter = new UserProfileContainerPresenter(mockView);
    presenter.onSignout();
    expect(emit).toHaveBeenCalledWith('app:route:navigate', '/signout');
    presenter.destroy();
  });
});
