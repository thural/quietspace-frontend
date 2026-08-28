import { isPageIncludesEntity, pushToPageContent, setEntityContentSeen, transformInfinetePages } from "@/utils/dataUtils";
import { getQueryData, setQueryData } from "@/core/queryCache";


export const handleReceivedNotifcation = (notification) => {
    const data = getQueryData(['notifications']);
    const lastPageNumber = data.pages[0]?.page.number;
    const predicate = (page) => page.page.number === lastPageNumber;
    setQueryData(['notifications'], pushToPageContent(data, notification, predicate));
};

export const handleSeenNotification = (event) => {
    const data = getQueryData(['notifications']);
    setQueryData(['notifications'], transformInfinetePages(data, event.notificationId, isPageIncludesEntity, setEntityContentSeen));
};

export const getNotificationsCache = () => {
    return getQueryData(["notifications"]);
}
