import { describe, it, expect, jest } from '@jest/globals';

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(() => jest.fn()),
  EVENT: { THEME_CHANGE: 'app:theme:change' },
}));

const { PostStatsView } = await import('@/components/feed/fragments/PostStats.js');

describe('PostStatsView', () => {
  it('renders like, dislike, and comment counts', () => {
    const view = new PostStatsView({
      post: { likeCount: 5, dislikeCount: 2 },
      commentCount: 3,
    });
    view.render();
    expect(view.element.textContent).toContain('5 likes');
    expect(view.element.textContent).toContain('2 dislikes');
    expect(view.element.textContent).toContain('3 comments');
    view.destroy();
  });

  it('does not render counts that are zero', () => {
    const view = new PostStatsView({
      post: { likeCount: 0, dislikeCount: 0 },
      commentCount: 0,
    });
    view.render();
    expect(view.element.textContent).toBe('');
    view.destroy();
  });

  it('patchProps updates like count text in place', () => {
    const view = new PostStatsView({
      post: { likeCount: 5, dislikeCount: 0 },
      commentCount: 0,
    });
    view.render();
    expect(view._likeEl.textContent).toBe('5 likes');
    view.setProps({ post: { likeCount: 10, dislikeCount: 0 } });
    expect(view._likeEl.textContent).toBe('10 likes');
    view.destroy();
  });

  it('patchProps updates comment count text in place', () => {
    const view = new PostStatsView({
      post: { likeCount: 0, dislikeCount: 0 },
      commentCount: 3,
    });
    view.render();
    expect(view._commentEl.textContent).toBe('3 comments');
    view.setProps({ commentCount: 7 });
    expect(view._commentEl.textContent).toBe('7 comments');
    view.destroy();
  });
});
