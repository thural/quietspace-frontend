/**
 * Error Messages Constants
 *
 * Standardized error messages for consistent user experience.
 */
/**
 * Network error messages
 */
export declare const NETWORK_ERROR_MESSAGES: {
    readonly NETWORK_ERROR: "Network connection issue detected";
    readonly NETWORK_CONNECTION_ERROR: "Network connection failed. Please check your internet connection.";
    readonly NETWORK_TIMEOUT: "Request timed out. Please check your connection and try again.";
    readonly BAD_REQUEST_ERROR: "Invalid request. Please check your input and try again.";
    readonly UNAUTHORIZED_ERROR: "Authentication required. Please log in.";
    readonly FORBIDDEN_ERROR: "Access denied. You do not have permission to perform this action.";
    readonly NOT_FOUND_ERROR: "The requested resource was not found.";
    readonly METHOD_NOT_ALLOWED_ERROR: "The request method is not allowed for this resource.";
    readonly CONFLICT_ERROR: "The request conflicts with the current state of the resource.";
    readonly TOO_MANY_REQUESTS_ERROR: "Too many requests. Please wait a moment and try again.";
    readonly INTERNAL_SERVER_ERROR: "Server error occurred. Please try again later.";
    readonly BAD_GATEWAY_ERROR: "Server gateway error. Please try again later.";
    readonly SERVICE_UNAVAILABLE_ERROR: "Service is temporarily unavailable. Please try again later.";
    readonly GATEWAY_TIMEOUT_ERROR: "Server gateway timeout. Please try again later.";
    readonly TOKEN_REFRESH_ERROR: "Your session has expired. Please log in again.";
    readonly AUTHENTICATION_ERROR: "Authentication failed. Please check your credentials.";
    readonly INVALID_CREDENTIALS_ERROR: "Invalid username or password.";
    readonly TOKEN_EXPIRED_ERROR: "Your authentication token has expired.";
    readonly INVALID_TOKEN_ERROR: "Invalid authentication token.";
    readonly ACCOUNT_LOCKED_ERROR: "Your account has been locked for security reasons.";
    readonly PERMISSION_DENIED_ERROR: "You do not have permission to perform this action.";
    readonly SESSION_EXPIRED_ERROR: "Your session has expired due to inactivity.";
    readonly CORS_ERROR: "Cross-origin request blocked.";
    readonly CSRF_ERROR: "Invalid security token.";
    readonly SECURITY_ERROR: "Security validation failed.";
};
/**
 * Validation error messages
 */
export declare const VALIDATION_ERROR_MESSAGES: {
    readonly VALIDATION_ERROR: "Invalid data provided";
    readonly REQUIRED_FIELD_ERROR: "This field is required";
    readonly INVALID_FORMAT_ERROR: "Invalid format provided";
    readonly RANGE_ERROR: "Value is outside the allowed range";
    readonly LENGTH_ERROR: "Text length is not within the allowed limits";
    readonly EMAIL_FORMAT_ERROR: "Please enter a valid email address";
    readonly PHONE_FORMAT_ERROR: "Please enter a valid phone number";
    readonly URL_FORMAT_ERROR: "Please enter a valid URL";
    readonly DATE_FORMAT_ERROR: "Please enter a valid date";
    readonly NUMERIC_FORMAT_ERROR: "Please enter a valid number";
    readonly PATTERN_MISMATCH_ERROR: "Format does not match the required pattern";
};
/**
 * System error messages
 */
export declare const SYSTEM_ERROR_MESSAGES: {
    readonly SYSTEM_ERROR: "System error occurred";
    readonly MEMORY_ERROR: "System is running low on memory";
    readonly DISK_SPACE_ERROR: "Not enough disk space available";
    readonly CPU_ERROR: "System is experiencing high CPU usage";
    readonly DATABASE_ERROR: "Database operation failed";
    readonly FILE_SYSTEM_ERROR: "File system operation failed";
    readonly CONFIGURATION_ERROR: "System configuration error";
    readonly DEPENDENCY_ERROR: "Required system component failed to load";
    readonly QUOTA_EXCEEDED_ERROR: "Resource quota exceeded";
    readonly RESOURCE_LIMIT_ERROR: "System resource limit reached";
    readonly CONCURRENCY_ERROR: "System concurrency error";
    readonly TIMEOUT_ERROR: "Operation timed out";
};
/**
 * Application error messages
 */
