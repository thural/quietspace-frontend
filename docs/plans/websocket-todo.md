# WebSocket Refactoring - Implementation TODO

## Phase 1: Add `UserRepresentation` schema ✅ DONE
- [x] 1a. Create `UserRepresentationSchema` in `src/api/schemas/zod/userZod.ts`
- [x] 1b. Export `UserRepresentation` type in `src/api/schemas/inferred/user.ts`
- [x] 1c. Add `StatusType` native enum in `src/api/schemas/native/user.ts`

## Phase 2: Presence / Online-status socket ✅ DONE
- [x] 2a. Create `src/services/hook/chat/useUserStatusSocket.tsx`
- [x] 2b. Implement `handleOnlineUser` in `chatHandler.tsx`
- [x] 2c. Add `setOnlineStatus`/`fetchOnlineUsers` to `useChatSocket` client methods

## Phase 3: Error-channel subscription ✅ DONE
- [x] 3a. Add `/user/{userId}/error` subscription in `useChatSocket`
- [x] 3b. Add error subscription in `useNotificationSocket` (if needed)

## Phase 4: Join / Leave send methods ✅ DONE
- [x] 4a. Add `joinChat(chatId)` and `leaveChat(chatId)` to `useChatSocket`
- [x] 4b. Implement `handleLeftChat`/`handleChatDelete` in `chatHandler.tsx`

## Phase 5: Wire into `App.tsx` & Verification ✅ DONE
- [x] 5a. Call `useUserStatusSocket()` in `App.tsx`
- [x] 5b. Verify/fix path vs body for `seen`/`delete` endpoints (now pass UUID body)
- [x] 5c. Verify `/public/chat` subscription: it is a broadcast channel; personal `/user/{id}/private/chat` subscription already receives replies via @SendToUser — no change needed
- [x] 5d. Tighten `eventBody` typing to z.record(z.unknown())
- [x] 5e. All TODO stubs in chatHandler are implemented
