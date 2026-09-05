import {ACTIVATE_ACCOUNT, LOGIN_URL, LOGOUT_URL, REFRESH_TOKEN, RESEND_CODE, SIGNUP_URL} from "@/constants/apiPath";
import { NetworkService } from "@/modules/network";


/**
 * Signs up a new user.
 * @param {object} body - The registration request body
 * @returns {Promise<any>} The signup response
 */
export const fetchSignup = async (body) => (
    await NetworkService.post(SIGNUP_URL, body)
);

/**
 * Logs in a user.
 * @param {object} body - The auth request body containing credentials
 * @returns {Promise<object>} The auth response with tokens
 */
export const fetchLogin = async (body) => (
    await NetworkService.post(LOGIN_URL, body)
);

/**
 * Logs out a user.
 * @param {string} token - The JWT token
 * @returns {Promise<any>} The logout response
 */
export const fetchLogout = async (token) => (
    await NetworkService.post(LOGOUT_URL, {}, { headers: { Authorization: `Bearer ${token}` } })
);

/**
 * Refreshes the access token.
 * @param {string} token - The JWT token
 * @returns {Promise<object>} The refreshed token response
 */
export const fetchAccessToken = async (token) => (
    await NetworkService.post(REFRESH_TOKEN, {}, { headers: { Authorization: `Bearer ${token}` } })
);

/**
 * Activates a user account with an activation code.
 * @param {string} code - The activation code
 * @returns {Promise<any>} The activation response
 */
export const fetchActivation = async (code) => (
    await NetworkService.post(ACTIVATE_ACCOUNT, null, { params: { token: code } })
);

/**
 * Resends the activation code to an email.
 * @param {string} email - The email address
 * @returns {Promise<any>} The resend response
 */
export const fetchResendCode = async (email) => (
    await NetworkService.post(RESEND_CODE, null, { params: { email } })
);
