/**
 * @typedef {Object} ResultUtils
 * @property {function(function(): Promise<*>): Promise<{success: boolean, data?: *, error?: Error}>} toResult
 * @property {function(*=): {success: boolean, data: *}} toSuccessResult
 * @property {function(Error|string): {success: boolean, error: *}} toErrorResult
 * @property {function({success: boolean}): boolean} isSuccess
 * @property {function({success: boolean}): boolean} isError
 * @property {function({success: boolean, data: *}): *} getData
 * @property {function({success: boolean, error: *}): *} getError
 * @property {function(Object=): ResultUtils} createMock
 */
