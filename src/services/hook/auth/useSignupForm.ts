import {AuthPages, AuthState, SetAuthState, SignupBody} from "@/types/authTypes";
import useAuthActions from "@/services/hook/auth/useAuthActions";
import {ChangeEvent, useEffect, useState} from "react";

/**
 * useSignupForm hook.
 *
 * This hook manages the signup form state and handles the signup process.
 */
export const useSignupForm = (setAuthState: SetAuthState, authState: AuthState) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [formData, setFormData] = useState<SignupBody>({
        username: '',
        firstname: '',
        lastname: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const { signup } = useAuthActions();

    useEffect(() => {
        setFormData({ ...formData, ...authState.formData });
    }, [authState.formData]);

    const handleSubmit = async (event: SubmitEvent) => {
        const { password, confirmPassword } = formData;
        event.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords don't match, please try again");
            setFormData((prev) => {
                const newData: SignupBody = { ...prev };
                newData.confirmPassword = '';
                return newData;
            });
        } else {
            setIsLoading(true);
            setIsError(false);
            setError(null);

            const result = await signup(formData);

            if (result.success) {
                setAuthState({ page: AuthPages.ACTIVATION, formData });
            } else {
                setError(result.error);
                setIsError(true);
            }

            setIsLoading(false);
        }
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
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
