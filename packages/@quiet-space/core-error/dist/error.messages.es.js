import { E as v, S as Y, c as h, g as V, a as y, i as m } from "./StandardErrorMessages-DhQfYPQf.mjs";
const _ = {
  // Base network errors
  NETWORK_ERROR: "NETWORK_ERROR",
  NETWORK_CONNECTION_ERROR: "NETWORK_CONNECTION_ERROR",
  NETWORK_TIMEOUT: "NETWORK_TIMEOUT",
  // HTTP status based errors
  BAD_REQUEST_ERROR: "BAD_REQUEST_ERROR",
  UNAUTHORIZED_ERROR: "UNAUTHORIZED_ERROR",
  FORBIDDEN_ERROR: "FORBIDDEN_ERROR",
  NOT_FOUND_ERROR: "NOT_FOUND_ERROR",
  METHOD_NOT_ALLOWED_ERROR: "METHOD_NOT_ALLOWED_ERROR",
  CONFLICT_ERROR: "CONFLICT_ERROR",
  TOO_MANY_REQUESTS_ERROR: "TOO_MANY_REQUESTS_ERROR",
  // Server errors
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
  BAD_GATEWAY_ERROR: "BAD_GATEWAY_ERROR",
  SERVICE_UNAVAILABLE_ERROR: "SERVICE_UNAVAILABLE_ERROR",
  GATEWAY_TIMEOUT_ERROR: "GATEWAY_TIMEOUT_ERROR",
  // Authentication errors
  TOKEN_REFRESH_ERROR: "TOKEN_REFRESH_ERROR",
  AUTHENTICATION_ERROR: "AUTHENTICATION_ERROR",
  INVALID_CREDENTIALS_ERROR: "INVALID_CREDENTIALS_ERROR",
  TOKEN_EXPIRED_ERROR: "TOKEN_EXPIRED_ERROR",
  INVALID_TOKEN_ERROR: "INVALID_TOKEN_ERROR",
  ACCOUNT_LOCKED_ERROR: "ACCOUNT_LOCKED_ERROR",
  PERMISSION_DENIED_ERROR: "PERMISSION_DENIED_ERROR",
  SESSION_EXPIRED_ERROR: "SESSION_EXPIRED_ERROR",
  // CORS and security
  CORS_ERROR: "CORS_ERROR",
  CSRF_ERROR: "CSRF_ERROR",
  SECURITY_ERROR: "SECURITY_ERROR"
}, T = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  REQUIRED_FIELD_ERROR: "REQUIRED_FIELD_ERROR",
  INVALID_FORMAT_ERROR: "INVALID_FORMAT_ERROR",
  RANGE_ERROR: "RANGE_ERROR",
  LENGTH_ERROR: "LENGTH_ERROR",
  EMAIL_FORMAT_ERROR: "EMAIL_FORMAT_ERROR",
  PHONE_FORMAT_ERROR: "PHONE_FORMAT_ERROR",
  URL_FORMAT_ERROR: "URL_FORMAT_ERROR",
  DATE_FORMAT_ERROR: "DATE_FORMAT_ERROR",
  NUMERIC_FORMAT_ERROR: "NUMERIC_FORMAT_ERROR",
  PATTERN_MISMATCH_ERROR: "PATTERN_MISMATCH_ERROR"
}, I = {
  SYSTEM_ERROR: "SYSTEM_ERROR",
  MEMORY_ERROR: "MEMORY_ERROR",
  DISK_SPACE_ERROR: "DISK_SPACE_ERROR",
  CPU_ERROR: "CPU_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
  FILE_SYSTEM_ERROR: "FILE_SYSTEM_ERROR",
  CONFIGURATION_ERROR: "CONFIGURATION_ERROR",
  DEPENDENCY_ERROR: "DEPENDENCY_ERROR",
  QUOTA_EXCEEDED_ERROR: "QUOTA_EXCEEDED_ERROR",
  RESOURCE_LIMIT_ERROR: "RESOURCE_LIMIT_ERROR",
  CONCURRENCY_ERROR: "CONCURRENCY_ERROR",
  TIMEOUT_ERROR: "TIMEOUT_ERROR"
}, r = {
  APPLICATION_ERROR: "APPLICATION_ERROR",
  INITIALIZATION_ERROR: "INITIALIZATION_ERROR",
  CONFIGURATION_ERROR: "CONFIGURATION_ERROR",
  STATE_ERROR: "STATE_ERROR",
  LIFECYCLE_ERROR: "LIFECYCLE_ERROR",
  ROUTING_ERROR: "ROUTING_ERROR",
  NAVIGATION_ERROR: "NAVIGATION_ERROR",
  RENDER_ERROR: "RENDER_ERROR",
  COMPONENT_ERROR: "COMPONENT_ERROR",
  HOOK_ERROR: "HOOK_ERROR",
  CONTEXT_ERROR: "CONTEXT_ERROR"
}, t = {
  DATA_ERROR: "DATA_ERROR",
  PARSE_ERROR: "PARSE_ERROR",
  SERIALIZE_ERROR: "SERIALIZE_ERROR",
  TRANSFORM_ERROR: "TRANSFORM_ERROR",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INTEGRITY_ERROR: "INTEGRITY_ERROR",
  CONSISTENCY_ERROR: "CONSISTENCY_ERROR",
  CONFLICT_ERROR: "CONFLICT_ERROR",
  DUPLICATE_ERROR: "DUPLICATE_ERROR",
  NOT_FOUND_ERROR: "NOT_FOUND_ERROR",
  RELATIONSHIP_ERROR: "RELATIONSHIP_ERROR"
}, A = {
  BUSINESS_ERROR: "BUSINESS_ERROR",
  WORKFLOW_ERROR: "WORKFLOW_ERROR",
  POLICY_ERROR: "POLICY_ERROR",
  CONSTRAINT_ERROR: "CONSTRAINT_ERROR",
  RULE_VIOLATION_ERROR: "RULE_VIOLATION_ERROR",
  PERMISSION_ERROR: "PERMISSION_ERROR",
  AUTHORIZATION_ERROR: "AUTHORIZATION_ERROR",
  LIMIT_EXCEEDED_ERROR: "LIMIT_EXCEEDED_ERROR",
  QUOTA_EXCEEDED_ERROR: "QUOTA_EXCEEDED_ERROR",
  RATE_LIMIT_ERROR: "RATE_LIMIT_ERROR",
  SUBSCRIPTION_ERROR: "SUBSCRIPTION_ERROR",
  LICENSE_ERROR: "LICENSE_ERROR"
}, a = {
  EXTERNAL_SERVICE_ERROR: "EXTERNAL_SERVICE_ERROR",
  API_ERROR: "API_ERROR",
  THIRD_PARTY_ERROR: "THIRD_PARTY_ERROR",
  WEBHOOK_ERROR: "WEBHOOK_ERROR",
  INTEGRATION_ERROR: "INTEGRATION_ERROR",
  SERVICE_UNAVAILABLE_ERROR: "SERVICE_UNAVAILABLE_ERROR",
  RATE_LIMIT_ERROR: "RATE_LIMIT_ERROR",
  QUOTA_EXCEEDED_ERROR: "QUOTA_EXCEEDED_ERROR",
  AUTHENTICATION_ERROR: "AUTHENTICATION_ERROR",
  AUTHORIZATION_ERROR: "AUTHORIZATION_ERROR",
  TIMEOUT_ERROR: "TIMEOUT_ERROR",
  CONFIGURATION_ERROR: "CONFIGURATION_ERROR"
}, D = {
  ..._,
  ...T,
  ...I,
  ...r,
  ...t,
  ...A,
  ...a
}, e = {
  NETWORK: Object.values(_),
  VALIDATION: Object.values(T),
  SYSTEM: Object.values(I),
  APPLICATION: Object.values(r),
  DATA: Object.values(t),
  BUSINESS: Object.values(A),
  EXTERNAL_SERVICE: Object.values(a)
};
function d(R) {
  for (const [E, O] of Object.entries(e))
    if (O.includes(R))
      return E;
  return null;
}
function L(R, E) {
  return e[E].includes(R);
}
function U(R) {
  return e[R];
}
const i = {
  // Base network errors
  NETWORK_ERROR: "Network connection issue detected",
  NETWORK_CONNECTION_ERROR: "Network connection failed. Please check your internet connection.",
  NETWORK_TIMEOUT: "Request timed out. Please check your connection and try again.",
  // HTTP status based errors
  BAD_REQUEST_ERROR: "Invalid request. Please check your input and try again.",
  UNAUTHORIZED_ERROR: "Authentication required. Please log in.",
  FORBIDDEN_ERROR: "Access denied. You do not have permission to perform this action.",
  NOT_FOUND_ERROR: "The requested resource was not found.",
  METHOD_NOT_ALLOWED_ERROR: "The request method is not allowed for this resource.",
  CONFLICT_ERROR: "The request conflicts with the current state of the resource.",
  TOO_MANY_REQUESTS_ERROR: "Too many requests. Please wait a moment and try again.",
  // Server errors
  INTERNAL_SERVER_ERROR: "Server error occurred. Please try again later.",
  BAD_GATEWAY_ERROR: "Server gateway error. Please try again later.",
  SERVICE_UNAVAILABLE_ERROR: "Service is temporarily unavailable. Please try again later.",
  GATEWAY_TIMEOUT_ERROR: "Server gateway timeout. Please try again later.",
  // Authentication errors
  TOKEN_REFRESH_ERROR: "Your session has expired. Please log in again.",
  AUTHENTICATION_ERROR: "Authentication failed. Please check your credentials.",
  INVALID_CREDENTIALS_ERROR: "Invalid username or password.",
  TOKEN_EXPIRED_ERROR: "Your authentication token has expired.",
  INVALID_TOKEN_ERROR: "Invalid authentication token.",
  ACCOUNT_LOCKED_ERROR: "Your account has been locked for security reasons.",
  PERMISSION_DENIED_ERROR: "You do not have permission to perform this action.",
  SESSION_EXPIRED_ERROR: "Your session has expired due to inactivity.",
  // CORS and security
  CORS_ERROR: "Cross-origin request blocked.",
  CSRF_ERROR: "Invalid security token.",
  SECURITY_ERROR: "Security validation failed."
}, N = {
  VALIDATION_ERROR: "Invalid data provided",
  REQUIRED_FIELD_ERROR: "This field is required",
  INVALID_FORMAT_ERROR: "Invalid format provided",
  RANGE_ERROR: "Value is outside the allowed range",
  LENGTH_ERROR: "Text length is not within the allowed limits",
  EMAIL_FORMAT_ERROR: "Please enter a valid email address",
  PHONE_FORMAT_ERROR: "Please enter a valid phone number",
  URL_FORMAT_ERROR: "Please enter a valid URL",
  DATE_FORMAT_ERROR: "Please enter a valid date",
  NUMERIC_FORMAT_ERROR: "Please enter a valid number",
  PATTERN_MISMATCH_ERROR: "Format does not match the required pattern"
}, o = {
  SYSTEM_ERROR: "System error occurred",
  MEMORY_ERROR: "System is running low on memory",
  DISK_SPACE_ERROR: "Not enough disk space available",
  CPU_ERROR: "System is experiencing high CPU usage",
  DATABASE_ERROR: "Database operation failed",
  FILE_SYSTEM_ERROR: "File system operation failed",
  CONFIGURATION_ERROR: "System configuration error",
  DEPENDENCY_ERROR: "Required system component failed to load",
  QUOTA_EXCEEDED_ERROR: "Resource quota exceeded",
  RESOURCE_LIMIT_ERROR: "System resource limit reached",
  CONCURRENCY_ERROR: "System concurrency error",
  TIMEOUT_ERROR: "Operation timed out"
}, n = {
  APPLICATION_ERROR: "Application error occurred",
  INITIALIZATION_ERROR: "Failed to initialize application",
  CONFIGURATION_ERROR: "Application configuration error",
  STATE_ERROR: "Application state error",
  LIFECYCLE_ERROR: "Application lifecycle error",
  ROUTING_ERROR: "Navigation error occurred",
  NAVIGATION_ERROR: "Failed to navigate to requested page",
  RENDER_ERROR: "Failed to render component",
  COMPONENT_ERROR: "Component error occurred",
  HOOK_ERROR: "React hook error occurred",
  CONTEXT_ERROR: "React context error occurred"
}, s = {
  DATA_ERROR: "Data processing error",
  PARSE_ERROR: "Failed to parse data",
  SERIALIZE_ERROR: "Failed to serialize data",
  TRANSFORM_ERROR: "Failed to transform data",
  VALIDATION_ERROR: "Data validation failed",
  INTEGRITY_ERROR: "Data integrity error",
  CONSISTENCY_ERROR: "Data consistency error",
  CONFLICT_ERROR: "Data conflict detected",
  DUPLICATE_ERROR: "Duplicate data detected",
  NOT_FOUND_ERROR: "Data not found",
  RELATIONSHIP_ERROR: "Data relationship error"
}, S = {
  BUSINESS_ERROR: "Business rule violation",
  WORKFLOW_ERROR: "Workflow error occurred",
  POLICY_ERROR: "Policy violation detected",
  CONSTRAINT_ERROR: "Business constraint violation",
  RULE_VIOLATION_ERROR: "Business rule violation",
  PERMISSION_ERROR: "Business permission denied",
  AUTHORIZATION_ERROR: "Business authorization failed",
  LIMIT_EXCEEDED_ERROR: "Business limit exceeded",
  QUOTA_EXCEEDED_ERROR: "Business quota exceeded",
  RATE_LIMIT_ERROR: "Business rate limit exceeded",
  SUBSCRIPTION_ERROR: "Subscription error occurred",
  LICENSE_ERROR: "License validation failed"
}, c = {
  EXTERNAL_SERVICE_ERROR: "External service error",
  API_ERROR: "API call failed",
  THIRD_PARTY_ERROR: "Third-party service error",
  WEBHOOK_ERROR: "Webhook delivery failed",
  INTEGRATION_ERROR: "Service integration error",
  SERVICE_UNAVAILABLE_ERROR: "External service unavailable",
  RATE_LIMIT_ERROR: "External service rate limit exceeded",
  QUOTA_EXCEEDED_ERROR: "External service quota exceeded",
  AUTHENTICATION_ERROR: "External service authentication failed",
  AUTHORIZATION_ERROR: "External service authorization failed",
  TIMEOUT_ERROR: "External service timeout",
  CONFIGURATION_ERROR: "External service configuration error"
}, l = {
  ...i,
  ...N,
  ...o,
  ...n,
  ...s,
  ...S,
  ...c
}, M = {
  NETWORK: Object.values(i),
  VALIDATION: Object.values(N),
  SYSTEM: Object.values(o),
  APPLICATION: Object.values(n),
  DATA: Object.values(s),
  BUSINESS: Object.values(S),
  EXTERNAL_SERVICE: Object.values(c)
};
function u(R) {
  return l[R] || "An error occurred";
}
function P(R, E) {
  const O = u(R);
  return E ? `${O}: ${E}` : O;
}
function F(R) {
  const E = {
    NETWORK: [
      "Check your internet connection",
      "Try refreshing the page",
      "Contact support if issue persists"
    ],
    VALIDATION: [
      "Check your input data",
      "Ensure all required fields are filled",
      "Follow the specified format"
    ],
    SYSTEM: [
      "Try refreshing the page",
      "Restart your browser",
      "Contact support if issue persists"
    ],
    AUTHENTICATION: [
      "Log in again",
      "Check your credentials",
      "Contact support if issue persists"
    ]
  };
  return R.includes("NETWORK") || R.includes("TIMEOUT") ? E.NETWORK : R.includes("VALIDATION") || R.includes("FORMAT") ? E.VALIDATION : R.includes("SYSTEM") || R.includes("MEMORY") || R.includes("CPU") ? E.SYSTEM : R.includes("AUTH") || R.includes("TOKEN") || R.includes("PERMISSION") ? E.AUTHENTICATION : [
    "Try again",
    "Refresh the page",
    "Contact support if issue persists"
  ];
}
function g(R, E) {
  return R.replace(/\{(\w+)\}/g, (O, C) => E[C]?.toString() || O);
}
export {
  r as APPLICATION_ERROR_CODES,
  n as APPLICATION_ERROR_MESSAGES,
  A as BUSINESS_ERROR_CODES,
  S as BUSINESS_ERROR_MESSAGES,
  t as DATA_ERROR_CODES,
  s as DATA_ERROR_MESSAGES,
  D as ERROR_CODES,
  e as ERROR_CODE_CATEGORIES,
  l as ERROR_MESSAGES,
  M as ERROR_MESSAGE_CATEGORIES,
  a as EXTERNAL_SERVICE_ERROR_CODES,
  c as EXTERNAL_SERVICE_ERROR_MESSAGES,
  v as ErrorMessageGenerator,
  _ as NETWORK_ERROR_CODES,
  i as NETWORK_ERROR_MESSAGES,
  I as SYSTEM_ERROR_CODES,
  o as SYSTEM_ERROR_MESSAGES,
  Y as StandardErrorMessages,
  T as VALIDATION_ERROR_CODES,
  N as VALIDATION_ERROR_MESSAGES,
  h as createStandardError,
  g as formatErrorMessage,
  V as generateErrorMessage,
  d as getErrorCodeCategory,
  U as getErrorCodesForCategory,
  y as getErrorMessage,
  F as getSuggestedActions,
  P as getUserFriendlyMessage,
  m as initializeStandardErrorMessages,
  L as isErrorCodeInCategory
};
//# sourceMappingURL=error.messages.es.js.map
