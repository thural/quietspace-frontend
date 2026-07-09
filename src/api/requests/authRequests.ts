import { ACTIVATE_ACCOUNT, LOGIN_URL, LOGOUT_URL, REFRESH_TOKEN, RESEND_CODE, SIGNUP_URL } from "../../constants/apiPath";
import { getWrappedApiResponse } from "./fetchApiUtils";
import { AuthRequest, AuthResponse, RegisterRequest } from "../schemas/inferred/auth";
import { JwtToken } from "../schemas/inferred/common";


export const fetchSignup = async (body: RegisterRequest): Promise<Response> => (
    await getWrappedApiResponse(SIGNUP_URL, 'POST', body, null)
);

export const fetchLogin = async (body: AuthRequest): Promise<AuthResponse> => {
    const raw: any = await (await getWrappedApiResponse(LOGIN_URL, 'POST', body, null)).json();
    return {
        id: "",
        userId: "",
        message: "Login successful",
        accessToken: raw.access_token,
        refreshToken: raw.refresh_token,
    };
};

export const fetchLogout = async (token: JwtToken): Promise<Response> => (
    await getWrappedApiResponse(LOGOUT_URL, 'POST', null, token)
);

export const fetchAccessToken = async (token: JwtToken): Promise<AuthResponse> => {
    const raw: any = await (await getWrappedApiResponse(REFRESH_TOKEN, 'POST', null, token)).json();
    return {
        id: "",
        userId: "",
        message: "Token refreshed",
        accessToken: raw.access_token,
        refreshToken: raw.refresh_token,
    };
};

export const fetchActivation = async (code: string): Promise<Response> => (
    await getWrappedApiResponse(ACTIVATE_ACCOUNT + `?token=${code}`, 'POST', null, null)
);

export const fetchResendCode = async (email: string): Promise<Response> => (
    await getWrappedApiResponse(RESEND_CODE + `?email=${email}`, 'POST', null, null)
);