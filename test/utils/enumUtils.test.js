import {getEnumValueFromString} from '@/modules/utils/enum';

const SampleEnum = Object.freeze({
    First: 'FIRST',
    Second: 'SECOND',
    Third: 'THIRD'
});

describe('enumUtils', () => {
    describe('getEnumValueFromString', () => {
        it('should return the correct enum value for a valid string key', () => {
            expect(getEnumValueFromString(SampleEnum, 'First')).toBe(SampleEnum.First);
            expect(getEnumValueFromString(SampleEnum, 'Second')).toBe(SampleEnum.Second);
            expect(getEnumValueFromString(SampleEnum, 'Third')).toBe(SampleEnum.Third);
        });

        it('should throw an error for an invalid string key', () => {
            expect(() => getEnumValueFromString(SampleEnum, 'Fourth')).toThrow("enum value is not present");
        });

        it('should throw an error for an empty string', () => {
            expect(() => getEnumValueFromString(SampleEnum, '')).toThrow("enum value is not present");
        });
    });
});