export declare const APPLICATION_ERROR_MESSAGES: {
    readonly APPLICATION_ERROR: "Application error occurred";
    readonly INITIALIZATION_ERROR: "Failed to initialize application";
    readonly CONFIGURATION_ERROR: "Application configuration error";
    readonly STATE_ERROR: "Application state error";
    readonly LIFECYCLE_ERROR: "Application lifecycle error";
    readonly ROUTING_ERROR: "Navigation error occurred";
    readonly NAVIGATION_ERROR: "Failed to navigate to requested page";
    readonly RENDER_ERROR: "Failed to render component";
    readonly COMPONENT_ERROR: "Component error occurred";
    readonly HOOK_ERROR: "React hook error occurred";
    readonly CONTEXT_ERROR: "React context error occurred";
};
/**
 * Data error messages
 */
export declare const DATA_ERROR_MESSAGES: {
    readonly DATA_ERROR: "Data processing error";
    readonly PARSE_ERROR: "Failed to parse data";
    readonly SERIALIZE_ERROR: "Failed to serialize data";
    readonly TRANSFORM_ERROR: "Failed to transform data";
    readonly VALIDATION_ERROR: "Data validation failed";
    readonly INTEGRITY_ERROR: "Data integrity error";
    readonly CONSISTENCY_ERROR: "Data consistency error";
    readonly CONFLICT_ERROR: "Data conflict detected";
    readonly DUPLICATE_ERROR: "Duplicate data detected";
    readonly NOT_FOUND_ERROR: "Data not found";
    readonly RELATIONSHIP_ERROR: "Data relationship error";
};
/**
 * Business logic error messages
 */
export declare const BUSINESS_ERROR_MESSAGES: {
    readonly BUSINESS_ERROR: "Business rule violation";
    readonly WORKFLOW_ERROR: "Workflow error occurred";
    readonly POLICY_ERROR: "Policy violation detected";
    readonly CONSTRAINT_ERROR: "Business constraint violation";
    readonly RULE_VIOLATION_ERROR: "Business rule violation";
    readonly PERMISSION_ERROR: "Business permission denied";
    readonly AUTHORIZATION_ERROR: "Business authorization failed";
    readonly LIMIT_EXCEEDED_ERROR: "Business limit exceeded";
    readonly QUOTA_EXCEEDED_ERROR: "Business quota exceeded";
    readonly RATE_LIMIT_ERROR: "Business rate limit exceeded";
    readonly SUBSCRIPTION_ERROR: "Subscription error occurred";
    readonly LICENSE_ERROR: "License validation failed";
};
/**
 * External service error messages
 */
export declare const EXTERNAL_SERVICE_ERROR_MESSAGES: {
    readonly EXTERNAL_SERVICE_ERROR: "External service error";
    readonly API_ERROR: "API call failed";
    readonly THIRD_PARTY_ERROR: "Third-party service error";
    readonly WEBHOOK_ERROR: "Webhook delivery failed";
    readonly INTEGRATION_ERROR: "Service integration error";
    readonly SERVICE_UNAVAILABLE_ERROR: "External service unavailable";
    readonly RATE_LIMIT_ERROR: "External service rate limit exceeded";
    readonly QUOTA_EXCEEDED_ERROR: "External service quota exceeded";
    readonly AUTHENTICATION_ERROR: "External service authentication failed";
    readonly AUTHORIZATION_ERROR: "External service authorization failed";
    readonly TIMEOUT_ERROR: "External service timeout";
    readonly CONFIGURATION_ERROR: "External service configuration error";
};
/**
 * All error messages combined
 */
