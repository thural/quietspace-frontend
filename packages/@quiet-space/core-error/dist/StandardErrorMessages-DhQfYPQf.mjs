var d = /* @__PURE__ */ ((e) => (e.LOW = "low", e.MEDIUM = "medium", e.HIGH = "high", e.CRITICAL = "critical", e))(d || {}), l = /* @__PURE__ */ ((e) => (e.AUTHENTICATION = "authentication", e.NETWORK = "network", e.CACHE = "cache", e.VALIDATION = "validation", e.DEPENDENCY = "dependency", e.PERFORMANCE = "performance", e.SECURITY = "security", e.SYSTEM = "system", e.USER_INPUT = "user_input", e.BUSINESS_LOGIC = "business_logic", e.UI = "ui", e))(l || {});
class o {
  static {
    this.templates = /* @__PURE__ */ new Map();
  }
  /**
   * Register a custom error message template
   */
  static registerTemplate(s) {
    this.templates.set(s.code, s);
  }
  /**
   * Generate error message from template
   */
  static generate(s, i, r) {
    const t = this.templates.get(s);
    if (!t)
      return this.generateGenericError(s, i);
    const a = this.interpolate(t.technicalMessage, i), n = this.interpolate(t.userMessage, i), c = r?.severity || t.severity, u = r?.category || t.category, g = r?.suggestedActions || t.suggestedActions, p = r?.recoveryOptions || t.recoveryOptions;
    return {
      message: a,
      userMessage: n,
      severity: c,
      category: u,
      suggestedActions: g,
      recoveryOptions: p
    };
  }
  /**
   * Generate generic error message for unknown errors
   */
  static generateGenericError(s, i) {
    const r = i?.component || "Unknown", t = i?.action || "Unknown operation";
    return {
      message: `Error ${s} occurred in ${r} during ${t}`,
      userMessage: `An error occurred in ${r}. Please try again.`,
      severity: "medium",
      category: "system",
      suggestedActions: ["Check the error details and try again"],
      recoveryOptions: ["Retry the operation", "Refresh the page", "Contact support if the issue persists"]
    };
  }
  /**
   * Interpolate template string with context values
   */
  static interpolate(s, i) {
    return i ? s.replace(/\{\{(\w+)\}/g, (r, t) => {
      const a = i[t];
      return a !== void 0 ? String(a) : r;
    }) : s;
  }
  /**
   * Get all registered templates
   */
  static getTemplates() {
    return Array.from(this.templates.values());
  }
  /**
   * Get template by code
   */
  static getTemplate(s) {
    return this.templates.get(s);
  }
}
const h = {
  // Authentication errors
  AUTH_001: {
    code: "AUTH_001",
    category: "authentication",
    severity: "high",
    technicalMessage: "Authentication failed: Invalid credentials provided",
    userMessage: "Your login information is incorrect. Please check your email and password.",
    suggestedActions: [
      "Verify your email and password",
      "Check for typos",
      "Reset your password if needed"
    ],
    recoveryOptions: [
      "Try again",
      "Reset password",
      "Contact support"
    ]
  },
  AUTH_002: {
    code: "AUTH_002",
    category: "authentication",
    severity: "medium",
    technicalMessage: "Authentication failed: Account is locked",
    userMessage: "Your account has been temporarily locked for security reasons.",
    suggestedActions: [
      "Wait 15 minutes and try again",
      "Check your email for unlock instructions",
      "Contact support if issue persists"
    ],
    recoveryOptions: [
      "Wait and retry",
      "Check email for unlock instructions",
      "Contact support"
    ]
  },
  AUTH_003: {
    code: "AUTH_003",
    category: "authentication",
    severity: "medium",
    technicalMessage: "Authentication failed: MFA required",
    userMessage: "Multi-factor authentication is required for your account.",
    suggestedActions: [
      "Open your authenticator app",
      "Enter the verification code",
      "Ensure device time is correct"
    ],
    recoveryOptions: [
      "Enter MFA code",
      "Try again",
      "Use backup codes"
    ]
  },
  // Network errors
  NET_001: {
    code: "NET_001",
    category: "network",
    severity: "high",
    technicalMessage: "Network request failed: Connection timeout",
    userMessage: "Unable to connect to the server. Please check your internet connection.",
    suggestedActions: [
      "Check your internet connection",
      "Try refreshing the page",
      "Contact support if the issue persists"
    ],
    recoveryOptions: [
      "Retry request",
      "Refresh page",
      "Check connection"
    ]
  },
  NET_002: {
    code: "NET_002",
    category: "network",
    severity: "medium",
    technicalMessage: "Network request failed: Rate limit exceeded",
    userMessage: "Too many requests. Please wait before trying again.",
    suggestedActions: [
      "Wait a few minutes",
      "Reduce request frequency",
      "Upgrade your plan for higher limits"
    ],
    recoveryOptions: [
      "Wait and retry",
      "Reduce frequency",
      "Upgrade plan"
    ]
  },
  NET_003: {
    code: "NET_003",
    category: "network",
    severity: "medium",
    technicalMessage: "Network request failed: Server error",
    userMessage: "The server is experiencing issues. Please try again later.",
    suggestedActions: [
      "Try again later",
      "Check server status",
      "Contact support if issue persists"
    ],
    recoveryOptions: [
      "Retry request",
      "Check server status",
      "Contact support"
    ]
  },
  // Cache errors
  CACHE_001: {
    code: "CACHE_001",
    category: "cache",
    severity: "medium",
    technicalMessage: "Cache operation failed: Data not found",
    userMessage: "The requested information is not available at the moment.",
    suggestedActions: [
      "Refresh the page",
      "Try searching again",
      "Check your internet connection"
    ],
    recoveryOptions: [
      "Refresh page",
      "Try again",
      "Check connection"
    ]
  },
  CACHE_002: {
    code: "CACHE_002",
    category: "cache",
    severity: "low",
    technicalMessage: "Cache operation failed: Storage quota exceeded",
    userMessage: "Storage space is full. Some features may be limited.",
    suggestedActions: [
      "Clear cache data",
      "Upgrade storage plan",
      "Contact support"
    ],
    recoveryOptions: [
      "Clear cache",
      "Upgrade plan",
      "Contact support"
    ]
  },
  // Validation errors
  VAL_001: {
    code: "VAL_001",
    category: "validation",
    severity: "medium",
    technicalMessage: "Validation failed: Invalid input format",
    userMessage: "The information you entered is not in the correct format.",
    suggestedActions: [
      "Check input requirements",
      "Follow the format examples",
      "Try again with correct format"
    ],
    recoveryOptions: [
      "Try again",
      "Check format",
      "View examples"
    ]
  },
  VAL_002: {
    code: "VAL_002",
    category: "validation",
    severity: "low",
    technicalMessage: "Validation failed: Required field missing",
    userMessage: "Please fill in all required fields.",
    suggestedActions: [
      "Complete all required fields",
      "Check for missing fields",
      "Try again"
    ],
    recoveryOptions: [
      "Fill required fields",
      "Check missing fields",
      "Try again"
    ]
  },
  // Dependency errors
  DEP_001: {
    code: "DEP_001",
    category: "dependency",
    severity: "high",
    technicalMessage: "Dependency injection failed: Service not registered",
    userMessage: "A required service is not available. Please restart the application.",
    suggestedActions: [
      "Restart the application",
      "Check service configuration",
      "Contact support"
    ],
    recoveryOptions: [
      "Restart app",
      "Check configuration",
      "Contact support"
    ]
  },
  DEP_002: {
    code: "DEP_002",
    category: "dependency",
    severity: "high",
    technicalMessage: "Dependency injection failed: Circular dependency detected",
    userMessage: "A configuration error occurred. Please restart the application.",
    suggestedActions: [
      "Restart the application",
      "Check dependency configuration",
      "Contact support"
    ],
    recoveryOptions: [
      "Restart app",
      "Check configuration",
      "Contact support"
    ]
  },
  // Performance errors
  PERF_001: {
    code: "PERF_001",
    category: "performance",
    severity: "medium",
    technicalMessage: "Performance issue: Memory usage exceeded",
    userMessage: "The application is using too much memory. Some features may be limited.",
    suggestedActions: [
      "Close unused tabs",
      "Refresh the page",
      "Restart the application"
    ],
    recoveryOptions: [
      "Close tabs",
      "Refresh page",
      "Restart app"
    ]
  },
  PERF_002: {
    code: "PERF_002",
    category: "performance",
    severity: "low",
    technicalMessage: "Performance issue: Slow response time",
    userMessage: "The application is running slowly. Please be patient.",
    suggestedActions: [
      "Wait for completion",
      "Reduce concurrent operations",
      "Refresh the page"
    ],
    recoveryOptions: [
      "Wait for completion",
      "Reduce operations",
      "Refresh page"
    ]
  },
  // Security errors
  SEC_001: {
    code: "SEC_001",
    category: "security",
    severity: "critical",
    technicalMessage: "Security violation: Suspicious activity detected",
    userMessage: "Security alert: Suspicious activity detected. Your session has been terminated.",
    suggestedActions: [
      "Contact support immediately",
      "Check security settings",
      "Review recent activity"
    ],
    recoveryOptions: [
      "Contact support",
      "Check security",
      "Review activity"
    ]
  },
  SEC_002: {
    code: "SEC_002",
    category: "security",
    severity: "high",
    technicalMessage: "Security violation: Invalid access attempt",
    userMessage: "Access denied. You do not have permission for this action.",
    suggestedActions: [
      "Check permissions",
      "Contact administrator",
      "Review access levels"
    ],
    recoveryOptions: [
      "Check permissions",
      "Contact admin",
      "Review access"
    ]
  },
  // System errors
  SYS_001: {
    code: "SYS_001",
    category: "system",
    severity: "critical",
    technicalMessage: "System error: Application crash detected",
    userMessage: "The application has encountered an error and needs to restart.",
    suggestedActions: [
      "Restart the application",
      "Save your work",
      "Contact support"
    ],
    recoveryOptions: [
      "Restart app",
      "Save work",
      "Contact support"
    ]
  },
  SYS_002: {
    code: "SYS_002",
    category: "system",
    severity: "high",
    technicalMessage: "System error: Configuration error",
    userMessage: "A configuration error occurred. Please restart the application.",
    suggestedActions: [
      "Restart the application",
      "Check configuration",
      "Contact support"
    ],
    recoveryOptions: [
      "Restart app",
      "Check configuration",
      "Contact support"
    ]
  },
  // User input errors
  USER_001: {
    code: "USER_001",
    category: "user_input",
    severity: "low",
    technicalMessage: "User input error: Invalid format",
    userMessage: "The information you entered is not in the expected format.",
    suggestedActions: [
      "Check format requirements",
      "Follow examples",
      "Try again"
    ],
    recoveryOptions: [
      "Check format",
      "Follow examples",
      "Try again"
    ]
  },
  USER_002: {
    code: "USER_002",
    category: "user_input",
    severity: "low",
    technicalMessage: "User input error: Invalid characters detected",
    userMessage: "Invalid characters detected in your input.",
    suggestedActions: [
      "Remove invalid characters",
      "Use valid characters only",
      "Try again"
    ],
    recoveryOptions: [
      "Remove invalid characters",
      "Use valid characters",
      "Try again"
    ]
  },
  // Business logic errors
  BIZ_001: {
    code: "BIZ_001",
    category: "business_logic",
    severity: "medium",
    technicalMessage: "Business logic error: Operation not permitted",
    userMessage: "This operation is not allowed in current context.",
    suggestedActions: [
      "Check permissions",
      "Review business rules",
      "Contact administrator"
    ],
    recoveryOptions: [
      "Check permissions",
      "Review rules",
      "Contact admin"
    ]
  },
  // UI errors
  UI_001: {
    code: "UI_001",
    category: "ui",
    severity: "low",
    technicalMessage: "UI error: Component render failed",
    userMessage: "A display error occurred. Please refresh the page.",
    suggestedActions: [
      "Refresh the page",
      "Check browser compatibility",
      "Try a different browser"
    ],
    recoveryOptions: [
      "Refresh page",
      "Check compatibility",
      "Try different browser"
    ]
  }
};
function m() {
  for (const [, e] of Object.entries(h))
    o.registerTemplate(e);
}
function f(e) {
  return o.getTemplate(e);
}
function y(e, s, i) {
  return o.generate(e, s, i);
}
function v(e, s, i) {
  const r = y(e, s), t = new Error(r.message);
  return t.code = e, t.severity = r.severity, t.category = r.category, t.userMessage = r.userMessage, t.suggestedActions = r.suggestedActions, t.recoveryOptions = r.recoveryOptions, t.context = s, i && (t.cause = i), t;
}
export {
  o as E,
  h as S,
  f as a,
  l as b,
  v as c,
  d,
  y as g,
  m as i
};
//# sourceMappingURL=StandardErrorMessages-DhQfYPQf.mjs.map
