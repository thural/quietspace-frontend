# WebSocket Refactoring - Implementation TODO

## Phase 1: Add `UserRepresentation` schema
- [ ] 1a. Create `UserRepresentationSchema` in `src/api/schemas/zod/userZod.ts`
- [ ] 1b. Export `UserRepresentation` type in `src/api/schemas/inferred/user.ts`
- [ ] 1c. Add `StatusType` native enum in `src/api/schemas/native/user.ts`
- [ ] 1d. Update `notificationZod.ts` to use correct event types (if needed)

## Phase 2: Presence / Online-status socket
- [ ] 2a. Create `src/services/hook/chat/useUserStatusSocket.tsx`
- [ ] 2b. Implement `handleOnlineUser` in `chatHandler.tsx`
- [ ] 2c. Add `setOnlineStatus`/`fetchOnlineUsers` to `useChatSocket` client methods

## Phase 3: Error-channel subscription
- [ ] 3a. Add `/user/{userId}/error` subscription in `useChatSocket`
- [ ] 3b. Add error subscription in `useNotificationSocket` (if needed)

## Phase 4: Join / Leave send methods
- [ ] 4a. Add `joinChat(chatId)` and `leaveChat(chatId)` to `useChatSocket`
- [ ] 4b. Implement `handleLeftChat` and `handleChatDelete` stubs in `chatHandler.tsx`

## Phase 5: Wire into `App.tsx`
- [ ] 5a. Call `useUserStatusSocket()` in `App.tsx`
- [ ] 5b. Verify/fix path vs body for `seen`/`delete` endpoints
## Phase 1: Add `UserRepresentation` schema
- [x] 1a. Create `UserRepresentationSchema` in `src/api/schemas/zod/userZod.ts`
- [x] 1b. Export `UserRepresentation` type in `src/api/schemas/inferred/user.ts`
- [x] 1c. Add `StatusType` native enum in `src/api/schemas/native/user.ts`
- [ ] 1d. Update `notificationZod.ts` to use correct event types (if needed)

## Phase 2: Presence / Online-status socket
- [ ] 2a. Create `src/services/hook/chat/useUserStatusSocket.tsx`
- [ ] 2b. Implement `handleOnlineUser` in `chatHandler.tsx`
- [ ] 2c. Add `setOnlineStatus`/`fetchOnlineUsers` to `useChatSocket` client methods

## Phase 3: Error-channel subscription
- [ ] 3a. Add `/user/{userId}/error` subscription in `useChatSocket`
- [ ] 3b. Add error subscription in `useNotificationSocket` (if needed)

## Phase 4: Join / Leave send methods
- [ ] 4a. Add `joinChat(chatId)` and `leaveChat(chatId)` to `useChatSocket`
- [ ] 4b. Implement `handleLeftChat`/`handleChatDelete` in `chatHandler.tsx`

## Phase 5: Verification & Polish
- [ ] 5a. Verify `seen`/`delete` payload shape (path vs body)
- [ ] 5b. Verify `/public/chat` subscription needed
- [ ] 5c. Tighten `eventBody` typing (z.record(z.unknown()))
- [ ] 5d. Ensure all TODO stubs in chatHandler are implemented
- [ ] 5c. Verify/fix `/public/chat` subscription