import {fetchResendCode} from "@/api/requests/authRequests";
import {ActivationFormProps, AuthPages} from "@/types/authTypes";
import {useState} from "react";
import {useTimer} from "../common/useTimer";
import useAuthActions from "./useAuthActions";

export const useActivationForm = ({ setAuthState, authState }: ActivationFormProps) => {
    const activationNotice = (message: string) => alert(message);
    const [formData, setFormData] = useState({ activationCode: "" });
    const tokenTimer = useTimer(15 * 60 * 1000);

    const { activate } = useAuthActions();

    const handleResendCode = (): void => {
        fetchResendCode(authState.formData.email);
        tokenTimer.resetTimer();
    };

    const handleSubmit = async (event: Event): Promise<void> => {
        event.preventDefault();
        const result = await activate(formData.activationCode);

        if (result.success) {
            activationNotice("account has been activated, please login to continue");
            setAuthState({ ...authState, page: AuthPages.LOGIN });
        }
    };

    const handleChange = (value: string): void => {
        setFormData({ ...formData, activationCode: value });
    };

    return {
        formData,
        tokenTimer,
        authState,
        handleSubmit,
        handleChange,
        handleResendCode,
    };
};
