import { describe, it, expect, jest } from '@jest/globals';

jest.unstable_mockModule('@/api/client', () => ({
  default: { get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() }
}));

jest.unstable_mockModule('@/api/queries/useUserQueryCache', () => ({
  getSignedUser: jest.fn(() => ({ id: 'user-1', username: 'alice', role: 'USER' })),
  getSignedUserElseThrow: jest.fn(() => ({ id: 'user-1', username: 'alice', role: 'USER' })),
  getFollowingsByUserId: jest.fn(() => []),
  getFollowersByUserId: jest.fn(() => []),
  getFollowingsByUser: jest.fn(() => []),
  getFollowersByUser: jest.fn(() => []),
}));

jest.unstable_mockModule('@/services/data/usePostData', () => ({
  getPagedPosts: jest.fn(() => ({ pages: [{ content: [{ id: 'p1' }] }], isLoading: false })),
  deletePost: jest.fn(),
  createPost: jest.fn(),
  editPost: jest.fn(),
  getPostByIdFn: jest.fn(() => ({ id: 'post-1', title: 'T', text: 'old text', userId: 'user-1', poll: null })),
  votePoll: jest.fn(),
  createRepost: jest.fn(),
}));

jest.unstable_mockModule('@/services/data/useCommentData', () => ({
  getComments: jest.fn(() => ({ data: { page: { totalElements: 2 }, content: [{ userId: 'user-1' }, { userId: 'user-2' }] }, isLoading: false })),
  postComment: jest.fn(),
  deleteComment: jest.fn(),
}));

jest.unstable_mockModule('@/services/data/useReactionData', () => ({
  toggleReaction: jest.fn(),
}));

jest.unstable_mockModule('@/modules/router/index.js', () => ({
  RouterService: {
    createRouter: jest.fn(),
    navigatePath: jest.fn(),
    goBack: jest.fn(),
    goForward: jest.fn(),
    go: jest.fn(),
    replacePath: jest.fn(),
    createMock: jest.fn(),
  },
  navigatePath: jest.fn(),
}));

jest.unstable_mockModule('@/services/hook/feed/reactionService', () => ({
  reactionService: jest.fn(() => jest.fn()),
}));

