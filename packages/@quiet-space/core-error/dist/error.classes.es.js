import { E as f, b as n, a as c } from "./ErrorEnums-ChpNRZEc.mjs";
function C() {
  return "error_" + Date.now().toString(36) + "_" + Math.random().toString(36).substr(2, 9);
}
class M extends Error {
  /**
   * Create a new BaseError
   * 
   * @param message - Error message
   * @param code - Error code
   * @param category - Error category
   * @param severity - Error severity
   * @param recoverable - Whether error is recoverable
   * @param recoveryStrategy - Recovery strategy
   * @param userMessage - User-friendly message
   * @param suggestedActions - Suggested recovery actions
   * @param metadata - Additional metadata
   * @param cause - Original error
   * @param context - Error context
   */
  constructor(e, t, s, r, i, a, o, d = [], h = {}, g, l) {
    super(e), this.id = C(), this.code = t, this.category = s, this.severity = r, this.recoverable = i, this.recoveryStrategy = a, this.userMessage = o || e, this.suggestedActions = d, this.timestamp = /* @__PURE__ */ new Date(), this.metadata = { ...h }, g && (this.cause = g), l && (this.context = l), this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
  /**
   * Convert error to JSON representation
   * 
   * @returns JSON-serializable error object
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      message: this.message,
      code: this.code,
      category: this.category,
      severity: this.severity,
      recoverable: this.recoverable,
      recoveryStrategy: this.recoveryStrategy,
      userMessage: this.userMessage,
      suggestedActions: this.suggestedActions,
      timestamp: this.timestamp.toISOString(),
      metadata: this.metadata,
      cause: this.cause ? {
        name: this.cause.name,
        message: this.cause.message,
        stack: this.cause.stack
      } : void 0,
      context: this.context,
      stack: this.stack
    };
  }
  /**
   * Get a summary of the error
   * 
   * @returns Error summary string
   */
  getSummary() {
    return `[${this.category.toUpperCase()}] ${this.code}: ${this.userMessage}`;
  }
  /**
   * Check if error matches specific criteria
   * 
   * @param criteria - Criteria to match
   * @returns True if error matches criteria
   */
  matches(e) {
    return !(e.category && this.category !== e.category || e.severity && this.severity !== e.severity || e.code && this.code !== e.code || e.recoverable !== void 0 && this.recoverable !== e.recoverable || e.recoveryStrategy && this.recoveryStrategy !== e.recoveryStrategy);
  }
  /**
   * Update error metadata
   * 
   * @param metadata - New metadata to merge
   */
  updateMetadata(e) {
    Object.assign(this.metadata, e);
  }
  /**
   * Add suggested action
   * 
   * @param action - Action to add
   */
  addSuggestedAction(e) {
    this.suggestedActions.includes(e) || this.suggestedActions.push(e);
  }
  /**
   * Remove suggested action
   * 
   * @param action - Action to remove
   */
  removeSuggestedAction(e) {
    const t = this.suggestedActions.indexOf(e);
    t > -1 && this.suggestedActions.splice(t, 1);
  }
  /**
   * Get error age in milliseconds
   * 
   * @returns Age in milliseconds
   */
  getAge() {
    return Date.now() - this.timestamp.getTime();
  }
  /**
   * Check if error is stale (older than specified duration)
   * 
   * @param maxAge - Maximum age in milliseconds
   * @returns True if error is stale
   */
  isStale(e) {
    return this.getAge() > e;
  }
  /**
   * Create a copy of this error with optional modifications
   * 
   * @param modifications - Modifications to apply
   * @returns New error instance
   */
  copy(e) {
    const t = this.constructor;
    return new t(
      e?.message || this.message,
      e?.code || this.code,
      this.category,
      e?.severity || this.severity,
      e?.recoverable !== void 0 ? e.recoverable : this.recoverable,
      e?.recoveryStrategy || this.recoveryStrategy,
      e?.userMessage || this.userMessage,
      e?.suggestedActions || this.suggestedActions,
      e?.metadata || { ...this.metadata },
      this.cause,
      e?.context || this.context
    );
  }
  /**
   * Static method to create error from plain Error object
   * 
   * @param error - Plain Error object
   * @param category - Error category
   * @param severity - Error severity
   * @param context - Error context
   * @returns BaseError instance
   */
  static fromError(e, t = f.UNKNOWN, s = n.MEDIUM, r) {
    return new x(e.message, "GENERIC_ERROR", t, s, !0, c.MANUAL, e.message, [], {}, e, r);
  }
  /**
   * Static method to validate error object
   * 
   * @param error - Error to validate
   * @returns True if valid error object
   */
  static isValidError(e) {
    return e && typeof e == "object" && typeof e.id == "string" && typeof e.message == "string" && typeof e.code == "string" && typeof e.category == "string" && typeof e.severity == "string" && typeof e.recoverable == "boolean" && typeof e.recoveryStrategy == "string" && typeof e.userMessage == "string" && Array.isArray(e.suggestedActions) && e.timestamp instanceof Date && typeof e.metadata == "object";
  }
}
class x extends M {
  constructor(e, t = "GENERIC_ERROR", s = f.UNKNOWN, r = n.MEDIUM, i = !0, a = c.MANUAL, o, d = [], h = {}, g, l) {
    super(
      e,
      t,
      s,
      r,
      i,
      a,
      o,
      d,
      h,
      g,
      l
    );
  }
}
class m extends M {
  constructor(e, t = "NETWORK_ERROR", s, r, i, a = 0, o = {}) {
    const {
      severity: d = n.MEDIUM,
      recoverable: h = !0,
      recoveryStrategy: g = c.DELAYED,
      userMessage: l,
      suggestedActions: p = [],
      metadata: E = {},
      cause: v,
      context: y
    } = o;
    super(
      e,
      t,
      f.NETWORK,
      d,
      h,
      g,
      l || "Network connection issue detected",
      p,
      { ...E, statusCode: s, endpoint: r, timeout: i, retryCount: a },
      v,
      y
    ), this.statusCode = s, this.endpoint = r, this.timeout = i, this.retryCount = a;
  }
  /**
   * Check if error is a client error (4xx)
   */
  isClientError() {
    return this.statusCode !== void 0 && this.statusCode >= 400 && this.statusCode < 500;
  }
  /**
   * Check if error is a server error (5xx)
   */
  isServerError() {
    return this.statusCode !== void 0 && this.statusCode >= 500;
  }
  /**
   * Check if error is a timeout error
   */
  isTimeoutError() {
    return this.code === "NETWORK_TIMEOUT" || this.timeout !== void 0;
  }
  /**
   * Get retry delay based on error type and retry count
   */
  getRetryDelay() {
    return this.timeout ? Math.min(this.timeout * 2, 3e4) : this.statusCode === 429 ? Math.min(1e3 * Math.pow(2, this.retryCount || 0), 6e4) : Math.min(1e3 * Math.pow(2, this.retryCount || 0), 1e4);
  }
}
class N extends m {
  constructor(e = "Failed to refresh authentication token", t = {}) {
    const { statusCode: s = 401, endpoint: r, originalError: i, context: a } = t;
    super(
      e,
      "TOKEN_REFRESH_ERROR",
      s,
      r,
      void 0,
      0,
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Your session has expired. Please log in again.",
        suggestedActions: [
          "Log in again",
          "Check your internet connection",
          "Contact support if issue persists"
        ],
        metadata: { originalError: i?.message },
        cause: i,
        context: a
      }
    );
  }
}
class O extends m {
  constructor(e = "Network request timed out", t = 3e4, s = {}) {
    const { endpoint: r, retryCount: i = 0, context: a, cause: o } = s;
    super(
      e,
      "NETWORK_TIMEOUT",
      408,
      r,
      t,
      i,
      {
        severity: n.MEDIUM,
        recoverable: !0,
        recoveryStrategy: c.DELAYED,
        userMessage: "Request timed out. Please check your connection and try again.",
        suggestedActions: [
          "Check your internet connection",
          "Try again",
          "Contact support if issue persists"
        ],
        context: a,
        cause: o
      }
    );
  }
}
class T extends m {
  constructor(e = "Authentication failed", t, s = {}) {
    const { statusCode: r = 401, endpoint: i, cause: a, context: o } = s;
    super(
      e,
      "AUTHENTICATION_ERROR",
      r,
      i,
      void 0,
      0,
      {
        severity: n.HIGH,
        recoverable: !1,
        recoveryStrategy: c.MANUAL,
        userMessage: "Authentication failed. Please check your credentials.",
        suggestedActions: [
          "Check your login credentials",
          "Try logging in again",
          "Contact support if issue persists"
        ],
        metadata: { authType: t },
        cause: a,
        context: o
      }
    ), this.authType = t;
  }
}
class b extends m {
  constructor(e = "Too many requests", t, s = {}) {
    const { endpoint: r, cause: i, context: a } = s;
    super(
      e,
      "RATE_LIMIT_ERROR",
      429,
      r,
      void 0,
      0,
      {
        severity: n.MEDIUM,
        recoverable: !0,
        recoveryStrategy: c.DELAYED,
        userMessage: "Too many requests. Please wait a moment and try again.",
        suggestedActions: [
          "Wait a moment before trying again",
          "Reduce request frequency",
          "Contact support if issue persists"
        ],
        metadata: { retryAfter: t },
        cause: i,
        context: a
      }
    ), this.retryAfter = t;
  }
  /**
   * Get retry delay based on retry-after header
   */
  getRetryDelay() {
    return this.retryAfter ? this.retryAfter * 1e3 : super.getRetryDelay();
  }
}
class U extends m {
  constructor(e = "Network connection failed", t, s = {}) {
    const { cause: r, context: i } = s;
    super(
      e,
      "NETWORK_CONNECTION_ERROR",
      void 0,
      t,
      void 0,
      0,
      {
        severity: n.MEDIUM,
        recoverable: !0,
        recoveryStrategy: c.DELAYED,
        userMessage: "Network connection failed. Please check your internet connection.",
        suggestedActions: [
          "Check your internet connection",
          "Try refreshing the page",
          "Contact support if issue persists"
        ],
        cause: r,
        context: i
      }
    );
  }
}
class D extends m {
  constructor(e = "Invalid request", t, s = {}) {
    const { endpoint: r, cause: i, context: a } = s;
    super(
      e,
      "BAD_REQUEST_ERROR",
      400,
      r,
      void 0,
      0,
      {
        severity: n.LOW,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Invalid request. Please check your input and try again.",
        suggestedActions: [
          "Check your input data",
          "Ensure all required fields are filled",
          "Follow the specified format"
        ],
        metadata: { validationErrors: t },
        cause: i,
        context: a
      }
    ), this.validationErrors = t;
  }
}
class k extends m {
  constructor(e = "Server error occurred", t, s = {}) {
    const { statusCode: r = 500, endpoint: i, cause: a, context: o } = s;
    super(
      e,
      "SERVER_ERROR",
      r,
      i,
      void 0,
      0,
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.DELAYED,
        userMessage: "Server error occurred. Please try again later.",
        suggestedActions: [
          "Try again later",
          "Contact support if issue persists",
          "Check server status"
        ],
        metadata: { serverCode: t },
        cause: a,
        context: o
      }
    ), this.serverCode = t;
  }
}
class S extends M {
  constructor(e, t = "VALIDATION_ERROR", s, r, i, a = {}) {
    const {
      severity: o = n.LOW,
      recoverable: d = !0,
      recoveryStrategy: h = c.MANUAL,
      userMessage: g,
      suggestedActions: l = [],
      metadata: p = {},
      cause: E,
      context: v,
      validationErrors: y
    } = a;
    super(
      e,
      t,
      f.VALIDATION,
      o,
      d,
      h,
      g || "Invalid data provided",
      l,
      { ...p, field: s, value: r, validationRule: i, validationErrors: y },
      E,
      v
    ), this.field = s, this.value = r, this.validationRule = i, this.validationErrors = y;
  }
  /**
   * Check if error is for a specific field
   */
  isForField(e) {
    return this.field === e || this.validationErrors?.some((t) => t.field === e) || !1;
  }
  /**
   * Get validation errors for a specific field
   */
  getErrorsForField(e) {
    return this.validationErrors ? this.validationErrors.filter((t) => t.field === e) : [];
  }
  /**
   * Get all field names with validation errors
   */
  getErrorFields() {
    return this.validationErrors ? Array.from(new Set(this.validationErrors.map((e) => e.field))) : [];
  }
  /**
   * Check if error has multiple validation errors
   */
  hasMultipleErrors() {
    return this.validationErrors !== void 0 && this.validationErrors.length > 1;
  }
  /**
   * Get total number of validation errors
   */
  getErrorCount() {
    return this.validationErrors ? this.validationErrors.length : 1;
  }
}
class L extends S {
  constructor(e, t, s = {}) {
    const { cause: r, context: i } = s;
    super(
      `Required field '${e}' is missing`,
      "REQUIRED_FIELD_ERROR",
      e,
      t,
      "required",
      {
        severity: n.LOW,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: `The ${e} field is required`,
        suggestedActions: [
          `Enter a value for ${e}`,
          "Check if the field was accidentally left empty",
          "Ensure all required fields are filled"
        ],
        cause: r,
        context: i
      }
    );
  }
}
class _ extends S {
  constructor(e, t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      `Invalid format for field '${e}'. Expected: ${s}`,
      "INVALID_FORMAT_ERROR",
      e,
      t,
      "format",
      {
        severity: n.LOW,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: `The ${e} field has an invalid format`,
        suggestedActions: [
          `Ensure ${e} follows the ${s} format`,
          "Check the format requirements",
          "Use the provided format example"
        ],
        metadata: { expectedFormat: s, actualFormat: r },
        cause: a,
        context: o
      }
    ), this.expectedFormat = s, this.actualFormat = r;
  }
}
class w extends S {
  constructor(e, t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    let d = `Value for field '${e}' is out of range`;
    s !== void 0 && r !== void 0 ? d += `. Expected between ${s} and ${r}` : s !== void 0 ? d += `. Expected minimum ${s}` : r !== void 0 && (d += `. Expected maximum ${r}`), super(
      d,
      "RANGE_ERROR",
      e,
      t,
      "range",
      {
        severity: n.LOW,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: `The ${e} value is outside the allowed range`,
        suggestedActions: [
          "Enter a value within the allowed range",
          "Check the minimum and maximum requirements",
          "Use a valid value"
        ],
        metadata: { min: s, max: r, actualValue: t },
        cause: a,
        context: o
      }
    ), this.min = s, this.max = r, this.actualValue = t;
  }
  /**
   * Check if value is too small
   */
  isTooSmall() {
    return this.min !== void 0 && this.actualValue !== void 0 && this.actualValue < this.min;
  }
  /**
   * Check if value is too large
   */
  isTooLarge() {
    return this.max !== void 0 && this.actualValue !== void 0 && this.actualValue > this.max;
  }
}
class H extends S {
  constructor(e, t, s, r, i = {}) {
    const { cause: a, context: o } = i, d = t ? t.length : 0;
    let h = `Length of field '${e}' is invalid`;
    s !== void 0 && r !== void 0 ? h += `. Expected between ${s} and ${r} characters` : s !== void 0 ? h += `. Expected minimum ${s} characters` : r !== void 0 && (h += `. Expected maximum ${r} characters`), super(
      h,
      "LENGTH_ERROR",
      e,
      t,
      "length",
      {
        severity: n.LOW,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: `The ${e} length is not within the allowed limits`,
        suggestedActions: [
          "Adjust the text length",
          "Check the minimum and maximum length requirements",
          "Use a text of appropriate length"
        ],
        metadata: { minLength: s, maxLength: r, actualLength: d },
        cause: a,
        context: o
      }
    ), this.minLength = s, this.maxLength = r, this.actualLength = d;
  }
  /**
   * Check if value is too short
   */
  isTooShort() {
    return this.minLength !== void 0 && this.actualLength !== void 0 && this.actualLength < this.minLength;
  }
  /**
   * Check if value is too long
   */
  isTooLong() {
    return this.maxLength !== void 0 && this.actualLength !== void 0 && this.actualLength > this.maxLength;
  }
}
class A extends M {
  constructor(e, t = "AUTHENTICATION_ERROR", s, r = {}) {
    const {
      severity: i = n.HIGH,
      recoverable: a = !0,
      recoveryStrategy: o = c.MANUAL,
      userMessage: d,
      suggestedActions: h = [],
      metadata: g = {},
      cause: l,
      context: p,
      authProvider: E,
      userId: v,
      sessionId: y
    } = r;
    super(
      e,
      t,
      f.AUTHENTICATION,
      i,
      a,
      o,
      d || "Authentication failed",
      h,
      { ...g, authType: s, authProvider: E, userId: v, sessionId: y },
      l,
      p
    ), this.authType = s, this.authProvider = E, this.userId = v, this.sessionId = y;
  }
}
class P extends A {
  constructor(e = "Invalid username or password", t, s = {}) {
    const { cause: r, context: i } = s;
    super(
      e,
      "INVALID_CREDENTIALS_ERROR",
      t,
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Invalid login credentials. Please check your username and password.",
        suggestedActions: [
          "Check your username and password",
          "Ensure caps lock is off",
          "Try resetting your password",
          "Contact support if issue persists"
        ],
        cause: r,
        context: i
      }
    );
  }
}
class q extends A {
  constructor(e = "Authentication token has expired", t, s, r = {}) {
    const { cause: i, context: a } = r;
    super(
      e,
      "TOKEN_EXPIRED_ERROR",
      t,
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Your session has expired. Please log in again.",
        suggestedActions: [
          "Log in again",
          "Refresh the page",
          "Check if you need to update your password"
        ],
        metadata: { tokenType: t, expiresAt: s },
        cause: i,
        context: a
      }
    ), this.tokenType = t, this.expiresAt = s;
  }
}
class $ extends A {
  constructor(e = "Invalid authentication token", t, s, r = {}) {
    const { cause: i, context: a } = r;
    super(
      e,
      "INVALID_TOKEN_ERROR",
      t,
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Invalid authentication token. Please log in again.",
        suggestedActions: [
          "Log in again",
          "Clear browser cache and cookies",
          "Contact support if issue persists"
        ],
        metadata: { tokenType: t, tokenReason: s },
        cause: i,
        context: a
      }
    ), this.tokenType = t, this.tokenReason = s;
  }
}
class G extends A {
  constructor(e = "Account has been locked", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "ACCOUNT_LOCKED_ERROR",
      void 0,
      {
        severity: n.HIGH,
        recoverable: !1,
        recoveryStrategy: c.NONE,
        userMessage: "Your account has been locked for security reasons.",
        suggestedActions: [
          "Wait for the lock to expire",
          "Contact support",
          "Follow password reset instructions if available"
        ],
        metadata: { lockReason: t, lockUntil: s, remainingAttempts: r },
        cause: a,
        context: o
      }
    ), this.lockReason = t, this.lockUntil = s, this.remainingAttempts = r;
  }
  /**
   * Check if account is still locked
   */
  isLocked() {
    return this.lockUntil ? /* @__PURE__ */ new Date() < this.lockUntil : !0;
  }
  /**
   * Get remaining lock time in milliseconds
   */
  getRemainingLockTime() {
    if (!this.lockUntil) return 0;
    const e = this.lockUntil.getTime() - Date.now();
    return Math.max(0, e);
  }
}
class F extends A {
  constructor(e = "Permission denied", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "PERMISSION_DENIED_ERROR",
      void 0,
      {
        severity: n.HIGH,
        recoverable: !1,
        recoveryStrategy: c.NONE,
        userMessage: "You do not have permission to perform this action.",
        suggestedActions: [
          "Contact your administrator",
          "Request necessary permissions",
          "Check if you are logged in with the correct account"
        ],
        metadata: { requiredPermission: t, userPermissions: s, resource: r },
        cause: a,
        context: o
      }
    ), this.requiredPermission = t, this.userPermissions = s, this.resource = r;
  }
  /**
   * Check if user has specific permission
   */
  hasPermission(e) {
    return this.userPermissions?.includes(e) || !1;
  }
  /**
   * Get missing permissions
   */
  getMissingPermissions() {
    if (!this.requiredPermission) return [];
    const e = [this.requiredPermission];
    return this.userPermissions ? e.filter((t) => !this.userPermissions.includes(t)) : e;
  }
}
class V extends A {
  constructor(e = "Session has expired", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "SESSION_EXPIRED_ERROR",
      t,
      {
        severity: n.MEDIUM,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Your session has expired due to inactivity.",
        suggestedActions: [
          "Log in again",
          "Refresh the page",
          "Continue your work after logging in"
        ],
        metadata: { sessionType: t, lastActivity: s, maxInactivity: r },
        cause: a,
        context: o
      }
    ), this.sessionType = t, this.lastActivity = s, this.maxInactivity = r;
  }
  /**
   * Get session age in milliseconds
   */
  getSessionAge() {
    return this.lastActivity ? Date.now() - this.lastActivity.getTime() : 0;
  }
}
class R extends M {
  constructor(e, t = "SYSTEM_ERROR", s, r, i = {}) {
    const {
      severity: a = n.HIGH,
      recoverable: o = !0,
      recoveryStrategy: d = c.DELAYED,
      userMessage: h,
      suggestedActions: g = [],
      metadata: l = {},
      cause: p,
      context: E,
      systemCode: v,
      resource: y
    } = i;
    super(
      e,
      t,
      f.SYSTEM,
      a,
      o,
      d,
      h || "System error occurred",
      g,
      { ...l, component: s, operation: r, systemCode: v, resource: y },
      p,
      E
    ), this.component = s, this.operation = r, this.systemCode = v, this.resource = y;
  }
}
class Y extends R {
  constructor(e = "System memory error", t, s, r = {}) {
    const { cause: i, context: a } = r;
    super(
      e,
      "MEMORY_ERROR",
      "MemoryManager",
      "allocation",
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.AUTOMATIC,
        userMessage: "System is running low on memory",
        suggestedActions: [
          "Close unnecessary tabs",
          "Refresh the page",
          "Restart your browser",
          "Contact support if issue persists"
        ],
        metadata: { memoryUsage: t, memoryLimit: s },
        cause: i,
        context: a
      }
    ), this.memoryUsage = t, this.memoryLimit = s;
  }
  /**
   * Get memory usage percentage
   */
  getMemoryUsagePercentage() {
    return !this.memoryUsage || !this.memoryLimit ? 0 : this.memoryUsage / this.memoryLimit * 100;
  }
  /**
   * Check if memory usage is critical
   */
  isCritical() {
    return this.getMemoryUsagePercentage() > 90;
  }
}
class W extends R {
  constructor(e = "Insufficient disk space", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "DISK_SPACE_ERROR",
      "FileSystem",
      "write",
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "Not enough disk space available",
        suggestedActions: [
          "Free up disk space",
          "Clear browser cache",
          "Remove unnecessary files",
          "Contact support if issue persists"
        ],
        metadata: { availableSpace: t, requiredSpace: s, location: r },
        cause: a,
        context: o
      }
    ), this.availableSpace = t, this.requiredSpace = s, this.location = r;
  }
  /**
   * Get space shortage in bytes
   */
  getSpaceShortage() {
    return !this.availableSpace || !this.requiredSpace ? 0 : Math.max(0, this.requiredSpace - this.availableSpace);
  }
}
class K extends R {
  constructor(e = "CPU usage error", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "CPU_ERROR",
      "CPUManager",
      "processing",
      {
        severity: n.MEDIUM,
        recoverable: !0,
        recoveryStrategy: c.AUTOMATIC,
        userMessage: "System is experiencing high CPU usage",
        suggestedActions: [
          "Wait for current operations to complete",
          "Close unnecessary applications",
          "Refresh the page",
          "Contact support if issue persists"
        ],
        metadata: { cpuUsage: t, maxUsage: s, duration: r },
        cause: a,
        context: o
      }
    ), this.cpuUsage = t, this.maxUsage = s, this.duration = r;
  }
  /**
   * Check if CPU usage is critical
   */
  isCritical() {
    return !this.cpuUsage || !this.maxUsage ? !1 : this.cpuUsage / this.maxUsage > 0.9;
  }
}
class j extends R {
  constructor(e = "Database error occurred", t, s, r, i = {}) {
    const { severity: a = n.HIGH, recoverable: o = !0, cause: d, context: h } = i;
    super(
      e,
      "DATABASE_ERROR",
      "DatabaseManager",
      "query",
      {
        severity: a,
        recoverable: o,
        recoveryStrategy: c.DELAYED,
        userMessage: "Database operation failed",
        suggestedActions: [
          "Try again later",
          "Check your internet connection",
          "Contact support if issue persists"
        ],
        metadata: { database: t, query: s, connectionId: r },
        cause: d,
        context: h
      }
    ), this.database = t, this.query = s, this.connectionId = r;
  }
}
class B extends R {
  constructor(e = "File system error", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "FILE_SYSTEM_ERROR",
      "FileSystem",
      s,
      {
        severity: n.MEDIUM,
        recoverable: !0,
        recoveryStrategy: c.MANUAL,
        userMessage: "File system operation failed",
        suggestedActions: [
          "Check file permissions",
          "Ensure file exists",
          "Try a different location",
          "Contact support if issue persists"
        ],
        metadata: { filePath: t, operation: s, permissions: r },
        cause: a,
        context: o
      }
    ), this.filePath = t, this.operation = s, this.permissions = r;
  }
}
class Q extends R {
  constructor(e = "Configuration error", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "CONFIGURATION_ERROR",
      "ConfigurationManager",
      "load",
      {
        severity: n.HIGH,
        recoverable: !1,
        recoveryStrategy: c.NONE,
        userMessage: "System configuration error",
        suggestedActions: [
          "Check configuration settings",
          "Contact your administrator",
          "Restart the application",
          "Contact support if issue persists"
        ],
        metadata: { configKey: t, configValue: s, expectedType: r },
        cause: a,
        context: o
      }
    ), this.configKey = t, this.configValue = s, this.expectedType = r;
  }
}
class X extends R {
  constructor(e = "Dependency error", t, s, r, i = {}) {
    const { cause: a, context: o } = i;
    super(
      e,
      "DEPENDENCY_ERROR",
      "DependencyManager",
      "load",
      {
        severity: n.HIGH,
        recoverable: !0,
        recoveryStrategy: c.AUTOMATIC,
        userMessage: "Required system component failed to load",
        suggestedActions: [
          "Refresh the page",
          "Clear browser cache",
          "Check for updates",
          "Contact support if issue persists"
        ],
        metadata: { dependency: t, version: s, requiredVersion: r },
        cause: a,
        context: o
      }
    ), this.dependency = t, this.version = s, this.requiredVersion = r;
  }
  /**
   * Check if version mismatch exists
   */
  hasVersionMismatch() {
    return this.version !== void 0 && this.requiredVersion !== void 0 && this.version !== this.requiredVersion;
  }
}
export {
  G as AccountLockedError,
  A as AuthenticationError,
  D as BadRequestError,
  M as BaseError,
  K as CPUError,
  Q as ConfigurationError,
  j as DatabaseError,
  X as DependencyError,
  W as DiskSpaceError,
  B as FileSystemError,
  x as GenericError,
  P as InvalidCredentialsError,
  _ as InvalidFormatError,
  $ as InvalidTokenError,
  H as LengthError,
  Y as MemoryError,
  T as NetworkAuthenticationError,
  U as NetworkConnectionError,
  m as NetworkError,
  O as NetworkTimeoutError,
  F as PermissionDeniedError,
  w as RangeError,
  b as RateLimitError,
  L as RequiredFieldError,
  k as ServerError,
  V as SessionExpiredError,
  R as SystemError,
  q as TokenExpiredError,
  N as TokenRefreshError,
  S as ValidationError
};
//# sourceMappingURL=error.classes.es.js.map
