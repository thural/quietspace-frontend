import { buildPageParams } from "@/utils/fetchUtils";
import { fetchCountOfPendingNotifications, fetchNotifications } from "@/api/requests/notificationRequests";
import { useAuthStore } from "../store/zustand";
import { setQueryData } from "@/core/queryCache";


export const getNotifications = async (pageParam = 0) => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return;

    try {
        const pageParams = buildPageParams(pageParam, 9);
        const data = await fetchNotifications(pageParams);
        return data;
    } catch (error) {
        console.log("error fetching notifications:", error.message);
    }
};

export const countPendingNotifications = async () => {
    try {
        const data = await fetchCountOfPendingNotifications();
        console.log("fetched notification count:", data);
        return data;
    } catch (error) {
        console.log("error on fetching notification count: ", error.message);
    }
};
