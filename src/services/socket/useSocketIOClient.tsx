import { useEffect, useCallback, useRef, useState } from "react";
import { Socket } from "socket.io-client";
import { createSocketClient, connectSocket, disconnectSocket } from "@/utils/socketUtils";
import { useAuthStore, useSocketStore } from "@/services/store/zustand";

export interface SocketIOClientContext {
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

export const useSocketIOClient = () => {
    const { isAuthenticated, data } = useAuthStore();
    const { setClientContext } = useSocketStore();
    const socketRef = useRef<Socket | null>(null);

    const [isConnected, setIsConnected] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const on = useCallback((event: string, handler: (...args: any[]) => void) => {
        if (socketRef.current) {
            socketRef.current.on(event, handler);
        }
    }, []);

    const off = useCallback((event: string, handler?: (...args: any[]) => void) => {
        if (socketRef.current) {
            if (handler) {
                socketRef.current.off(event, handler);
            } else {
                socketRef.current.off(event);
            }
        }
    }, []);

    const emit = useCallback((event: string, ...args: any[]) => {
        if (socketRef.current?.connected) {
            socketRef.current.emit(event, ...args);
        } else {
            console.error("Socket is not connected, cannot emit", event);
        }
    }, []);

    const handleConnect = useCallback(() => {
        setIsConnected(true);
        setIsConnecting(false);
        setIsError(false);
        setError(null);
    }, []);

    const handleDisconnect = useCallback(() => {
        setIsConnected(false);
        setIsConnecting(false);
    }, []);

    const handleConnectError = useCallback((err: Error) => {
        setIsConnected(false);
        setIsConnecting(false);
        setIsError(true);
        setError(err);
        console.error("Socket connection error:", err.message);
    }, []);

    const doConnect = useCallback(() => {
        if (socketRef.current && !socketRef.current.connected) {
            setIsConnecting(true);
            connectSocket(socketRef.current);
        }
    }, []);

    const doDisconnect = useCallback(() => {
        if (socketRef.current) {
            disconnectSocket(socketRef.current);
        }
    }, []);

    useEffect(() => {
        if (!isAuthenticated || !data?.accessToken) return;

        const socket = createSocketClient(data.accessToken);
        socketRef.current = socket;

        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);
        socket.on("connect_error", handleConnectError);

        setIsConnecting(true);
        connectSocket(socket);

        return () => {
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
            socket.off("connect_error", handleConnectError);
            disconnectSocket(socket);
            socketRef.current = null;
            setIsConnected(false);
            setIsConnecting(false);
        };
    }, [isAuthenticated, data?.accessToken]);

    useEffect(() => {
        if (!isConnected) return;
        setClientContext({
            socket: socketRef.current,
            isConnected,
            isConnecting,
            isError,
            error,
            on,
            off,
            emit,
            connect: doConnect,
            disconnect: doDisconnect,
        });
    }, [isConnected, isConnecting, isError, error, on, off, emit, doConnect, doDisconnect, setClientContext]);

    return {
        socket: socketRef.current,
        isConnected,
        isConnecting,
        isError,
        error,
        on,
        off,
        emit,
        connect: doConnect,
        disconnect: doDisconnect,
    };
};

export default useSocketIOClient;
