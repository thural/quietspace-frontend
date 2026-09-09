import { authService } from "@/services/auth/AuthService";
import { loginFormService } from "@/services/auth/LoginFormService";
import { signupFormService } from "@/services/auth/SignupFormService";
import { activationFormService } from "@/services/auth/ActivationFormService";
import { signoutService } from "@/services/auth/SignoutService";

export const tokenRefreshService = () => {
  return {
    loadAccessToken: () => authService.startTokenAutoRefresh(),
    stopTokenAutoRefresh: () => authService.stopTokenAutoRefresh(),
    fetchAndRefreshToken: () => authService.fetchAndRefreshToken(),
    get isTokenRefreshing() {
      // This would need to be tracked in the service
      return false;
    },
    get tokenRefreshError() {
      return null;
    },
    get lastTokenRefreshData() {
      return null;
    },
  };
};

export const jwtAuthService = (refreshInterval) => {
  const tokenRefresh = tokenRefreshService();
  return {
    ...tokenRefresh,
    authenticate: (formData) => loginFormService.submitLogin(formData),
    signup: (formData) => signupFormService.submitSignup(formData),
    activate: (code) => activationFormService.submitActivation(code),
    signout: () => signoutService.execute(),
  };
};

export const loginFormServiceCompat = ({ setAuthState, authState }) => {
  let formData = { email: '', password: '' };

  if (authState.formData) {
    formData = { ...formData, ...authState.formData };
  }

  const handleLoginForm = async (event) => {
    event.preventDefault();
    // The actual implementation is in LoginFormService
    // This is just a compatibility layer
    const result = await loginFormService.submitLogin(formData);
    return result;
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    formData = { ...formData, [name]: value };
  };

  const handleSignupBtn = () => setAuthState({ page: 'signup', formData });

  return {
    formData,
    get isAuthenticating() { return false; },
    get isError() { return false; },
    get error() { return null; },
    handleLoginForm,
    handleFormChange,
    handleSignupBtn,
  };
};

export const signupFormServiceCompat = (setAuthState, authState) => {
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
      error = "Passwords don't match, please try again";
      isError = true;
      formData = { ...formData, confirmPassword: '' };
    } else {
      isLoading = true;
      isError = false;
      error = null;

      const result = await signupFormService.submitSignup(formData);

      if (result.success) {
        setAuthState({ page: 'activation', formData });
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

  const handleLoginClick = () => setAuthState({ page: 'login', formData });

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

export const activationFormServiceCompat = ({ setAuthState, authState }) => {
  let noticeMessage = '';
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

  const resetTimer = () => {
    startTimer();
  };

  startTimer();

  const tokenTimer = { timeLeft: timerState, resetTimer };

  const handleResendCode = () => {
    activationFormService.resendCode(authState.formData?.email);
    tokenTimer.resetTimer();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await activationFormService.submitActivation(formData.activationCode);

    if (result.success) {
      noticeMessage = 'account has been activated, please login to continue';
      setAuthState({ ...authState, page: 'login' });
    }
  };

  const handleChange = (value) => {
    formData = { ...formData, activationCode: value };
  };

  return {
    formData,
    tokenTimer,
    authState,
    noticeMessage,
    handleSubmit,
    handleChange,
    handleResendCode,
  };
};

export const signoutServiceCompat = () => {
  let isLoading = false;
  let isError = false;
  let error = null;

  const execute = async () => {
    isLoading = true;
    isError = false;
    error = null;

    try {
      const result = await signoutService.execute();

      if (result.success) {
        // RouterService.navigatePath('/login'); // Navigation should be in presenter
      } else {
        error = result.error;
        isError = true;
      }
    } catch (err) {
      error = err;
      isError = true;
    }

    isLoading = false;
  };

  execute();

  return {
    get isLoading() { return isLoading; },
    get isError() { return isError; },
    get error() { return error; }
  };
};