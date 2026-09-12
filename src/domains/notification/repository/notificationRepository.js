import { getQueryData, setQueryData } from "@/modules/cache";
import { DataUtils } from "@/modules/utils/data";
import { DEFAULT_PAGE_SIZE } from "@/constants/params";

export class NotificationRepository {
  #keys = {
    list: ["notifications"],
  };

  getCachedNotifications() {
    return getQueryData(this.#keys.list);
  }

  setNotifications(data) {
    setQueryData(this.#keys.list, data);
  }

  insertNotification(notification) {
    const data = getQueryData(this.#keys.list);

    if (data !== undefined) {
      const lastPageNumber = data.pages[0]?.page?.number;
      const predicate = (page) => page.page.number === lastPageNumber;
      setQueryData(this.#keys.list, DataUtils.pushToPageContent(data, notification, predicate));
    } else {
      setQueryData(this.#keys.list, DataUtils.getInitInfinitePagesObject(DEFAULT_PAGE_SIZE, [notification]));
    }
  }

  setNotificationSeen(notificationId) {
    const data = getQueryData(this.#keys.list);
    if (data) {
      setQueryData(
        this.#keys.list,
        DataUtils.transformInfinitePages(
          data,
          notificationId,
          DataUtils.isPageIncludesEntity,
          DataUtils.setEntityContentSeen
        )
      );
    }
  }

  removeNotification(notificationId) {
    const data = getQueryData(this.#keys.list);
    if (data) {
      setQueryData(
        this.#keys.list,
        DataUtils.transformInfinitePages(
          data,
          notificationId,
          DataUtils.isPageIncludesEntity,
          DataUtils.filterPageContentById
        )
      );
    }
  }
}

export const notificationRepository = new NotificationRepository();