import {fetchResendCode} from '@/api/requests/authRequests';
import {activate} from './authActionsService';

const AuthPages = {
    LOGIN: 'LOGIN',
    SIGNUP: 'SIGNUP',
    ACTIVATION: 'ACTIVATION',
};

const activationFormService = ({ setAuthState, authState }) => {
    const activationNotice = (message) => alert(message);
    let formData = { activationCode: '' };

    const calculateTimeLeft = (period) => {
        const difference = period - +new Date();
        if (difference > 0) return {
            hasTimeOut: false,
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
        return { hasTimeOut: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    let timerIntervalId = 0;
    let timerState = { days: 0, hours: 0, minutes: 0, seconds: 0, hasTimeOut: false };

    const startTimer = () => {
        const expireDate = 15 * 60 * 1000 + +new Date();
        timerState = calculateTimeLeft(expireDate);
        if (timerIntervalId) clearInterval(timerIntervalId);
        timerIntervalId = setInterval(() => {
            timerState = calculateTimeLeft(expireDate);
        }, 1000);
    };

    startTimer();

    const resetTimer = () => {
        startTimer();
    };

    const tokenTimer = { timeLeft: timerState, resetTimer };

    const handleResendCode = () => {
        fetchResendCode(authState.formData.email);
        tokenTimer.resetTimer();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const result = await activate(formData.activationCode);

        if (result.success) {
            activationNotice('account has been activated, please login to continue');
            setAuthState({ ...authState, page: AuthPages.LOGIN });
        }
    };

    const handleChange = (value) => {
        formData = { ...formData, activationCode: value };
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

export { activationFormService };
