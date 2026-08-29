import {format} from 'date-fns';

/**
 * Checks if a given date string has expired compared to the current date.
 * @param {string} dateStr - The date string to check
 * @returns {boolean} True if the date has expired
 */
export const isDateExpired = (dateStr) => {
    const inputDate = new Date(dateStr);
    const currentDate = new Date();
    return inputDate < currentDate;
}

/**
 * Gets the current date and time adjusted by a specified offset.
 * @param {number} [offset=0] - The offset in milliseconds
 * @returns {string} The formatted offset date-time string
 */
export const getOffsetDateTime = (offset = 0) => {
    const offsetDateTime = offset + +new Date();
    return format(offsetDateTime, "yyyy-MM-dd'T'HH:mm:ssXXX");
}
