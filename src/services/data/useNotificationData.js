import { notificationService } from "@/services/notification/NotificationService.js";
import { useAuthStore } from "@/modules/store/stores.js";

export const getNotifications = async (pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return;

  try {
    const result = await notificationService.getNotifications(pageParam);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error fetching notifications:", error.message);
  }
};

export const countPendingNotifications = async () => {
  try {
    const result = await notificationService.countPendingNotifications();
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error on fetching notification count: ", error.message);
  }
};