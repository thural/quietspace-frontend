import {signup} from '@/services/hook/auth/authActionsService';

const AuthPages = {
    LOGIN: 'LOGIN',
    SIGNUP: 'SIGNUP',
    ACTIVATION: 'ACTIVATION',
};

const signupFormService = (setAuthState, authState) => {
    let formData = {
        username: '',
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        confirmPassword: '',
    };

    if (authState.formData) {
        formData = { ...formData, ...authState.formData };
    }

    let isLoading = false;
    let isError = false;
    let error = null;

    const handleSubmit = async (event) => {
        const { password, confirmPassword } = formData;
        event.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords don't match, please try again");
            formData = { ...formData, confirmPassword: '' };
        } else {
            isLoading = true;
            isError = false;
            error = null;

            const result = await signup(formData);

            if (result.success) {
                setAuthState({ page: AuthPages.ACTIVATION, formData });
            } else {
                error = result.error;
                isError = true;
            }

            isLoading = false;
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        formData = { ...formData, [name]: value };
    };

    const handleLoginClick = () => setAuthState({ page: AuthPages.LOGIN, formData });

    return {
        isLoading,
        isError,
        error,
        formData,
        handleSubmit,
        handleChange,
        handleLoginClick,
    };
};

export { signupFormService };
