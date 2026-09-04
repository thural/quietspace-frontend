import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/services/data/usePostData', () => ({
  getPostsByUserId: jest.fn(),
  getRepliedPostsByUserId: jest.fn(),
  getSavedPostsByUserId: jest.fn(),
}));

jest.unstable_mockModule('@/components/feed/post-card/PostCard', () => ({
  PostCardView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/post-reply-card/PostReplyCard', () => ({
  PostReplyCardView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/repost-card/RepostCard', () => ({
  RepostCardView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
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

const { getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId } = await import('@/services/data/usePostData');
const { UserPostListPresenter } = await import('@/components/profile/user-post-list/UserPostListPresenter.js');

describe('UserPostListPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setPosts: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    getPostsByUserId.mockClear();
    getRepliedPostsByUserId.mockClear();
    getSavedPostsByUserId.mockClear();
  });

  it('fetches user posts on init', async () => {
    getPostsByUserId.mockResolvedValue({ pages: [{ content: [{ id: 'p1' }] }] });

    const presenter = new UserPostListPresenter(mockView);
    presenter.injectServices({ getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId });
    presenter.onInit({ userId: 'u1' });

    await new Promise(r => setTimeout(r, 10));

    expect(mockView.setLoading).toHaveBeenCalledWith(false);
    expect(mockView.setPosts).toHaveBeenCalled();
    presenter.destroy();
  });

  it('fetches replied posts when isRepliedPosts is true', async () => {
    getRepliedPostsByUserId.mockResolvedValue({ pages: [{ content: [] }] });

    const presenter = new UserPostListPresenter(mockView);
    presenter.injectServices({ getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId });
    presenter.onInit({ userId: 'u1', isRepliedPosts: true });

    await new Promise(r => setTimeout(r, 10));

    expect(getRepliedPostsByUserId).toHaveBeenCalledWith('u1');
    expect(mockView.setPosts).toHaveBeenCalled();
    presenter.destroy();
  });

  it('fetches saved posts when isSavedPosts is true', async () => {
    getSavedPostsByUserId.mockResolvedValue({ pages: [{ content: [] }] });

    const presenter = new UserPostListPresenter(mockView);
    presenter.injectServices({ getPostsByUserId, getRepliedPostsByUserId, getSavedPostsByUserId });
    presenter.onInit({ userId: 'u1', isSavedPosts: true });

    await new Promise(r => setTimeout(r, 10));

    expect(getSavedPostsByUserId).toHaveBeenCalledWith('u1');
    expect(mockView.setPosts).toHaveBeenCalled();
    presenter.destroy();
  });
});
