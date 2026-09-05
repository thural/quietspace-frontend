/**
 * Transforms infinite pages by applying a transformer function to a specific page.
 * @param {object} data - The infinite data object with pages array
 * @param {string|number} entityId - The entity ID to find
 * @param {function} pagePredicate - Function to find the target page
 * @param {function} transformer - Function to transform the page
 * @param {object} [entity] - Optional entity to pass to the transformer
 * @returns {object} A new infinite data object with the transformed page
 * @throws {Error} If the page is not found
 */
export function transformInfinetePages(data, entityId, pagePredicate, transformer, entity) {
  const pageIndex = data.pages.findIndex(page => pagePredicate(page, entityId));

  if (pageIndex === -1) throw new Error("page not found");

  const updatedPages = data.pages.map((page, index) =>
    index === pageIndex ?
      transformer(page, entityId, entity) : page
  );

  return { ...data, pages: updatedPages };
}

/**
 * Marks the content of a specific entity as seen.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to mark as seen
 * @returns {object} A new page with the entity's isSeen set to true
 */
export function setEntityContentSeen(page, entityId) {
  return {
    ...page,
    content: page.content.map(entity => {
      if (entity.id !== entityId) return entity;
      return { ...entity, isSeen: true };
    })
  };
}

/**
 * Updates the content of a specific entity in the page.
 * @param {object} page - The page object
 * @param {string|number} entityId - The entity ID to update
 * @param {object} [entity] - The new entity data
 * @returns {object} A new page with the updated entity
 */
export function updateEntityContent(page, entityId, entity) {
  return {
    ...page,
    content: page.content.map((foundEntity) =>
      foundEntity.id !== entityId ? foundEntity : (entity ?? foundEntity)
    ),
  };
}

/**
 * Pushes a new entity to the content of the specified page.
 * @param {object} data - The infinite data object
 * @param {object} entity - The entity to push
 * @param {function} pagePredicate - Function to find the target page
 * @returns {object} A new infinite data object with the entity added
 * @throws {Error} If the page is not found
 */
export function pushToPageContent(data, entity, pagePredicate) {
  const pageIndex = data.pages.findIndex(pagePredicate);

  if (pageIndex === -1) throw new Error("page not found");

  const updatedPages = data.pages.map((page, index) =>
    index === pageIndex
      ? { ...page, content: [entity, ...page.content] }
      : page
  );

  return { ...data, pages: updatedPages };
}