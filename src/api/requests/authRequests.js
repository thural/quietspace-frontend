import {ACTIVATE_ACCOUNT, LOGIN_URL, LOGOUT_URL, REFRESH_TOKEN, RESEND_CODE, SESSIONS_URL, SESSION_URL, SIGNUP_URL} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";

/**
 * Signs up a new user.
 * @param {object} body - The registration request body
 * @returns {Promise<any>} The signup response
 */
export const fetchSignup = async (body) => (
    await NetworkService.post(SIGNUP_URL, body, { credentials: 'include' })
);

/**
 * Logs in a user.
 * @param {object} body - The auth request body containing credentials
 * @returns {Promise<object>} The auth response with tokens
 */
export const fetchLogin = async (body) => (
    await NetworkService.post(LOGIN_URL, body, { credentials: 'include' })
);

/**
 * Logs out a user.
 * @returns {Promise<any>} The logout response
 */
export const fetchLogout = async () => (
    await NetworkService.post(LOGOUT_URL, {}, { credentials: 'include' })
);

/**
 * Refreshes the access token.
 * @returns {Promise<object>} The refreshed token response
 */
export const fetchAccessToken = async () => (
    await NetworkService.post(REFRESH_TOKEN, {}, { credentials: 'include' })
);

/**
 * Activates a user account with an activation code.
 * @param {string} code - The activation code
 * @returns {Promise<any>} The activation response
 */
export const fetchActivation = async (code) => (
    await NetworkService.post(ACTIVATE_ACCOUNT, null, { params: { token: code }, credentials: 'include' })
);

/**
 * Resends the activation code to an email.
 * @param {string} email - The email address
 * @returns {Promise<any>} The resend response
 */
export const fetchResendCode = async (email) => (
    await NetworkService.post(RESEND_CODE, null, { params: { email }, credentials: 'include' })
);

/**
 * Requests a password reset email.
 * @param {string} email - The email address
 * @returns {Promise<any>} The response
 */
export const fetchForgotPassword = async (email) => (
    await NetworkService.post(FORGOT_PASSWORD_URL, { email }, { credentials: 'include' })
);

/**
 * Resets the password with a token.
 * @param {string} token - The reset token
 * @param {string} newPassword - The new password
 * @returns {Promise<any>} The response
 */
export const fetchResetPassword = async (token, newPassword) => (
    await NetworkService.post(RESET_PASSWORD_URL, { token, newPassword }, { credentials: 'include' })
);

/**
 * Fetches all active sessions for the current user.
 * @returns {Promise<Array>} List of active sessions
 */
export const fetchSessions = async () => (
    await NetworkService.get(SESSIONS_URL, { credentials: 'include' })
);

/**
 * Revokes a specific session.
 * @param {string} sessionId - The session ID to revoke
 * @returns {Promise<object>} The revocation response
 */
export const revokeSession = async (sessionId) => (
    await NetworkService.delete(`${SESSION_URL}/${sessionId}`, { credentials: 'include' })
);

/**
 * Revokes all sessions except the current one.
 * @returns {Promise<object>} The revocation response
 */
export const revokeAllSessions = async () => (
    await NetworkService.delete(SESSIONS_URL, { credentials: 'include' })
);