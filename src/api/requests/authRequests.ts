import {ACTIVATE_ACCOUNT, LOGIN_URL, LOGOUT_URL, REFRESH_TOKEN, RESEND_CODE, SIGNUP_URL} from "@/constants/apiPath.ts";
import apiClient from "../client.ts";
import {AuthRequest, AuthResponse, RefreshTokenResponse, RegisterRequest} from "../schemas/auth.ts";
import {JwtToken} from "../schemas/common.ts";


export const fetchSignup = async (body: RegisterRequest): Promise<any> => (
    await apiClient.post(SIGNUP_URL, body)
);

export const fetchLogin = async (body: AuthRequest): Promise<AuthResponse> => (
    await apiClient.post(LOGIN_URL, body)
);

export const fetchLogout = async (token: JwtToken): Promise<any> => (
    await apiClient.post(LOGOUT_URL, {}, { headers: { Authorization: `Bearer ${token}` } })
);

export const fetchAccessToken = async (token: JwtToken): Promise<RefreshTokenResponse> => (
    await apiClient.post(REFRESH_TOKEN, {}, { headers: { Authorization: `Bearer ${token}` } })
);

export const fetchActivation = async (code: string): Promise<any> => (
    await apiClient.post(ACTIVATE_ACCOUNT, null, { params: { token: code } })
);

export const fetchResendCode = async (email: string): Promise<any> => (
    await apiClient.post(RESEND_CODE, null, { params: { email } })
);