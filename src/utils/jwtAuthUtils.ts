import {AuthResponse} from '@/api/schemas/auth';
import {AuthPages, LoginBody, SignupBody} from '@/types/authTypes';

export interface AuthResult<T = unknown> {
    success: boolean;
    data?: T;
    error?: Error;
}

export interface TokenRefreshManager {
    stopTokenAutoRefresh: () => void;
    startTokenAutoRefresh: (options: TokenRefreshOptions) => void;
}

export interface TokenRefreshOptions {
    refreshInterval?: number;
    fetchAccessTokenFn: (token: string) => Promise<unknown>;
    getRefreshTokenFn: () => string;
    onSuccessFn: (data: unknown) => void;
    onErrorFn: (error: Error) => void;
}

/**
 * Creates a token refresh manager that handles automatic token refresh intervals.
 */
export const createTokenRefreshManager = (): TokenRefreshManager => {
    const refreshIntervalRef = { current: 0 };

    const stopTokenAutoRefresh = (): void => {
        if (refreshIntervalRef.current) {
            window.clearInterval(refreshIntervalRef.current);
            refreshIntervalRef.current = 0;
        }
    };

    const startTokenAutoRefresh = ({
        refreshInterval = 540000,
        fetchAccessTokenFn,
        getRefreshTokenFn,
        onSuccessFn,
        onErrorFn
    }: TokenRefreshOptions): void => {
        stopTokenAutoRefresh();

        fetchAndRefreshToken({
            fetchAccessTokenFn,
            getRefreshTokenFn,
            onSuccessFn,
            onErrorFn
        });

        refreshIntervalRef.current = window.setInterval(
            () => fetchAndRefreshToken({
                fetchAccessTokenFn,
                getRefreshTokenFn,
                onSuccessFn,
                onErrorFn
            }),
            refreshInterval
        );
    };

    return {
        stopTokenAutoRefresh,
        startTokenAutoRefresh
    };
};

/**
 * Fetches a new access token using the provided refresh token function.
 */
export const fetchAndRefreshToken = async ({
    fetchAccessTokenFn,
    getRefreshTokenFn,
    onSuccessFn,
    onErrorFn
}: {
    fetchAccessTokenFn: (token: string) => Promise<unknown>;
    getRefreshTokenFn: () => string;
    onSuccessFn: (data: unknown) => void;
    onErrorFn: (error: Error) => void;
}): Promise<void> => {
    try {
        const refreshToken = getRefreshTokenFn();

        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const data = await fetchAccessTokenFn(refreshToken);
        onSuccessFn(data);
    } catch (error) {
        onErrorFn(error instanceof Error ? error : new Error(String(error)));
    }
};

/**
 * Registers a new user.
 */
export const registerUser = async ({
    formData,
    signupFn,
    onSuccessFn,
    onErrorFn
}: {
    formData: SignupBody;
    signupFn: (body: SignupBody) => Promise<unknown>;
    onSuccessFn: (formData: SignupBody) => void;
    onErrorFn: (error: Error) => void;
}): Promise<AuthResult> => {
    try {
        await signupFn(formData);
        onSuccessFn(formData);
        return {success: true};
    } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        onErrorFn(err);
        return {success: false, error: err};
    }
};

/**
 * Authenticates a user with login credentials.
 */
export const authenticateUser = async ({
    formData,
    loginFn,
    storeRefreshTokenFn,
    onSuccessFn,
    onErrorFn
}: {
    formData: LoginBody;
    loginFn: (body: LoginBody) => Promise<AuthResponse>;
    storeRefreshTokenFn: (token: string) => void;
    onSuccessFn: (data: AuthResponse) => void;
    onErrorFn: (error: Error) => void;
}): Promise<AuthResult<AuthResponse>> => {
    try {
        const data = await loginFn(formData);
        storeRefreshTokenFn(data.refreshToken);
        onSuccessFn(data);
        return {success: true, data};
    } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        onErrorFn(err);
        return {success: false, error: err};
    }
};

/**
 * Retrieves a new access token using the refresh token.
 */
export const getAccessToken = async ({
    getRefreshTokenFn,
    fetchAccessTokenFn,
    onSuccessFn,
    onErrorFn
}: {
    getRefreshTokenFn: () => string;
    fetchAccessTokenFn: (token: string) => Promise<unknown>;
    onSuccessFn: (data: unknown) => void;
    onErrorFn: (error: Error) => void;
}): Promise<AuthResult> => {
    try {
        const refreshToken = getRefreshTokenFn();

        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const data = await fetchAccessTokenFn(refreshToken);
        onSuccessFn(data);
        return {success: true, data};
    } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        onErrorFn(err);
        return {success: false, error: err};
    }
};

/**
 * Signs out the current user.
 */
export const signoutUser = async ({
    getRefreshTokenFn,
    logoutFn,
    clearAuthTokensFn,
    onSuccessFn,
    onErrorFn
}: {
    getRefreshTokenFn: () => string;
    logoutFn: (token: string) => Promise<unknown>;
    clearAuthTokensFn: () => void;
    onSuccessFn: (response?: unknown) => void;
    onErrorFn: (error: Error) => void;
}): Promise<AuthResult> => {
    try {
        const refreshToken = getRefreshTokenFn();
        const response = await logoutFn(refreshToken);
        clearAuthTokensFn();
        onSuccessFn(response);
        return {success: true, data: response};
    } catch (error) {
        clearAuthTokensFn();
        const err = error instanceof Error ? error : new Error(String(error));
        onErrorFn(err);
        return {success: false, error: err};
    }
};

/**
 * Signs up a new user.
 */
export const signupUser = async ({
    formData,
    signupFn,
    onSuccessFn,
    onErrorFn
}: {
    formData: SignupBody;
    signupFn: (body: SignupBody) => Promise<unknown>;
    onSuccessFn: () => void;
    onErrorFn: (error: Error) => void;
}): Promise<AuthResult> => {
    try {
        await signupFn(formData);
        onSuccessFn();
        return {success: true};
    } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        onErrorFn(err);
        return {success: false, error: err};
    }
};

/**
 * Activates a user account.
 */
export const activateUser = async ({
    code,
    activateFn,
    onSuccessFn,
    onErrorFn
}: {
    code: string;
    activateFn: (code: string) => Promise<unknown>;
    onSuccessFn: () => void;
    onErrorFn: (error: Error) => void;
}): Promise<AuthResult> => {
    try {
        await activateFn(code);
        onSuccessFn();
        return {success: true};
    } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        onErrorFn(err);
        return {success: false, error: err};
    }
};
