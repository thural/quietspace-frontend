/**
 * Retrieves the corresponding enum value from a string representation.
 * @param {object} enumType - The enum object to search
 * @param {string} stringValue - The string key to look up
 * @returns {*} The enum value
 * @throws {Error} If the enum value is not present
 */
export const getEnumValueFromString = (enumType, stringValue) => {
    const enumKeys = Object.keys(enumType);
    const enumValues = Object.values(enumType);

    const index = enumKeys.indexOf(stringValue);
    if (index !== -1) {
        return enumValues[index];
    } else {
        throw new Error("enum value is not present");
    }
}
