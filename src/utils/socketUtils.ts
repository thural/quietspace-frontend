import { io, Socket } from "socket.io-client";

const BACKEND_HOST = import.meta.env.VITE_BACKEND_HOST ?? "localhost"
const BACKEND_PORT = import.meta.env.VITE_BACKEND_PORT ?? "8000"

// Socket.IO is served at the `/ws` path on the backend.
const WS_PATH = "/ws";

// In development, connect to the same origin so the request hits the Vite dev
// proxy (configured in vite.config.ts) and avoids CORS. In production, connect
// directly to the configured backend host/port.
const WS_TARGET = import.meta.env.DEV
  ? window.location.origin
  : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

export const createSocketClient = (
    token: string,
    url: string = WS_TARGET
): Socket => {
    return io(url, {
        path: WS_PATH,
        auth: { token },
        extraHeaders: {
            Authorization: `Bearer ${token}`,
        },
        transports: ["polling", "websocket"],
        autoConnect: false,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 3000,
    });
};

export const connectSocket = (socket: Socket): void => {
    if (!socket.connected) {
        socket.connect();
    }
};

export const disconnectSocket = (socket: Socket): void => {
    if (socket.connected) {
        socket.disconnect();
    }
};
