import { a as n, b as y, E as l } from "./ErrorEnums-ChpNRZEc.mjs";
class u {
  constructor(e) {
    this.errorHistory = [], this.eventListeners = /* @__PURE__ */ new Map(), this.maxHistorySize = 1e3, this.maxHistorySize = e?.maxHistorySize || 1e3, this.classificationService = e?.classificationService, this.errorStatistics = this.initializeStatistics();
  }
  /**
   * Handle an error
   */
  async handle(e, t) {
    const r = this.standardizeError(e, t);
    if (this.addToHistory(r), this.updateStatistics(r), this.emitEvent("error_occurred", r), this.classificationService)
      try {
        const s = await this.classificationService.classify(r, t);
        return {
          ...r,
          category: s.type,
          severity: s.severity,
          recoveryStrategy: s.retryStrategy,
          copy: (c = {}) => ({ ...r, ...c })
        };
      } catch (s) {
        console.warn("Error classification failed:", s);
      }
    return r;
  }
  /**
   * Classify an error
   */
  async classify(e, t) {
    const r = this.standardizeError(e, t);
    return this.classificationService ? await this.classificationService.classify(r, t) : this.fallbackClassify(e);
  }
  /**
   * Report an error
   */
  async report(e, t) {
    this.addToHistory(e), this.updateStatistics(e), this.emitEvent("error_reported", e);
    const r = this.createErrorReport(e, t);
    return console.error("Error Report:", r), Promise.resolve();
  }
  /**
   * Recover from an error
   */
  async recover(e, t) {
    const r = t?.maxRetries || 3, s = t?.timeout || 5e3;
    for (let a = 1; a <= r; a++)
      try {
        return await this.defaultRecovery(e, a, s), this.emitEvent("error_recovered", e), !0;
      } catch {
        if (this.emitEvent("error_recovery_failed", e), a === r)
          return this.emitEvent("error_statistics_updated", e), !1;
      }
    return !1;
  }
  /**
   * Get error statistics
   */
  getStatistics() {
    return {
      totalErrors: this.errorStatistics.totalErrors,
      errorsByCategory: this.errorStatistics.errorsByCategory || {},
      errorsBySeverity: this.errorStatistics.errorsBySeverity || {},
      recoverySuccessRate: this.errorStatistics.recoverySuccessRate,
      averageRecoveryTime: this.errorStatistics.averageRecoveryTime,
      mostCommonErrors: this.errorStatistics.mostCommonErrors,
      errorTrends: this.errorStatistics.errorTrends || [],
      oldestError: this.errorHistory[0] || null,
      newestError: this.errorHistory[this.errorHistory.length - 1] || null,
      // Legacy compatibility
      byCategory: this.errorStatistics.errorsByCategory || {},
      bySeverity: this.errorStatistics.errorsBySeverity || {},
      recoverable: this.errorStatistics.recoverable,
      nonRecoverable: this.errorStatistics.nonRecoverable
    };
  }
  /**
   * Clear error history
   */
  clearHistory() {
    this.errorHistory = [], this.errorStatistics = this.initializeStatistics();
  }
  /**
   * Standardize an error to IError format
   */
  standardizeError(e, t) {
    return this.isStandardError(e) ? e : {
      id: this.generateErrorId(),
      message: e.message,
      code: "UNKNOWN_ERROR",
      category: l.UNKNOWN,
      severity: y.MEDIUM,
      recoverable: !0,
      recoveryStrategy: n.MANUAL,
      userMessage: e.message,
      suggestedActions: ["Try again", "Contact support if issue persists"],
      timestamp: /* @__PURE__ */ new Date(),
      metadata: { stack: e.stack },
      cause: e,
      context: t,
      copy: (r) => ({ ...e, ...r }),
      toJSON: () => ({
        id: e.id || this.generateErrorId(),
        message: e.message,
        code: "UNKNOWN_ERROR",
        category: l.UNKNOWN,
        severity: y.MEDIUM,
        recoverable: !0,
        recoveryStrategy: n.MANUAL,
        userMessage: e.message,
        suggestedActions: ["Try again", "Contact support if issue persists"],
        timestamp: /* @__PURE__ */ new Date(),
        metadata: { stack: e.stack },
        cause: e,
        context: t
      })
    };
  }
  /**
   * Check if error is already standardized
   */
  isStandardError(e) {
    return e && typeof e.id == "string" && typeof e.message == "string" && typeof e.code == "string" && typeof e.category == "string" && typeof e.severity == "string" && typeof e.recoverable == "boolean" && typeof e.recoveryStrategy == "string" && typeof e.userMessage == "string" && Array.isArray(e.suggestedActions) && e.timestamp instanceof Date && typeof e.metadata == "object";
  }
  /**
   * Add error to history
   */
  addToHistory(e) {
    this.errorHistory.push(e), this.errorHistory.length > this.maxHistorySize && this.errorHistory.shift();
  }
  /**
   * Update error statistics
   */
  updateStatistics(e) {
    this.errorStatistics.totalErrors++, this.errorStatistics.errorsByCategory[e.category] || (this.errorStatistics.errorsByCategory[e.category] = 0), this.errorStatistics.errorsByCategory[e.category]++, this.errorStatistics.errorsBySeverity[e.severity] || (this.errorStatistics.errorsBySeverity[e.severity] = 0), this.errorStatistics.errorsBySeverity[e.severity]++, e.recoverable ? this.errorStatistics.recoverable++ : this.errorStatistics.nonRecoverable++;
  }
  /**
   * Initialize statistics
   */
  initializeStatistics() {
    return {
      totalErrors: 0,
      errorsByCategory: {},
      errorsBySeverity: {},
      recoverySuccessRate: 0,
      averageRecoveryTime: 0,
      mostCommonErrors: [],
      errorTrends: [],
      oldestError: null,
      newestError: null,
      // Legacy compatibility
      byCategory: {},
      bySeverity: {},
      recoverable: 0,
      nonRecoverable: 0
    };
  }
  /**
   * Emit error event
   */
  emitEvent(e, t, r) {
    const s = {
      type: e,
      error: t,
      timestamp: /* @__PURE__ */ new Date(),
      context: r
    };
    this.eventListeners.forEach((a) => {
      try {
        a(s);
      } catch (c) {
        console.error("Event listener error:", c);
      }
    });
  }
  /**
   * Create error report
   */
  createErrorReport(e, t) {
    return {
      error: {
        id: e.id,
        message: e.message,
        code: e.code,
        category: e.category,
        severity: e.severity,
        timestamp: e.timestamp
      },
      context: t,
      statistics: this.getStatistics(),
      timestamp: /* @__PURE__ */ new Date()
    };
  }
  /**
   * Fallback classification
   */
  fallbackClassify(e) {
    const t = e.message.toLowerCase();
    return t.includes("network") || t.includes("connection") ? {
      type: l.NETWORK,
      severity: y.HIGH,
      retryStrategy: n.AUTOMATIC,
      recoverable: !0,
      userMessage: "Network connection failed",
      suggestedActions: ["Check connection", "Try again"],
      tags: ["network"],
      metadata: {},
      confidence: 0.7
    } : t.includes("permission") || t.includes("unauthorized") ? {
      type: l.AUTHENTICATION,
      severity: y.HIGH,
      retryStrategy: n.MANUAL,
      recoverable: !1,
      userMessage: "Authentication failed",
      suggestedActions: ["Check credentials", "Contact support"],
      tags: ["auth"],
      metadata: {},
      confidence: 0.8
    } : t.includes("validation") || t.includes("invalid") ? {
      type: l.VALIDATION,
      severity: y.MEDIUM,
      retryStrategy: n.MANUAL,
      recoverable: !0,
      userMessage: "Invalid input provided",
      suggestedActions: ["Check input format", "Review requirements"],
      tags: ["validation"],
      metadata: {},
      confidence: 0.9
    } : {
      type: l.UNKNOWN,
      severity: y.MEDIUM,
      retryStrategy: n.MANUAL,
      recoverable: !0,
      userMessage: "Unknown error occurred",
      suggestedActions: ["Try again", "Contact support"],
      tags: ["unknown"],
      metadata: {},
      confidence: 0.5
    };
  }
  /**
   * Default recovery strategy
   */
  async defaultRecovery(e, t, r) {
    switch (e.recoveryStrategy) {
      case n.AUTOMATIC:
        const s = Math.min(1e3 * Math.pow(2, t), 1e4);
        await this.simulateRecoveryAttempt(e, t, s);
        break;
      case n.DELAYED:
        await this.createTimeoutPromise(r);
        break;
      case n.MANUAL:
      default:
        throw new Error("Manual recovery required");
    }
  }
  /**
   * Simulate recovery attempt
   */
  async simulateRecoveryAttempt(e, t, r) {
    if (await new Promise((s) => setTimeout(s, r)), Math.random() > 0.7)
      throw new Error(`Recovery attempt ${t} failed`);
  }
  /**
   * Create timeout promise
   */
  createTimeoutPromise(e) {
    return new Promise((t, r) => {
      setTimeout(() => r(new Error("Recovery timeout")), e);
    });
  }
  /**
   * Generate error ID
   */
  generateErrorId() {
    return "error_" + Date.now().toString(36) + "_" + Math.random().toString(36).substr(2, 9);
  }
}
const g = new u(), S = (i, e) => g.handle(i, e), f = (i, e) => g.classify(i, e), E = (i, e) => g.report(i, e), p = (i, e) => g.recover(i, e), A = () => g.getStatistics();
function m(i) {
  return Date.now() - i.timestamp.getTime();
}
function w(i) {
  const e = {}, t = {};
  let r = 0, s = 0, a = 0, c, d;
  return i.forEach((o) => {
    e[o.category] = (e[o.category] || 0) + 1, t[o.severity] = (t[o.severity] || 0) + 1, o.recoverable ? r++ : s++;
    const v = m(o);
    a += v, (!c || o.timestamp < c.timestamp) && (c = o), (!d || o.timestamp > d.timestamp) && (d = o);
  }), {
    total: i.length,
    byCategory: e,
    bySeverity: t,
    recoverable: r,
    nonRecoverable: s,
    averageAge: i.length > 0 ? a / i.length : 0,
    oldestError: c,
    newestError: d
  };
}
export {
  u as ErrorHandler,
  f as classifyError,
  g as errorHandler,
  A as getErrorStatistics,
  w as getErrorStatisticsUtils,
  S as handleError,
  p as recoverFromError,
  E as reportError
};
//# sourceMappingURL=error.handlers.es.js.map
