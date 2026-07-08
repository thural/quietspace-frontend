import { io, Socket } from "socket.io-client";

const DEFAULT_WS_URL = "http://localhost:8080/ws";

export const createSocketClient = (
    token: string,
    url: string = DEFAULT_WS_URL
): Socket => {
    return io(url, {
        auth: { token },
        transports: ["websocket", "polling"],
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
