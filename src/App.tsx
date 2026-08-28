import {lazy, Suspense, useEffect} from "react";
import {ThemeProvider} from "react-jss";
import {useNavigate} from "react-router-dom";
import {Frame} from "stompjs";

import '@mantine/core/styles.css';
import './styles/App.css';

import {darkTheme, lightTheme} from "@/theme";
import LoaderStyled from "./components/shared/LoaderStyled";
import LoadingFallback from "./LoadingFallback";
import RoutesConfig from "./RoutesConfig";
import {useGetChats} from "./services/data/useChatData";
import {useGetNotifications} from "./services/data/useNotificationData";
import {useGetCurrentUser} from "./services/data/useUserData";
import useJwtAuth from "./services/hook/auth/useJwtAuth";
import useNotificationSocket from "./services/hook/notification/useNotificationSocket";
import useUserStatusSocket from "./services/hook/chat/useUserStatusSocket";
import useTheme from "./services/hook/shared/useTheme";
import useChatSocket from "./services/socket/useChatSocket";
import {useStompClient} from "./services/socket/useStompClient";
import {useAuthStore} from "./services/store/zustand";
import {getLocalThemeMode} from "./utils/localStorageUtils";

// Lazy-loaded components for better performance
const NavBar = lazy(() => import("./components/navbar/Navbar"));
const AuthPage = lazy(() => import("./pages/auth/AuthPage"));

/**
 * Main application component.
 */
const App = (): JSX.Element => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const { isLoading: isUserLoading, isError: isUserError } = useGetCurrentUser();
    const { isAuthenticated, setIsAuthenticated, setAuthData } = useAuthStore();
    const isDarkMode = getLocalThemeMode();
    const storedTheme = isDarkMode ? darkTheme : lightTheme;

    useStompClient({ onError: (message: Frame | string) => console.error(message) });
    useChatSocket();
    useGetNotifications();
    useNotificationSocket();
    useUserStatusSocket();
    useGetChats();

    const { loadAccessToken, lastTokenRefreshData, tokenRefreshError } = useJwtAuth();

    useEffect(() => {
        if (lastTokenRefreshData) {
            setAuthData(lastTokenRefreshData);
            setIsAuthenticated(true);
        }
    }, [lastTokenRefreshData]);

    useEffect(() => {
        if (tokenRefreshError) {
            console.error(tokenRefreshError);
            navigate("/signin");
        }
    }, [tokenRefreshError]);

    useEffect(() => {
        loadAccessToken();
    }, []);

    return (
        <ThemeProvider theme={theme ? theme : storedTheme}>
            {isUserLoading ? (
                <LoadingFallback />
            ) : !isAuthenticated || isUserError ? (
                <Suspense fallback={<LoadingFallback />}>
                    <AuthPage />
                </Suspense>
            ) : (
                <>
                    <NavBar />
                    <Suspense fallback={<LoaderStyled />}>
                        <RoutesConfig />
                    </Suspense>
                </>
            )}
        </ThemeProvider>
    );
};

export default App;
