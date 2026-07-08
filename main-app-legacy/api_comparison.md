# API Comparison: Frontend Requirements vs Backend Implementation

This document compares the API requirements of the `./main-app-legacy` frontend with the actual endpoints and features provided by the backend (as of the current OpenAPI and AsyncAPI specifications).

## 1. REST API Comparison

| Feature | Frontend Requirement | Backend Implementation | Status |
| :--- | :--- | :--- | :--- |
| Login | `POST /auth/authenticate` | `POST /auth/login` | **Mismatch** |
| Logout | `POST /auth/signout` | `POST /auth/logout` | **Mismatch** |
| Refresh Token | `POST /auth/refresh-token` | `POST /auth/refresh` | **Mismatch** |
| Likes/Reactions | Dedicated `/comment-like`, `/post-like` | Unified `/reactions` | **Mismatch** |
| Chat Filtering | `/chats/owner`, `/chats/members` | Not documented in `/chats` | **Missing** |
| Profile/Followers| Base paths `/users/profile`, `/followers` | Specific paths (e.g., `/users/me/...`, `/users/{id}/followers`) | **Structural Mismatch** |

## 2. WebSocket API Comparison

The most critical discrepancy found is in the WebSocket protocol.

*   **Frontend Requirement:** Uses `stompjs` and `sockjs-client` to connect to a WebSocket via STOMP protocol.
*   **Backend Implementation:** Provides a **Socket.IO** API over the same `/ws` endpoint.

**Status: Protocol Mismatch (Critical)**
The frontend cannot connect to the backend's real-time events using the current implementation. The frontend must be refactored to use a Socket.IO client, or the backend must be updated to support the STOMP/SockJS protocol.

## 3. Other Findings

*   **Real-time Features:** The AsyncAPI documentation reveals powerful real-time capabilities on the backend (presence tracking, typing indicators, chat lifecycle events, public room messaging) that are not currently mapped by the frontend.
*   **Documentation Gap:** The REST API endpoints are well-documented, but authentication mechanism discrepancies and missing chat filtering endpoints suggest the need for backend-frontend alignment meetings.
