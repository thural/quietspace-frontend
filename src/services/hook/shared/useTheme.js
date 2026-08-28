import {useThemeStore} from "@/services/store/zustand.js";
import {darkTheme, lightTheme} from "@/theme";
import {getLocalThemeMode, setLocalThemeMode} from "@/utils/localStorageUtils";
import {useEffect} from "react";

const useTheme = () => {
    const { data: isDarkMode, setThemeStore } = useThemeStore();
    const themeMode = getLocalThemeMode();

    useEffect(() => {
        setThemeStore(themeMode);
    }, [setThemeStore, themeMode]);

    const setThemeMode = (isChecked) => {
        setLocalThemeMode(isChecked);
        setThemeStore(isChecked);
        window.location.reload();
    };

    const theme = isDarkMode ? darkTheme : lightTheme;

    return { theme, setThemeMode, isDarkMode, setLocalThemeMode };
};

export default useTheme;
