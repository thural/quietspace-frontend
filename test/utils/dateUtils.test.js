import { DateUtils } from '@/modules/utils/date';
import { format } from 'date-fns';

describe('DateUtils', () => {
    describe('isDateExpired', () => {
        it('should return true if the date is in the past', () => {
            const pastDate = new Date(Date.now() - 10000).toISOString();
            expect(DateUtils.isDateExpired(pastDate)).toBe(true);
        });

        it('should return false if the date is in the future', () => {
            const futureDate = new Date(Date.now() + 10000).toISOString();
            expect(DateUtils.isDateExpired(futureDate)).toBe(false);
        });

        it('should return false if the date is in the future (using future date)', () => {
            const futureDate = new Date(Date.now() + 60000).toISOString(); // 1 minute in future
            expect(DateUtils.isDateExpired(futureDate)).toBe(false);
        });
    });

    describe('getOffsetDateTime', () => {
        it('should return the current date and time in the correct format without offset', () => {
            const currentDateTime = new Date();
            const formattedDate = format(currentDateTime, "yyyy-MM-dd'T'HH:mm:ssXXX");
            expect(DateUtils.getOffsetDateTime()).toBe(formattedDate);
        });

        it('should return the date and time with a positive offset', () => {
            const offset = 3600000;
            const offsetDateTime = new Date(Date.now() + offset);
            const formattedOffsetDate = format(offsetDateTime, "yyyy-MM-dd'T'HH:mm:ssXXX");
            expect(DateUtils.getOffsetDateTime(3600000)).toBe(formattedOffsetDate);
        });

        it('should return the date and time with a negative offset', () => {
            const offset = -3600000;
            const offsetDateTime = new Date(Date.now() + offset);
            const formattedOffsetDate = format(offsetDateTime, "yyyy-MM-dd'T'HH:mm:ssXXX");
            expect(DateUtils.getOffsetDateTime(-3600000)).toBe(formattedOffsetDate);
        });
    });
});