jest.unstable_mockModule('@/modules/utils/string', () => ({
  StringUtils: {
    parseCount: jest.fn((v) => v || '0'),
    toUpperFirstChar: jest.fn((s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : ''),
    truncate: jest.fn(),
    truncateWords: jest.fn(),
    formatFileSize: jest.fn(),
    slugify: jest.fn(),
    generateId: jest.fn(),
    processRecentText: jest.fn(),
    extractId: jest.fn(),
    escapeHtml: jest.fn(),
    unescapeHtml: jest.fn(),
    FileSizeUnit: { B: "B", KB: "KB", MB: "MB", GB: "GB", TB: "TB" },
    createMock: jest.fn(),
  },
  parseCount: jest.fn((v) => v || '0'),
  toUpperFirstChar: jest.fn((s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : ''),
}));

jest.unstable_mockModule('@/modules/utils/date', () => ({
  DateUtils: {
    getOffsetDateTime: jest.fn(() => '2026-01-01T00:00:00Z'),
    isDateExpired: jest.fn(() => false),
    format: jest.fn((d) => String(d)),
    formatRelative: jest.fn(),
    formatTimeAgo: jest.fn(),
    parseISO: jest.fn((s) => new Date(s)),
    parseTimestamp: jest.fn((ts) => new Date(ts)),
    diffInDays: jest.fn(() => 1),
    addDays: jest.fn((d, days) => new Date(new Date(d).getTime() + days * 86400000)),
    isToday: jest.fn(() => true),
    isYesterday: jest.fn(() => false),
    createMock: jest.fn(),
  },
  getOffsetDateTime: jest.fn(() => '2026-01-01T00:00:00Z'),
}));

jest.unstable_mockModule('@/modules/utils/type', () => ({
  TypeUtils: {
    isComment: jest.fn((item) => !!item?.parentId),
    isUserProfile: jest.fn(),
    isRepost: jest.fn(),
    toString: jest.fn((v) => String(v)),
    toNumber: jest.fn((v) => Number(v)),
    toBoolean: jest.fn((v) => Boolean(v)),
    isPlainObject: jest.fn(),
    hasKeys: jest.fn(),
    isEmpty: jest.fn(),
    createMock: jest.fn(),
  },
  isComment: jest.fn((item) => !!item?.parentId),
  isUserProfile: jest.fn(),
  isRepost: jest.fn(),
  toString: jest.fn((v) => String(v)),
  toNumber: jest.fn((v) => Number(v)),
  toBoolean: jest.fn((v) => Boolean(v)),
  isPlainObject: jest.fn(),
  hasKeys: jest.fn(),
  isEmpty: jest.fn(),
}));

jest.unstable_mockModule('@/api/schemas/common', () => ({
  ContentType: { POST: 'POST', COMMENT: 'COMMENT' },
}));

jest.unstable_mockModule('@/api/schemas/reaction', () => ({
  ReactionType: { LIKE: 'LIKE', DISLIKE: 'DISLIKE' },
}));

jest.unstable_mockModule('@/api/queries/usePostQueryCache', () => ({
  getPostById: jest.fn(() => ({ id: 'post-1', title: 'T', text: 'old text', userId: 'user-1', poll: null })),
  getPosts: jest.fn(() => [{ id: 'post-1' }]),
  getPostsByUserId: jest.fn(() => []),
  insertPostCache: jest.fn(),
  updatePostCache: jest.fn(),
  deletePostCache: jest.fn(),
}));

jest.unstable_mockModule('@/modules/utils/assertion', () => ({
  AssertionUtils: {
    assertIsNotUndefined: jest.fn(),
  },
  assertIsNotUndefined: jest.fn(),
}));

const routerMock = await import('@/modules/router/index.js');
const navMock = routerMock.RouterService;
const postDataMock = await import('@/services/data/usePostData');
const commentDataMock = await import('@/services/data/useCommentData');
const typeUtilsMock = await import('@/modules/utils/type');
const { TypeUtils } = typeUtilsMock;

const { feedService } = await import('@/services/hook/feed/feedService.js');
const { postService } = await import('@/services/hook/feed/postService.js');
const { commentService } = await import('@/services/hook/feed/commentService.js');
const { reactionService } = await import('@/services/hook/feed/reactionService.js');
const { repostService } = await import('@/services/hook/feed/repostService.js');
const { pollService } = await import('@/services/hook/feed/pollService.js');
const { replyFormService } = await import('@/services/hook/feed/replyFormService.js');
const { repliedCommentService } = await import('@/services/hook/feed/repliedCommentService.js');
const { commentFormService } = await import('@/services/hook/feed/commentFormService.js');
const { createPostFormService } = await import('@/services/hook/feed/createPostFormService.js');
const { editPostFormService } = await import('@/services/hook/feed/editPostFormService.js');
const { createCommentFormService } = await import('@/services/hook/feed/createCommentFormService.js');
const { editCommentFormService } = await import('@/services/hook/feed/editCommentFormService.js');
const { createRepostFormService } = await import('@/services/hook/feed/createRepostFormService.js');

describe('feedService', () => {
  it('should return user and posts', () => {
    const result = feedService();
    expect(result.user).toBeDefined();
    expect(result.posts).toBeDefined();
  });
});

describe('postService', () => {
  const post = { id: 'post-1', userId: 'user-1' };

  it('should return all required fields', () => {
    const result = postService(post);
    expect(result.comments).toBeDefined();
    expect(result.commentCount).toBe(2);
    expect(result.hasCommented).toBe(true);
    expect(typeof result.handleDeletePost).toBe('function');
    expect(typeof result.handleLike).toBe('function');
    expect(typeof result.handleDislike).toBe('function');
    expect(typeof result.handleNavigation).toBe('function');
  });

  it('should set isMutable for owner', () => {
    expect(postService(post).isMutable).toBe(true);
    expect(postService({ id: 'p', userId: 'other' }).isMutable).toBe(false);
  });

  it('handleNavigation should call navigatePath', () => {
    navMock.navigatePath.mockClear();
    postService(post).handleNavigation();
    expect(navMock.navigatePath).toHaveBeenCalledWith('/feed/post-1');
  });
});

describe('commentService', () => {
  it('should set isOwner and isLiked correctly', () => {
    const comment = { id: 'c1', userId: 'user-1', userReaction: null };
    expect(commentService(comment).isOwner).toBe(true);
    expect(commentService({ ...comment, userId: 'x' }).isOwner).toBe(false);
    expect(commentService(comment).isLiked).toBe(false);
    expect(commentService({ ...comment, userReaction: { reactionType: 'LIKE' } }).isLiked).toBe(true);
  });
});

describe('reactionService', () => {
  it('should return a function', () => {
    expect(typeof reactionService('content-1')).toBe('function');
  });
});

describe('repostService', () => {
  const repost = { id: 'r1', userId: 'user-1', parentId: 'p1' };

  it('should return all required fields', () => {
    const result = repostService(repost);
    expect(typeof result.handleNavigation).toBe('function');
    expect(typeof result.handleDeletePost).toBe('function');
    expect(result.isMutable).toBe(true);
  });

  it('handleNavigation should navigate to parent', () => {
    navMock.navigatePath.mockClear();
    repostService(repost).handleNavigation();
    expect(navMock.navigatePath).toHaveBeenCalledWith('/feed/p1');
  });
});

describe('pollService', () => {
  const pollData = { voteCount: 10, votedOption: 'not voted', options: [{ label: 'A', voteShare: '60%' }, { label: 'B', voteShare: '40%' }] };

  it('should return all required fields', () => {
    const result = pollService(pollData, 'post-1');
    expect(result.parsedVoteCounts).toBeDefined();
    expect(typeof result.getStyle).toBe('function');
    expect(typeof result.getShare).toBe('function');
    expect(typeof result.getText).toBe('function');
    expect(typeof result.handleVote).toBe('function');
  });

  it('getStyle returns empty when votedOption is "not voted"', () => {
    expect(pollService(pollData, 'post-1').getStyle(pollData.options[0])).toEqual({});
  });

  it('getStyle dims non-voted option', () => {
    const result = pollService({ ...pollData, votedOption: 'A' }, 'post-1');
    expect(result.getStyle({ label: 'A' })).toEqual({});
    expect(result.getStyle({ label: 'B' })).toEqual({ filter: 'opacity(0.3)' });
  });

  it('getShare returns parseInt when votedOption is truthy', () => {
    const result = pollService(pollData, 'post-1');
    expect(result.getShare({ label: 'A', voteShare: '60%' })).toBe(60);
  });

  it('getShare returns 0 when votedOption is falsy', () => {
    const result = pollService({ ...pollData, votedOption: '' }, 'post-1');
    expect(result.getShare({ label: 'A', voteShare: '60%' })).toBe(0);
  });

  it('getText returns voteShare when votedOption is truthy', () => {
    const result = pollService(pollData, 'post-1');
    expect(result.getText({ label: 'A', voteShare: '60%' })).toBe('60%');
  });

  it('getText returns empty string when votedOption is falsy', () => {
    const result = pollService({ ...pollData, votedOption: '' }, 'post-1');
    expect(result.getText({ label: 'A', voteShare: '60%' })).toBe('');
  });

  it('handleVote calls votePoll', async () => {
    postDataMock.votePoll.mockClear();
    await pollService(pollData, 'post-1').handleVote({ label: 'A' });
    expect(postDataMock.votePoll).toHaveBeenCalled();
  });
});

describe('replyFormService', () => {
  it('should return all required fields and initialize correctly', () => {
    const result = replyFormService('post-1', 'parent-1', jest.fn());
    expect(result.user).toBeDefined();
    expect(result.commentInput.postId).toBe('post-1');
    expect(result.commentInput.parentId).toBe('parent-1');
    expect(result.commentInput.text).toBe('');
  });

  it('handleKeyDown calls toggleView on Escape', () => {
    const tv = jest.fn();
    replyFormService('post-1', 'parent-1', tv).handleKeyDown({ key: 'Escape' });
    expect(tv).toHaveBeenCalledWith(false);
  });

  it('handleKeyDown does nothing on other keys', () => {
    const tv = jest.fn();
    replyFormService('post-1', 'parent-1', tv).handleKeyDown({ key: 'Enter' });
    expect(tv).not.toHaveBeenCalled();
  });
});

describe('repliedCommentService', () => {
  it('should return user, handleDeleteComment, handleLikeToggle', () => {
    const result = repliedCommentService({ id: 'c1', userId: 'user-1' });
    expect(result.user).toBeDefined();
    expect(typeof result.handleDeleteComment).toBe('function');
    expect(typeof result.handleLikeToggle).toBe('function');
  });
});

describe('commentFormService', () => {
  it('should initialize correctly', () => {
    const result = commentFormService('post-1', jest.fn());
    expect(result.commentInput.postId).toBe('post-1');
    expect(result.commentInput.userId).toBe('user-1');
    expect(result.commentInput.text).toBe('');
  });
});

describe('createPostFormService', () => {
  it('should return all required fields with correct defaults', () => {
    const result = createPostFormService();
    expect(result.postData.text).toBe('');
    expect(result.postData.title).toBe('');
    expect(result.postData.userId).toBe('user-1');
    expect(result.pollView.enabled).toBe(false);
    expect(result.viewAccessOptions).toEqual(['friends', 'anyone']);
    expect(typeof result.handleChange).toBe('function');
    expect(typeof result.handleSubmit).toBe('function');
    expect(typeof result.handleViewSelect).toBe('function');
    expect(typeof result.handleFileChange).toBe('function');
    expect(typeof result.togglePoll).toBe('function');
  });
});

describe('createCommentFormService', () => {
  it('should initialize correctly for a post', () => {
    const result = createCommentFormService({ id: 'p1', userId: 'u2', username: 'bob' }, jest.fn());
    expect(result.commentData.postId).toBe('p1');
    expect(result.userId).toBe('user-1');
    expect(result.authorId).toBe('u2');
  });

  it('should set parentId when postItem is a comment', () => {
    TypeUtils.isComment.mockReturnValue(true);
    const result = createCommentFormService({ id: 'c1', postId: 'p1', userId: 'u2', username: 'bob', parentId: null }, jest.fn());
    expect(result.commentData.parentId).toBe('c1');
    expect(result.commentData.postId).toBe('p1');
  });
});

describe('createRepostFormService', () => {
  it('should initialize correctly', () => {
    const result = createRepostFormService({ id: 'p1' });
    expect(result.repostData.text).toBe('');
    expect(result.repostData.postId).toBe('p1');
    expect(result.signedUser).toBeDefined();
  });
});

describe('editPostFormService', () => {
  it('should return all required fields', () => {
    const result = editPostFormService('post-1');
    expect(result.postData).toBeDefined();
    expect(typeof result.handleSubmit).toBe('function');
    expect(typeof result.handleChange).toBe('function');
    expect(typeof result.editCurrentPost).toBe('function');
    expect(result.avatarPlaceholder).toBeDefined();
  });

  it('should throw if post not found', () => {
    postDataMock.getPostByIdFn.mockReturnValue(undefined);
    expect(() => editPostFormService('x')).toThrow('editedPost is undefined');
  });
});

describe('editCommentFormService', () => {
  it('should return all required fields', () => {
    const result = editCommentFormService('post-1');
    expect(result.postData).toBeDefined();
    expect(typeof result.handleSubmit).toBe('function');
    expect(typeof result.handleChange).toBe('function');
  });
});
