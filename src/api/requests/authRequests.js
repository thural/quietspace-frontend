import {ACTIVATE_ACCOUNT, LOGIN_URL, LOGOUT_URL, REFRESH_TOKEN, RESEND_CODE, SIGNUP_URL} from "@/constants/apiPath";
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
