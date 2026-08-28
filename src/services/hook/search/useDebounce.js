import {useCallback, useRef} from "react";

const useDebounce = (func, wait) => {
    const timeoutRef = useRef(undefined);

    const debouncedFunc = useCallback((...args) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = window.setTimeout(() => {
            func(...args);
        }, wait);
    }, [func, wait]);

    return debouncedFunc;
};

export default useDebounce
