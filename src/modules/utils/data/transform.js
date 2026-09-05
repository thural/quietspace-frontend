/**
 * Checks if the given entity matches the specified entity ID.
 * @param {object} entity - The entity to check
 * @param {string} entityId - The entity ID to match
 * @returns {boolean} True if the entity matches
 */
export function isMatchingEntity(entity, entityId) {
  return entity.id === entityId;
}

/**
 * Checks if the given entity does not match the specified entity ID.
 * @param {object} entity - The entity to check
 * @param {string|number} entityId - The entity ID
 * @returns {boolean} True if the entity does not match
 */
export function isNotMatchingById(entity, entityId) {
  return entity.id !== entityId;
}

/**
 * Checks if the given entity matches the specified entity ID.
 * @param {object} entity - The entity to check
 * @param {string|number} entityId - The entity ID to match
 * @returns {boolean} True if the entity matches
 */
export function isMatchingById(entity, entityId) {
  return entity.id === entityId;
}

/**
 * Filters the page content by removing the entity with the specified ID.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to remove
 * @returns {object} A new page with the entity removed
 */
export function filterPageContentById(page, entityId) {
  return { ...page, content: page.content.filter(entity => isNotMatchingById(entity, entityId)) };
}

/**
 * Checks if the page includes an entity with the specified ID.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to find
 * @returns {boolean} True if the page includes the entity
 */
export function isPageIncludesEntity(page, entityId) {
  return page.content.some(entity => entity.id === entityId);
}

/**
 * Checks if the page number matches the specified number.
 * @param {object} page - The page object
 * @param {number} number - The page number to match
 * @returns {boolean} True if the page numbers match
 */
export function isPageMatchesByNumber(page, number) {
  return page.page.number === number;
}