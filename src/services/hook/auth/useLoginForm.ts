import useAuthActions from "@/services/hook/auth/useAuthActions";
import {useAuthStore} from "@/services/store/zustand.js";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {AuthFormProps, AuthPages} from "@/types/authTypes";

/**
 * useLoginForm hook.
 *
 * This hook manages the login form state and handles authentication logic.
 */
export const useLoginForm = ({ setAuthState, authState }: AuthFormProps) => {
    const { setAuthData, resetAuthData, setIsAuthenticated } = useAuthStore();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const navigate = useNavigate();

    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const { authenticate } = useAuthActions();

    useEffect(() => {
        setFormData({ ...formData, ...authState.formData });
    }, [authState.formData]);

    const handleLoginForm = async (event: Event): Promise<void> => {
        event.preventDefault();
        setIsAuthenticating(true);
        setIsError(false);
        setError(null);

        const result = await authenticate(formData);

        if (result.success) {
            setIsAuthenticated(true);
            setAuthData(result.data);
            navigate("/");
        } else {
            resetAuthData();
            setError(result.error);
            setIsError(true);
        }

        setIsAuthenticating(false);
    };

    const handleFormChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const target = event.target as HTMLInputElement;
        const { name, value }: { name: string; value: string } = target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSignupBtn = () => setAuthState({ page: AuthPages.SIGNUP, formData });

    return {
        formData,
        isAuthenticating,
        isError,
        error,
        handleLoginForm,
        handleFormChange,
        handleSignupBtn,
    };
};
