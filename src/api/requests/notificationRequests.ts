import { NOTIFICATION_PATH } from "../../constants/apiPath";
import { getWrappedApiResponse } from "./fetchApiUtils";
import { JwtToken, ResId } from "../schemas/inferred/common";
import { CursorNotificationPage, NotificationResponse, NotificationPage } from "../schemas/inferred/notification";
import { ReactionType } from "../schemas/inferred/reaction";


export const fetchNotifications = async (token: JwtToken, pageParams?: string | undefined): Promise<CursorNotificationPage> => (
    await getWrappedApiResponse(NOTIFICATION_PATH + (pageParams || ""), 'GET', null, token)
).json();

export const fetchNotificationsByType = async (type: string, token: JwtToken, pageParams?: string | undefined): Promise<NotificationPage> => (
    await getWrappedApiResponse(NOTIFICATION_PATH + `/type/${type}` + (pageParams || ""), 'GET', null, token)
).json();

export const fetchCountOfPendingNotifications = async (token: JwtToken): Promise<number> => (
    await getWrappedApiResponse(NOTIFICATION_PATH + "/unread/count", 'GET', null, token)
).json();

export const fetchSeenNotification = async (notificationId: ResId, token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(NOTIFICATION_PATH + `/${notificationId}/read`, 'PUT', null, token)
);