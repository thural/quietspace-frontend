import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/data/useUserData', () => ({
  getUserById: jest.fn(),
  getFollowers: jest.fn(),
  getFollowings: jest.fn(),
}));

jest.unstable_mockModule('@/services/data/usePostData', () => ({
  getPostsByUserId: jest.fn(),
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(),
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

jest.unstable_mockModule('@/components/shared/follow-toggle/FollowToggle', () => ({
  FollowToggleView: class {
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

jest.unstable_mockModule('@/components/profile/tabs/ProfileTabs', () => ({
  ProfileTabsView: class {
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

const { getUserById, getFollowers, getFollowings } = await import('@/services/data/useUserData');
const { getPostsByUserId } = await import('@/services/data/usePostData');
const { getSignedUser } = await import('@/api/queries/useUserQueryCache');
const { ProfileContainerPresenter } = await import('@/components/profile/profile-container/ProfileContainerPresenter.js');

describe('ProfileContainerPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setProfileData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    getUserById.mockClear();
    getFollowers.mockClear();
    getFollowings.mockClear();
    getPostsByUserId.mockClear();
    getSignedUser.mockClear();
  });

  it('shows error when userId is undefined', () => {
    const presenter = new ProfileContainerPresenter(mockView);
    presenter.onInit({ userId: undefined });
    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setError).toHaveBeenCalled();
  });

  it('fetches profile data and calls setProfileData', async () => {
    getUserById.mockResolvedValue({ id: 'u1', name: 'Test User' });
    getFollowers.mockResolvedValue({ pages: [{ content: [], page: { totalElements: 5 } }] });
    getFollowings.mockResolvedValue({ pages: [{ content: [], page: { totalElements: 10 } }] });
    getPostsByUserId.mockResolvedValue({ pages: [{ content: [], page: { totalElements: 20 } }] });
    getSignedUser.mockReturnValue({ id: 'u1' });

    const presenter = new ProfileContainerPresenter(mockView);
    presenter.injectServices({ getUser: getUserById, getFollowers, getFollowings, getPostsByUserId, getSignedUser });
    presenter.onInit({ userId: 'u1' });

    await new Promise(r => setTimeout(r, 10));

    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setProfileData).toHaveBeenCalled();
    const callArg = mockView.setProfileData.mock.calls[0][0];
    expect(callArg.user.id).toBe('u1');
    presenter.destroy();
  });

  it('sets error on failure', async () => {
    getUserById.mockRejectedValue(new Error('network error'));

    const presenter = new ProfileContainerPresenter(mockView);
    presenter.injectServices({ getUser: getUserById, getFollowers, getFollowings, getPostsByUserId, getSignedUser });
    presenter.onInit({ userId: 'u1' });

    await new Promise(r => setTimeout(r, 10));

    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setError).toHaveBeenCalled();
    presenter.destroy();
  });
});
