import {Page} from "@/api/schemas/common";

/**
 * @typedef {{ id: string|number }} HasId
 * @typedef {function(object, string|number): boolean} PagePredicate
 * @typedef {function(object, string|number, object?): object} PageTransformer
 */

/**
 * Checks if the given entity matches the specified entity ID.
 * @param {object} entity - The entity to check
 * @param {string} entityId - The entity ID to match
 * @returns {boolean} True if the entity matches
 */
export const isMatchingEntity = (entity, entityId) => {
    return entity.id === entityId;
};

/**
 * Checks if the given entity does not match the specified entity ID.
 * @param {object} entity - The entity to check
 * @param {string|number} entityId - The entity ID
 * @returns {boolean} True if the entity does not match
 */
export const isNotMatchingById = (entity, entityId) => {
    return entity.id !== entityId;
};

/**
 * Checks if the given entity matches the specified entity ID.
 * @param {object} entity - The entity to check
 * @param {string|number} entityId - The entity ID to match
 * @returns {boolean} True if the entity matches
 */
export const isMatchingById = (entity, entityId) => {
    return entity.id === entityId;
};

/**
 * Filters the page content by removing the entity with the specified ID.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to remove
 * @returns {object} A new page with the entity removed
 */
export const filterPageContentById = (page, entityId) => {
    return { ...page, content: page.content.filter(entity => isNotMatchingById(entity, entityId)) };
};

/**
 * Checks if the page includes an entity with the specified ID.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to find
 * @returns {boolean} True if the page includes the entity
 */
export const isPageIncludesEntity = (page, entityId) => {
    return page.content.some(entity => entity.id === entityId);
};

/**
 * Checks if the page number matches the specified number.
 * @param {object} page - The page object
 * @param {number} number - The page number to match
 * @returns {boolean} True if the page numbers match
 */
export const isPageMatchesByNumber = (page, number) => {
    return page.page.number === number;
};

/**
 * Transforms infinite pages by applying a transformer function to a specific page.
 * @param {object} data - The infinite data object with pages array
 * @param {string|number} entityId - The entity ID to find
 * @param {PagePredicate} pagePredicate - Function to find the target page
 * @param {PageTransformer} transformer - Function to transform the page
 * @param {object} [entity] - Optional entity to pass to the transformer
 * @returns {object} A new infinite data object with the transformed page
 * @throws {Error} If the page is not found
 */
export const transformInfinetePages = (data, entityId, pagePredicate, transformer, entity) => {
    const pageIndex = data.pages.findIndex(page => pagePredicate(page, entityId));

    if (pageIndex === -1) throw new Error("page not found");

    const updatedPages = data.pages.map((page, index) =>
        index === pageIndex ?
            transformer(page, entityId, entity) : page
    );

    return { ...data, pages: updatedPages };
};

/**
 * Marks the content of a specific entity as seen.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to mark as seen
 * @returns {object} A new page with the entity's isSeen set to true
 */
export const setEntityContentSeen = (page, entityId) => ({
    ...page,
    content: page.content.map(entity => {
        if (entity.id !== entityId) return entity;
        return { ...entity, isSeen: true };
    })
});

/**
 * Updates the content of a specific entity in the page.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to update
 * @param {object} [entity] - The new entity data
 * @returns {object} A new page with the updated entity
 */
export const updateEntityContent = (page, entityId, entity) => ({
    ...page,
    content: page.content.map((foundEntity) =>
        foundEntity.id !== entityId ? foundEntity : (entity ?? foundEntity)
    ),
});

/**
 * Pushes a new entity to the content of the specified page.
 * @param {object} data - The infinite data object
 * @param {object} entity - The entity to push
 * @param {function} pagePredicate - Function to find the target page
 * @returns {object} A new infinite data object with the entity added
 * @throws {Error} If the page is not found
 */
export const pushToPageContent = (data, entity, pagePredicate) => {
    const pageIndex = data.pages.findIndex(pagePredicate);

    if (pageIndex === -1) throw new Error("page not found");

    const updatedPages = data.pages.map((page, index) =>
        index === pageIndex
            ? { ...page, content: [entity, ...page.content] }
            : page
    );

    return { ...data, pages: updatedPages };
};

/**
 * Formats photo data into a base64 encoded string for display.
 * @param {string} type - The MIME type (e.g., "image/png")
 * @param {string} data - The base64 encoded data
 * @returns {string} The formatted data URL
 */
export const formatPhotoData = (type, data) => `data:${type};base64,${data}`;
