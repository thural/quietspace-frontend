# Unit Test Coverage Plan

## Objective
Write 100% unit test coverage for all code created/modified as part of the service layer refactoring plan (repositories, utilities).

## Files to Create

| # | Test File | Source Under Test | Mock Dependencies |
|---|-----------|-------------------|-------------------|
| 1 | `test/services/repositories/commentRepository.test.js` | `CommentRepository` | `@/modules/cache`, `@/modules/utils/data`, `@/constants/params` |
| 2 | `test/services/repositories/postRepository.test.js` | `PostRepository` | Same as above |
| 3 | `test/services/repositories/chatRepository.test.js` | `ChatRepository` | Same as above |
| 4 | `test/services/repositories/userRepository.test.js` | `UserRepository` | Same as above |
| 5 | `test/services/repositories/notificationRepository.test.js` | `NotificationRepository` | Same as above |
| 6 | `test/services/repositories/reactionRepository.test.js` | `ReactionRepository` | `@/modules/cache` (only `invalidateQueries`) |
| 7 | `test/modules/utils/debounce.test.js` | `createDebounce` | `setTimeout`/`clearTimeout` (native or fake timers) |
| 8 | `test/modules/utils/user.test.js` | `getSignedUser`, `getSignedUserElseThrow` | `useAuthStore` from `@/modules/store/stores.js` |

## Test Pattern (established conventions)

```js
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/path/to/dep', () => ({
  exportName: jest.fn(),
}));

const depMock = await import('@/path/to/dep');
const { service } = await import('@/services/path/Service.js');

describe('Service', () => {
  beforeEach(() => { jest.clearAllMocks(); });

  describe('methodName', () => {
    it('does X on success', async () => { ... });
    it('returns error result on failure', async () => { ... });
  });

  describe('destroy', () => {
    it('does not throw', () => {
      expect(() => service.destroy()).not.toThrow();
    });
  });
});
```

## Test Cases per File

### Repositories (6 files)

Each repository tests:
- Simple getter/setter methods (cache read/write delegation)
- Complex mutation methods with cache present
- Complex mutation methods with cache absent (undefined)

#### commentRepository.test.js
- `getCachedPostComments` — delegates to getQueryData with correct key
- `setPostComments` — delegates to setQueryData with correct key
- `insertComment` — pushes to existing page when cache exists
- `insertComment` — creates init page object when no cache
- `updateComment` — transforms cached data when cache exists
- `updateComment` — no-op when no cache
- `removeComment` — filters from cached data when cache exists
- `removeComment` — no-op when no cache
- `getCachedUserComments` / `setUserComments` — delegates

#### postRepository.test.js
- `getCachedFeed` / `setFeed` — delegates
- `getCachedUserPosts` / `setUserPosts` — delegates
- `getCachedPostById` / `setPostById` — delegates
- `getCachedSavedPosts` / `setSavedPosts` — delegates
- `getCachedRepliedPosts` / `setRepliedPosts` — delegates
- `insertPost` — uses custom queryKeys when provided
- `insertPost` — uses default feed key when no queryKeys
- `insertPost` — creates init page when no cache
- `updatePost` / `removePost` — with and without custom queryKeys
- `updatePost` / `removePost` — no-op when no cache

#### chatRepository.test.js
- `getCachedChats` / `setChats` — delegates
- `getCachedChatById` / `setChatById` — delegates
- `getCachedMessages` / `setMessages` — delegates
- `updateChatCache` — updates recentMessage for matching chat
- `updateChatCache` — no-op when no cache
- `updateInitChatCache` — replaces placeholder chat
- `insertInitChatCache` — appends to existing list
- `insertInitChatCache` — creates new list when no cache
- `removeChatCache` — filters out chat by id
- `insertMessage` — pushes to existing page
- `insertMessage` — creates init page when no cache
- `deleteMessage` / `setMessageSeen` — transforms cached data

#### userRepository.test.js
- `getCachedCurrentUser` / `setCurrentUser` — delegates
- `getCachedUserById` / `setUserById` — delegates
- `getCachedFollowers` / `setFollowers` — delegates
- `getCachedFollowings` / `setFollowings` — delegates
- `getCachedUserPosts` / `setUserPosts` — delegates
- `getCachedRepliedPosts` / `setRepliedPosts` — delegates
- `getCachedSavedPosts` / `setSavedPosts` — delegates

#### notificationRepository.test.js
- `getCachedNotifications` / `setNotifications` — delegates
- `insertNotification` — pushes to existing page
- `insertNotification` — creates init page when no cache
- `setNotificationSeen` — transforms cached data
- `removeNotification` — filters from cached data

#### reactionRepository.test.js
- `invalidatePostCache` — calls invalidateQueries with correct key
- `invalidateFeedCache` — calls invalidateQueries with correct key
- `invalidateUserPostsCache` — calls invalidateQueries with correct key

### Utility Modules (2 files)

#### debounce.test.js
- `invoke()` delays function execution by wait ms
- Multiple rapid `invoke()` calls only execute once
- `cancel()` prevents pending invocation
- Arguments are forwarded correctly

#### user.test.js
- `getSignedUser()` returns user when authenticated
- `getSignedUser()` returns null when not authenticated
- `getSignedUserElseThrow()` returns user when authenticated
- `getSignedUserElseThrow()` throws when not authenticated

## Execution Order

1. Write all 6 repository test files (batch)
2. Write both utility module test files (batch)
3. Run `NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage test/services/repositories/ test/modules/utils/` to verify
4. Fix any failures

## Verification
```bash
NODE_OPTIONS=--experimental-vm-modules npx jest --no-coverage test/services/repositories/ test/modules/utils/
```
