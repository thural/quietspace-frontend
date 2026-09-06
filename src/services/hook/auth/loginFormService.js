import {authenticate} from './authActionsService';
import {useAuthStore} from '@/modules/store/stores.js';
import {AuthPages} from '@/constants/domainTypes';
import {emit, EVENT} from '@/core/EventBus';

const loginFormService = ({ setAuthState, authState }) => {
    let formData = { email: '', password: '' };

    if (authState.formData) {
        formData = { ...formData, ...authState.formData };
    }

    const handleLoginForm = async (event) => {
        event.preventDefault();
        useAuthStore.setState({ isLoading: true, isError: false, error: null });
        emit(EVENT.AUTH_LOGIN_STARTED, { email: formData.email });

        const result = await authenticate(formData);

        if (result.success) {
            useAuthStore.setState({ isAuthenticated: true });
            useAuthStore.getState().setAuthData(result.data);
            // USER_LOGIN is now emitted by the store's setAuthData wrapper.
        } else {
            useAuthStore.getState().resetAuthData();
            useAuthStore.setState({ error: result.error, isError: true });
            emit(EVENT.AUTH_LOGIN_FAILED, { error: result.error, email: formData.email });
        }

        useAuthStore.setState({ isLoading: false });
    };

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        formData = { ...formData, [name]: value };
    };

    const handleSignupBtn = () => setAuthState({ page: AuthPages.SIGNUP, formData });

    return {
        formData,
        get isAuthenticating() {
            return useAuthStore.getState().isLoading;
        },
        get isError() {
            return useAuthStore.getState().isError;
        },
        get error() {
            return useAuthStore.getState().error;
        },
        handleLoginForm,
        handleFormChange,
        handleSignupBtn,
    };
};

export { loginFormService };
