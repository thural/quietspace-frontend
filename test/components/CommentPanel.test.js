import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const scopedSubs = [];

jest.unstable_mockModule('@/services/data/useCommentData', () => ({
  getComments: jest.fn(() => ({ data: { page: { totalElements: 0 } } })),
  postComment: jest.fn(),
  deleteComment: jest.fn(),
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(),
  emit: jest.fn(),
  EVENT: {
    COMMENT_CREATED: 'app:comment:created',
    COMMENT_DELETED: 'app:comment:deleted',
  },
  createScopedEmitter: () => ({
    on: (event, handler) => { scopedSubs.push({ event, handler }); return jest.fn(); },
    destroy: jest.fn(),
  }),
}));

jest.unstable_mockModule('@/components/feed/comment/Comment', () => ({
  CommentBoxView: class {
    render() { return document.createElement('div'); }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/feed/comment/CommentReply', () => ({
  CommentReplyView: class {
    render() { return document.createElement('div'); }
    destroy() {}
  },
}));

const { getComments } = await import('@/services/data/useCommentData');
const { EVENT } = await import('@/core/EventBus');
const { CommentPanelView } = await import('@/components/feed/comment/CommentPanel.js');

describe('CommentPanelView EventBus subscriptions', () => {
  beforeEach(() => {
    scopedSubs.length = 0;
    getComments.mockClear();
  });

  it('re-fetches comments when a COMMENT_CREATED event matches the post', () => {
    const panel = new CommentPanelView({ postId: 'p1' });
    panel.render();
    const initialCalls = getComments.mock.calls.length;

    const createdHandler = scopedSubs.find(s => s.event === EVENT.COMMENT_CREATED)?.handler;
    expect(createdHandler).toBeDefined();
    createdHandler({ detail: { postId: 'p1', comment: { id: 'c1' } } });

    expect(getComments.mock.calls.length).toBeGreaterThan(initialCalls);
    panel.destroy();
  });

  it('ignores COMMENT_CREATED events for a different post', () => {
    const panel = new CommentPanelView({ postId: 'p1' });
    panel.render();
    const initialCalls = getComments.mock.calls.length;

    const createdHandler = scopedSubs.find(s => s.event === EVENT.COMMENT_CREATED)?.handler;
    createdHandler({ detail: { postId: 'other', comment: { id: 'c2' } } });

    expect(getComments.mock.calls.length).toBe(initialCalls);
    panel.destroy();
  });

  it('re-fetches comments when a COMMENT_DELETED event fires', () => {
    const panel = new CommentPanelView({ postId: 'p1' });
    panel.render();
    const initialCalls = getComments.mock.calls.length;

    const deletedHandler = scopedSubs.find(s => s.event === EVENT.COMMENT_DELETED)?.handler;
    expect(deletedHandler).toBeDefined();
    deletedHandler({ detail: { commentId: 'c1' } });

    expect(getComments.mock.calls.length).toBeGreaterThan(initialCalls);
    panel.destroy();
  });
});