export declare const ERROR_MESSAGES: {
    readonly EXTERNAL_SERVICE_ERROR: "External service error";
    readonly API_ERROR: "API call failed";
    readonly THIRD_PARTY_ERROR: "Third-party service error";
    readonly WEBHOOK_ERROR: "Webhook delivery failed";
    readonly INTEGRATION_ERROR: "Service integration error";
    readonly SERVICE_UNAVAILABLE_ERROR: "External service unavailable";
    readonly RATE_LIMIT_ERROR: "External service rate limit exceeded";
    readonly QUOTA_EXCEEDED_ERROR: "External service quota exceeded";
    readonly AUTHENTICATION_ERROR: "External service authentication failed";
    readonly AUTHORIZATION_ERROR: "External service authorization failed";
    readonly TIMEOUT_ERROR: "External service timeout";
    readonly CONFIGURATION_ERROR: "External service configuration error";
    readonly BUSINESS_ERROR: "Business rule violation";
    readonly WORKFLOW_ERROR: "Workflow error occurred";
    readonly POLICY_ERROR: "Policy violation detected";
    readonly CONSTRAINT_ERROR: "Business constraint violation";
    readonly RULE_VIOLATION_ERROR: "Business rule violation";
    readonly PERMISSION_ERROR: "Business permission denied";
    readonly LIMIT_EXCEEDED_ERROR: "Business limit exceeded";
    readonly SUBSCRIPTION_ERROR: "Subscription error occurred";
    readonly LICENSE_ERROR: "License validation failed";
    readonly DATA_ERROR: "Data processing error";
    readonly PARSE_ERROR: "Failed to parse data";
    readonly SERIALIZE_ERROR: "Failed to serialize data";
    readonly TRANSFORM_ERROR: "Failed to transform data";
    readonly VALIDATION_ERROR: "Data validation failed";
    readonly INTEGRITY_ERROR: "Data integrity error";
    readonly CONSISTENCY_ERROR: "Data consistency error";
    readonly CONFLICT_ERROR: "Data conflict detected";
    readonly DUPLICATE_ERROR: "Duplicate data detected";
    readonly NOT_FOUND_ERROR: "Data not found";
    readonly RELATIONSHIP_ERROR: "Data relationship error";
    readonly APPLICATION_ERROR: "Application error occurred";
    readonly INITIALIZATION_ERROR: "Failed to initialize application";
    readonly STATE_ERROR: "Application state error";
    readonly LIFECYCLE_ERROR: "Application lifecycle error";
    readonly ROUTING_ERROR: "Navigation error occurred";
    readonly NAVIGATION_ERROR: "Failed to navigate to requested page";
    readonly RENDER_ERROR: "Failed to render component";
    readonly COMPONENT_ERROR: "Component error occurred";
    readonly HOOK_ERROR: "React hook error occurred";
    readonly CONTEXT_ERROR: "React context error occurred";
    readonly SYSTEM_ERROR: "System error occurred";
    readonly MEMORY_ERROR: "System is running low on memory";
    readonly DISK_SPACE_ERROR: "Not enough disk space available";
    readonly CPU_ERROR: "System is experiencing high CPU usage";
    readonly DATABASE_ERROR: "Database operation failed";
    readonly FILE_SYSTEM_ERROR: "File system operation failed";
    readonly DEPENDENCY_ERROR: "Required system component failed to load";
    readonly RESOURCE_LIMIT_ERROR: "System resource limit reached";
    readonly CONCURRENCY_ERROR: "System concurrency error";
    readonly REQUIRED_FIELD_ERROR: "This field is required";
    readonly INVALID_FORMAT_ERROR: "Invalid format provided";
    readonly RANGE_ERROR: "Value is outside the allowed range";
    readonly LENGTH_ERROR: "Text length is not within the allowed limits";
    readonly EMAIL_FORMAT_ERROR: "Please enter a valid email address";
    readonly PHONE_FORMAT_ERROR: "Please enter a valid phone number";
    readonly URL_FORMAT_ERROR: "Please enter a valid URL";
    readonly DATE_FORMAT_ERROR: "Please enter a valid date";
    readonly NUMERIC_FORMAT_ERROR: "Please enter a valid number";
    readonly PATTERN_MISMATCH_ERROR: "Format does not match the required pattern";
    readonly NETWORK_ERROR: "Network connection issue detected";
    readonly NETWORK_CONNECTION_ERROR: "Network connection failed. Please check your internet connection.";
    readonly NETWORK_TIMEOUT: "Request timed out. Please check your connection and try again.";
    readonly BAD_REQUEST_ERROR: "Invalid request. Please check your input and try again.";
    readonly UNAUTHORIZED_ERROR: "Authentication required. Please log in.";
    readonly FORBIDDEN_ERROR: "Access denied. You do not have permission to perform this action.";
    readonly METHOD_NOT_ALLOWED_ERROR: "The request method is not allowed for this resource.";
    readonly TOO_MANY_REQUESTS_ERROR: "Too many requests. Please wait a moment and try again.";
    readonly INTERNAL_SERVER_ERROR: "Server error occurred. Please try again later.";
    readonly BAD_GATEWAY_ERROR: "Server gateway error. Please try again later.";
    readonly GATEWAY_TIMEOUT_ERROR: "Server gateway timeout. Please try again later.";
    readonly TOKEN_REFRESH_ERROR: "Your session has expired. Please log in again.";
    readonly INVALID_CREDENTIALS_ERROR: "Invalid username or password.";
    readonly TOKEN_EXPIRED_ERROR: "Your authentication token has expired.";
    readonly INVALID_TOKEN_ERROR: "Invalid authentication token.";
    readonly ACCOUNT_LOCKED_ERROR: "Your account has been locked for security reasons.";
    readonly PERMISSION_DENIED_ERROR: "You do not have permission to perform this action.";
    readonly SESSION_EXPIRED_ERROR: "Your session has expired due to inactivity.";
    readonly CORS_ERROR: "Cross-origin request blocked.";
    readonly CSRF_ERROR: "Invalid security token.";
    readonly SECURITY_ERROR: "Security validation failed.";
};
/**
 * Error message categories
 */
