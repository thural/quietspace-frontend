import React, {useCallback, useState} from 'react';

export const useSearchQuery = (
    queryFn,
    options
) => {
    const [focused, setFocused] = useState(false);
    const [queryResult, setQueryResult] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleQuerySubmit = useCallback(async (value) => {
        const minQueryLength = options?.minQueryLength ?? 1;
        const debounceTime = options?.debounceTime ?? 1000;

        if (isSubmitting || value.length < minQueryLength) return;

        setIsSubmitting(true);
        queryFn(value);

        setTimeout(() => {
            setIsSubmitting(false);
        }, debounceTime);
    }, [queryFn, isSubmitting, options]);

    const handleInputChange = useCallback((event) => {
        const value = event.target.value;
        setFocused(true);

        if (value.length) {
            handleQuerySubmit(value);
        } else {
            setQueryResult([]);
        }
    }, [handleQuerySubmit]);

    const handleKeyDown = useCallback((event) => {
        if (event.key === 'Escape') setFocused(false);
    }, []);

    const handleInputFocus = useCallback(() => setFocused(true), []);

    const handleInputBlur = useCallback((event, resultListRef) => {
        if (resultListRef.current && resultListRef.current.contains(event.relatedTarget)) return;
    }, []);

    return {
        focused,
        queryResult,
        isSubmitting,
        setQueryResult,
        handleQuerySubmit,
        handleInputChange,
        handleKeyDown,
        handleInputFocus,
        handleInputBlur,
    };
};

export default useSearchQuery;
