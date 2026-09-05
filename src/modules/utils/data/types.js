/**
 * @typedef {Object} DataUtils
 * @property {function(object, string): boolean} isMatchingEntity
 * @property {function(object, string|number): boolean} isNotMatchingById
 * @property {function(object, string|number): boolean} isMatchingById
 * @property {function(object, string|number): object} filterPageContentById
 * @property {function(object, string|number): boolean} isPageIncludesEntity
 * @property {function(object, number): boolean} isPageMatchesByNumber
 * @property {function(object, string|number, function, function, object=): object} transformInfinetePages
 * @property {function(object, string|number): object} setEntityContentSeen
 * @property {function(object, string|number, object=): object} updateEntityContent
 * @property {function(object, object, function): object} pushToPageContent
 * @property {function(*, *): boolean} deepEqual
 * @property {function(*, *): boolean} shallowEqual
 * @property {function(object, object): object} mergeDeep
 * @property {function(string, string): string} formatPhotoData
 * @property {function(Object=): DataUtils} createMock
 */