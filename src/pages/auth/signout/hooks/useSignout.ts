import useAuthActions from "@/services/hook/auth/useAuthActions";
import useTokenRefresh from "@/services/hook/auth/useTokenRefresh";
import {useAuthStore} from "@/services/store/zustand.js";
import {useQueryClient} from "@tanstack/react-query";
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";

/**
 * Custom hook for handling user sign-out functionality.
 */
export const useSignout = () => {
    const { resetAuthData, setIsAuthenticated } = useAuthStore();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const { signout } = useAuthActions();
    const { stopTokenAutoRefresh } = useTokenRefresh();

    useEffect(() => {
        const handleSignout = async () => {
            setIsLoading(true);
            setIsError(false);
            setError(null);

            stopTokenAutoRefresh();
            const result = await signout();

            if (result.success) {
                queryClient.clear();
                resetAuthData();
                setIsAuthenticated(false);
                navigate("/login");
            } else {
                resetAuthData();
                setError(result.error);
                setIsError(true);
            }

            setIsLoading(false);
        };

        handleSignout();
    }, []);

    return { isLoading, isError, error };
};
