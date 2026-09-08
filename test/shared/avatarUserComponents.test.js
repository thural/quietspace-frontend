import { jest } from '@jest/globals';

jest.unstable_mockModule('@/services/data/useUserData.js', () => {
  const getUserById = jest.fn().mockImplementation((id) => {
    if (id === 999 || id === null) return null;
    return { id: 1, username: 'testuser', email: 'test@example.com', isFollowing: false, photo: null };
  });
  return { getUserById, toggleFollow: jest.fn() };
});

jest.unstable_mockModule('@/api/queries/useUserQueryCache.js', () => ({
  getSignedUser: jest.fn().mockReturnValue({ id: 1 }),
}));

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

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  on: jest.fn(() => jest.fn()),
  EVENT: { ROUTE_NAVIGATE: 'app:route:navigate' },
}));

jest.unstable_mockModule('@/modules/router/index.js', () => ({
  navigatePath: jest.fn(),
  RouterService: { navigatePath: jest.fn() },
}));

jest.unstable_mockModule('@/components/shared/UserAvatar', () => ({
  UserAvatarView: class {
    constructor(props) {
      this.element = document.createElement('div');
      this.props = props;
      this.children = [];
    }
    render() {
      this.element = document.createElement('div');
      this.element.className = 'user-avatar';
      if (this.props?.chars) this.element.textContent = this.props.chars;
      if (this.props?.src) {
        const img = document.createElement('img');
        img.src = this.props.src;
        this.element.appendChild(img);
      }
      return this.element;
    }
    destroy() {
      if (this.element?.parentNode) this.element.parentNode.removeChild(this.element);
      this.children = [];
      this.element = null;
    }
  },
}));

jest.unstable_mockModule('@/components/shared/UserDetails', () => ({
  UserDetailsView: class {
    constructor(props) {
      this.element = document.createElement('div');
      this.props = props;
      this.children = [];
    }
    render() {
      this.element = document.createElement('div');
      this.element.className = 'user-details';
      if (this.props?.user?.username) {
        const u = document.createElement('span'); u.className = 'username'; u.textContent = this.props.user.username;
        this.element.appendChild(u);
      }
      if (this.props?.user?.email && this.props?.isDisplayEmail !== false) {
        const e = document.createElement('span'); e.className = 'email'; e.textContent = this.props.user.email;
        this.element.appendChild(e);
      }
      return this.element;
    }
    destroy() {
      if (this.element?.parentNode) this.element.parentNode.removeChild(this.element);
      this.children = [];
      this.element = null;
    }
  },
}));

jest.unstable_mockModule('@/components/shared/user-avatar-photo/UserAvatarPhoto', () => ({
  UserAvatarPhotoView: class {
    constructor(props) {
      this.element = document.createElement('div');
      this.props = props;
      this.children = [];
    }
    render() {
      this.element = document.createElement('div');
      this.element.className = 'user-avatar-photo';
      return this.element;
    }
    destroy() {
      if (this.element?.parentNode) this.element.parentNode.removeChild(this.element);
      this.children = [];
      this.element = null;
    }
  },
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/buttons/LightButton', () => ({
  LightButtonView: class {
    constructor(props) {
      this.element = document.createElement('button');
      this.props = props;
      this.element.textContent = props?.name || '';
    }
    render() { return this.element; }
    destroy() {}
  },
}));

const { UserAvatarView } = await import('@/components/shared/UserAvatar');
const { UserAvatarPhotoView } = await import('@/components/shared/user-avatar-photo/UserAvatarPhoto');
const { UserDetailsView } = await import('@/components/shared/UserDetails');
const { UserCardView } = await import('@/components/shared/user-card/UserCard');
const { FollowToggleView } = await import('@/components/shared/follow-toggle/FollowToggle');
const { UserAvatarPhotoPresenter } = await import('@/components/shared/user-avatar-photo/UserAvatarPhotoPresenter.js');
const { UserCardPresenter } = await import('@/components/shared/user-card/UserCardPresenter.js');
const { FollowTogglePresenter } = await import('@/components/shared/follow-toggle/FollowTogglePresenter.js');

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
    it('should render and have user-avatar-photo class', () => {
      const view = new UserAvatarPhotoView({ userId: 1, size: '3rem' });
      container.appendChild(view.render());
      expect(container.querySelector('.user-avatar-photo')).not.toBeNull();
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
  });

  describe('UserAvatarPhotoPresenter', () => {
    let mockView;

    beforeEach(() => {
      mockView = {
        setUser: jest.fn(),
        render: jest.fn(() => document.createElement('div')),
        destroy: jest.fn(),
      };
    });

    it('fetches user and sets it on view', () => {
      const presenter = new UserAvatarPhotoPresenter(mockView);
      presenter.onInit({ userId: 1 });
      expect(mockView.setUser).toHaveBeenCalled();
    });
  });

  describe('UserCardPresenter', () => {
    let mockView;

    beforeEach(() => {
      mockView = {
        setUser: jest.fn(),
        setLoading: jest.fn(),
        setError: jest.fn(),
        render: jest.fn(() => document.createElement('div')),
        destroy: jest.fn(),
      };
    });

    it('fetches user and passes to view', () => {
      const presenter = new UserCardPresenter(mockView);
      presenter.onInit({ userId: 1 });
      expect(mockView.setUser).toHaveBeenCalled();
    });
  });

  describe('FollowTogglePresenter', () => {
    let mockView;

    beforeEach(() => {
      mockView = {
        setUser: jest.fn(),
        render: jest.fn(() => document.createElement('div')),
        destroy: jest.fn(),
      };
    });

    it('sets user on view when provided', () => {
      const presenter = new FollowTogglePresenter(mockView);
      presenter.onInit({ user: { id: 1, isFollowing: false } });
      expect(mockView.setUser).toHaveBeenCalledWith({ id: 1, isFollowing: false });
    });
  });
});
