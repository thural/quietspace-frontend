# Frontend API Requirements for main-app-legacy

This document outlines the REST and WebSocket API endpoints and features that the `./main-app-legacy` frontend project is designed to consume.

## 1. REST API Endpoints

The base URL for the REST API is expected to be `http://localhost:8080/api/v1`.

### Authentication Endpoints
*   `POST /api/v1/auth/register` (for user registration)
*   `POST /api/v1/auth/authenticate` (for user login)
*   `POST /api/v1/auth/signout` (for user logout)
*   `POST /api/v1/auth/resend-code` (for resending activation code)
*   `POST /api/v1/auth/activate-account` (for account activation)
*   `POST /api/v1/auth/refresh-token` (for refreshing authentication token)

### User Management Endpoints
*   `GET /api/v1/users` (base path for user-related operations, specific calls might vary)
*   `GET /api/v1/users/profile` (base path for user profile operations, specific calls might vary)
*   `GET /api/v1/followers` (base path for follower-related operations, specific calls might vary)

### Post Management Endpoints
*   `GET /api/v1/posts` (base path for post-related operations, specific calls might vary)

### Comment Management Endpoints
*   `GET /api/v1/comments` (base path for comment-related operations, specific calls might vary)

### Like/Reaction Endpoints
*   `POST /api/v1/comment-like` (for liking comments)
*   `POST /api/v1/comment-like/toggle-like` (for toggling comment likes)
*   `POST /api/v1/post-like` (for liking posts)
*   `POST /api/v1/post-like/toggle-like` (for toggling post likes)
*   `POST /api/v1/reactions` (base path, likely for general reactions, as seen in apiPath.ts)

### Chat and Messaging Endpoints
*   `GET /api/v1/chats` (base path for chat-related operations)
*   `GET /api/v1/chats/owner` (for fetching chats owned by the user)
*   `GET /api/v1/chats/members` (for fetching chats the user is a member of)
*   `GET /api/v1/messages` (base path for message-related operations)

### Notification Endpoints
*   `GET /api/v1/notifications` (base path for notification-related operations)

### Photo/Media Endpoints
*   `POST /api/v1/photos` (base path for photo-related operations)

## 2. WebSocket API Endpoint

The frontend expects to establish a WebSocket connection for real-time communication.
*   `ws://localhost:8080/ws`
