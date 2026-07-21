import { NOTIFICATION_PATH } from "../../constants/apiPath";
import apiClient from "../client";
import { JwtToken, ResId } from "../schemas/common";
import { NotificationResponse, NotificationPage } from "../schemas/notification";
import { ReactionType } from "../schemas/reaction";


export const fetchNotifications = async (token: JwtToken, pageParams?: string | undefined): Promise<NotificationPage> => (
    await apiClient.get(NOTIFICATION_PATH + (pageParams || ""))
);

export const fetchNotificationsByType = async (type: ReactionType, token: JwtToken, pageParams: string): Promise<NotificationPage> => (
    await apiClient.get(NOTIFICATION_PATH + `/type/${type}` + (pageParams || ""))
);

export const fetchCountOfPendingNotifications = async (token: JwtToken): Promise<number> => (
    await apiClient.get(NOTIFICATION_PATH + "/count-pending")
);

export const fetchSeenNotification = async (contentId: ResId, token: JwtToken): Promise<NotificationResponse> => (
    await apiClient.post(NOTIFICATION_PATH + `/seen/${contentId}`)
);

export const fetchProcessNotification = async (type: string, contentId: ResId, token: JwtToken): Promise<any> => (
    await apiClient.post(NOTIFICATION_PATH + `/process`, null, { params: { type, contentId } })
);

export const fetchProcessReactionNotification = async (type: string, contentId: ResId, token: JwtToken): Promise<any> => (
    await apiClient.post(NOTIFICATION_PATH + `/process-reaction`, null, { params: { type, contentId } })
);