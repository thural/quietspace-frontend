import {DataUtils} from "@/modules/utils/data";
import {getQueryData, setQueryData} from "@/core/queryCache";


export const handleReceivedNotifcation = (notification) => {
    const data = getQueryData(['notifications']);
    const lastPageNumber = data.pages[0]?.page.number;
    const predicate = (page) => page.page.number === lastPageNumber;
    setQueryData(['notifications'], DataUtils.pushToPageContent(data, notification, predicate));
};

export const handleSeenNotification = (event) => {
    const data = getQueryData(['notifications']);
    setQueryData(['notifications'], DataUtils.transformInfinetePages(data, event.notificationId, DataUtils.isPageIncludesEntity, DataUtils.setEntityContentSeen));
};

export const getNotificationsCache = () => {
    return getQueryData(["notifications"]);
}
