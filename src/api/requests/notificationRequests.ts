import {NOTIFICATION_PATH} from "@/constants/apiPath.ts";
import apiClient from "../client";
import {ResId} from "@/api/schemas";
import {NotificationPage, NotificationResponse} from "@/api/schemas";
import {ReactionType} from "@/api/schemas";


export const fetchNotifications = async (pageParams?: string | undefined): Promise<NotificationPage> => (
    await apiClient.get(NOTIFICATION_PATH + (pageParams || ""))
);

export const fetchNotificationsByType = async (type: ReactionType, pageParams: string): Promise<NotificationPage> => (
    await apiClient.get(NOTIFICATION_PATH + `/type/${type}` + (pageParams || ""))
);

export const fetchCountOfPendingNotifications = async (): Promise<number> => (
    await apiClient.get(NOTIFICATION_PATH + "/count-pending")
);

export const fetchSeenNotification = async (contentId: ResId): Promise<NotificationResponse> => (
    await apiClient.post(NOTIFICATION_PATH + `/seen/${contentId}`)
);

export const fetchProcessNotification = async (type: string, contentId: ResId): Promise<any> => (
    await apiClient.post(NOTIFICATION_PATH + `/process`, null, { params: { type, contentId } })
);

export const fetchProcessReactionNotification = async (type: string, contentId: ResId): Promise<any> => (
    await apiClient.post(NOTIFICATION_PATH + `/process-reaction`, null, { params: { type, contentId } })
);