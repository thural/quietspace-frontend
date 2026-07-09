import { Socket } from "socket.io-client";

export interface SocketClientContext {
    socket: Socket | null;
    isConnected: boolean;
    isConnecting: boolean;
    isError: boolean;
    error: Error | null;
    on: (event: string, handler: (...args: any[]) => void) => void;
    off: (event: string, handler?: (...args: any[]) => void) => void;
    emit: (event: string, ...args: any[]) => void;
    connect: () => void;
    disconnect: () => void;
}

export interface SocketStore {
    clientContext: Partial<SocketClientContext>;
    setClientContext: (methods: Partial<SocketClientContext>) => void;
    resetClientContext: () => void;
}
