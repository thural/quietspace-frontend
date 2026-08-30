import { jest } from '@jest/globals';

jest.unstable_mockModule('@/api/client.js', () => ({
  default: { get: jest.fn(), post: jest.fn() },
}));

jest.unstable_mockModule('@/services/data/useUserData.js', () => {
  const getUserById = jest.fn().mockImplementation((id) => {
    if (id === 999) return null;
    return { id: 1, username: 'testuser', email: 'test@example.com', isFollowing: false };
  });
  return { getUserById, toggleFollow: jest.fn() };
});

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUser: jest.fn().mockReturnValue({ id: 1 }),
}));

const { UserAvatarView } = await import('@/components/shared/UserAvatar');
const { UserAvatarPhotoView } = await import('@/components/shared/UserAvatarPhoto');
const { UserDetailsView } = await import('@/components/shared/UserDetails');
const { UserCardView } = await import('@/components/shared/UserCard');
const { FollowToggleView } = await import('@/components/shared/FollowToggle');

describe('Avatar and User Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('UserAvatarView', () => {
    it('should render an avatar with image', () => {
      const view = new UserAvatarView({ src: 'photo.jpg', chars: 'T' });
      container.appendChild(view.render());
      expect(container.querySelector('img')).not.toBeNull();
      expect(container.querySelector('img').src).toContain('photo.jpg');
    });

    it('should render an avatar with initials', () => {
      const view = new UserAvatarView({ chars: 'AB' });
      container.appendChild(view.render());
      expect(container.querySelector('.user-avatar').textContent).toBe('AB');
    });

    it('should destroy cleanly', () => {
      const view = new UserAvatarView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('UserAvatarPhotoView', () => {
    it('should render and create child avatar', () => {
      const view = new UserAvatarPhotoView({ userId: 1, size: '3rem' });
      container.appendChild(view.render());
      expect(container.querySelector('.user-avatar-photo')).not.toBeNull();
      expect(view.children.length).toBe(1);
    });

    it('should destroy cleanly', () => {
      const view = new UserAvatarPhotoView({ userId: 1 });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('UserDetailsView', () => {
    it('should render user details with username', () => {
      const view = new UserDetailsView({ user: { username: 'testuser', email: 'test@example.com' } });
      container.appendChild(view.render());
      expect(container.querySelector('.username').textContent).toBe('testuser');
    });

    it('should render email', () => {
      const view = new UserDetailsView({ user: { username: 'testuser', email: 'test@example.com' } });
      container.appendChild(view.render());
      expect(container.querySelector('.email').textContent).toBe('test@example.com');
    });

    it('should hide email when isDisplayEmail is false', () => {
      const view = new UserDetailsView({ user: { username: 'testuser', email: 'test@example.com' }, isDisplayEmail: false });
      container.appendChild(view.render());
      expect(container.querySelector('.email')).toBeNull();
    });

    it('should return empty div when user is null', () => {
      const view = new UserDetailsView({ user: null });
      container.appendChild(view.render());
      expect(container.querySelector('.user-details')).toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new UserDetailsView({ user: { username: 'testuser' } });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('UserCardView', () => {
    it('should render user card with avatar and details', () => {
      const view = new UserCardView({ userId: 1 });
      container.appendChild(view.render());
      expect(container.querySelector('.user-card')).not.toBeNull();
      expect(view.children.length).toBeGreaterThanOrEqual(2);
    });

    it('should show loading when user not found', () => {
      const view = new UserCardView({ userId: 999 });
      container.appendChild(view.render());
      expect(container.querySelector('.user-card')).toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new UserCardView({ userId: 1 });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('FollowToggleView', () => {
    it('should render follow button', () => {
      const view = new FollowToggleView({ user: { id: 1, isFollowing: false } });
      container.appendChild(view.render());
      expect(container.querySelector('.follow-toggle')).not.toBeNull();
    });

    it('should return empty div when user is null', () => {
      const view = new FollowToggleView({ user: null });
      container.appendChild(view.render());
      expect(container.querySelector('.follow-toggle')).toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new FollowToggleView({ user: { id: 1, isFollowing: false } });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
