import {extractRefreshToken, validateRefreshToken} from '@/utils/jwtAuthUtils';
import {fetchActivation, fetchLogin, fetchLogout, fetchSignup} from '@/api/requests/authRequests';
import {clearAuthTokens, getRefreshToken, setRefreshToken} from '@/utils/authStoreUtils';
import {toResult} from '@/utils/resultUtils';

const authenticate = async (formData) => {
    const result = await toResult(() => fetchLogin(formData));
    if (result.success) {
        setRefreshToken(extractRefreshToken(result.data));
    }
    return result;
};

const signup = async (formData) => {
    return toResult(() => fetchSignup(formData));
};

const activate = async (code) => {
    return toResult(() => fetchActivation(code));
};

const signout = async () => {
    const refreshToken = validateRefreshToken(getRefreshToken());
    const result = await toResult(() => fetchLogout(refreshToken));
    clearAuthTokens();
    return result;
};

export { authenticate, signup, activate, signout };
