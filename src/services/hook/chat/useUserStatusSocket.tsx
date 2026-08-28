import useUserQueryCache from "@/api/queries/useUserQueryCache.tsx";
import {StatusType, UserRepresentation} from "@/api/schemas/user";
import {useStompStore} from "@/services/store/zustand.js";
import {useCallback, useEffect} from "react";
import {Frame} from "stompjs";

/**
 * Custom hook for managing user online/offline presence via WebSocket.
 * 
 * This hook establishes WebSocket subscriptions for:
 * - Sending online/offline status updates
 * - Fetching the current online users list
 * - Receiving real-time user presence broadcasts
 * 
 * @returns {{ 
 *     setOnlineStatus: (status: StatusType) => void,
 *     fetchOnlineUsers: () => void,
 *     isClientConnected: boolean 
 * }} - Methods for managing user presence and connection status
 */
export const useUserStatusSocket = (): {
    setOnlineStatus: (status: StatusType) => void;
    fetchOnlineUsers: () => void;
    isClientConnected: boolean;
} => {
    const { getSignedUser } = useUserQueryCache();
    const user = getSignedUser();
    const { clientContext } = useStompStore();
    const { subscribe, sendMessage, isClientConnected } = clientContext;

    /**
     * Sends user's online status to the server.
     * 
     * @param {StatusType} status - The status to set (ONLINE or OFFLINE)
     */
    const setOnlineStatus = useCallback((status: StatusType) => {
        if (!sendMessage || !user) return;
        
        const userRep: UserRepresentation = {
            email: user.email,
            firstname: "",
            lastname: "",
            statusType: status,
            username: user.username,
        };
        
        sendMessage("/app/user/setOnlineStatus", userRep);
    }, [sendMessage, user]);

    /**
     * Requests the current list of online users from the server.
     */
    const fetchOnlineUsers = useCallback(() => {
        if (!sendMessage) return;
        sendMessage("/app/user/onlineUsers", {});
    }, [sendMessage]);

    /**
     * Handles incoming user presence broadcasts.
     * 
     * @param {Frame} message - The Stomp.js frame containing the UserRepresentation
     */
    const onSubscribe = useCallback((message: Frame) => {
        try {
            const userRep: UserRepresentation = JSON.parse(message.body);
            console.log("Received user presence update:", userRep);
            // TODO: Dispatch to presence store/zustand when implemented
            // usePresenceStore.getState().updateUserStatus(userRep);
        } catch (error) {
            console.error("Failed to parse user presence message:", error);
        }
    }, []);

    /**
     * Sets up presence-related subscriptions when the client is connected.
     */
    const setup = useCallback(() => {
        if (!isClientConnected || !user || !subscribe) return;
        
        // Subscribe to personal presence broadcasts
        subscribe(`/user/${user.id}/public`, onSubscribe);
        
        // Request current online users list
        fetchOnlineUsers();
    }, [isClientConnected, user, subscribe, fetchOnlineUsers, onSubscribe]);

    // Auto-setup when connection state changes
    useEffect(() => {
        if (isClientConnected) {
            // Set initial status to ONLINE
            setOnlineStatus(StatusType.ONLINE);
            setup();
        }
    }, [isClientConnected, setOnlineStatus, setup]);

    // Set status to OFFLINE on disconnect (cleanup)
    useEffect(() => {
        return () => {
            if (user && sendMessage) {
                setOnlineStatus(StatusType.OFFLINE);
            }
        };
    }, [user, sendMessage, setOnlineStatus]);

    return {
        setOnlineStatus,
        fetchOnlineUsers,
        isClientConnected,
    };
};

export default useUserStatusSocket;