export declare const ERROR_MESSAGE_CATEGORIES: {
    readonly NETWORK: ("Network connection issue detected" | "Your session has expired. Please log in again." | "Request timed out. Please check your connection and try again." | "Authentication failed. Please check your credentials." | "Too many requests. Please wait a moment and try again." | "Network connection failed. Please check your internet connection." | "Invalid request. Please check your input and try again." | "Server error occurred. Please try again later." | "Your account has been locked for security reasons." | "You do not have permission to perform this action." | "Your session has expired due to inactivity." | "Authentication required. Please log in." | "Access denied. You do not have permission to perform this action." | "The requested resource was not found." | "The request method is not allowed for this resource." | "The request conflicts with the current state of the resource." | "Server gateway error. Please try again later." | "Service is temporarily unavailable. Please try again later." | "Server gateway timeout. Please try again later." | "Invalid username or password." | "Your authentication token has expired." | "Invalid authentication token." | "Cross-origin request blocked." | "Invalid security token." | "Security validation failed.")[];
    readonly VALIDATION: ("Invalid data provided" | "This field is required" | "Invalid format provided" | "Value is outside the allowed range" | "Text length is not within the allowed limits" | "Please enter a valid email address" | "Please enter a valid phone number" | "Please enter a valid URL" | "Please enter a valid date" | "Please enter a valid number" | "Format does not match the required pattern")[];
    readonly SYSTEM: ("System error occurred" | "System is running low on memory" | "Not enough disk space available" | "System is experiencing high CPU usage" | "Database operation failed" | "File system operation failed" | "System configuration error" | "Required system component failed to load" | "Resource quota exceeded" | "System resource limit reached" | "System concurrency error" | "Operation timed out")[];
    readonly APPLICATION: ("Application error occurred" | "Failed to initialize application" | "Application configuration error" | "Application state error" | "Application lifecycle error" | "Navigation error occurred" | "Failed to navigate to requested page" | "Failed to render component" | "Component error occurred" | "React hook error occurred" | "React context error occurred")[];
    readonly DATA: ("Data processing error" | "Failed to parse data" | "Failed to serialize data" | "Failed to transform data" | "Data validation failed" | "Data integrity error" | "Data consistency error" | "Data conflict detected" | "Duplicate data detected" | "Data not found" | "Data relationship error")[];
    readonly BUSINESS: ("Business rule violation" | "Workflow error occurred" | "Policy violation detected" | "Business constraint violation" | "Business permission denied" | "Business authorization failed" | "Business limit exceeded" | "Business quota exceeded" | "Business rate limit exceeded" | "Subscription error occurred" | "License validation failed")[];
    readonly EXTERNAL_SERVICE: ("External service error" | "API call failed" | "Third-party service error" | "Webhook delivery failed" | "Service integration error" | "External service unavailable" | "External service rate limit exceeded" | "External service quota exceeded" | "External service authentication failed" | "External service authorization failed" | "External service timeout" | "External service configuration error")[];
};
/**
 * Get error message by code
 */
export declare function getErrorMessage(errorCode: string): string;
/**
 * Get user-friendly error message with context
 */
export declare function getUserFriendlyMessage(errorCode: string, context?: string): string;
/**
 * Get suggested actions for error code
 */
export declare function getSuggestedActions(errorCode: string): string[];
/**
 * Format error message with parameters
 */
export declare function formatErrorMessage(template: string, params: Record<string, string | number>): string;
//# sourceMappingURL=ErrorMessages.d.ts.map