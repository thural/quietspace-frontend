import {useCallback, useEffect, useRef, useState} from "react";
import useUserSearch from "./useUserSearch";
import usePostSearch from "./usePostSearch";

const useSearch = () => {
    const queryInputRef = useRef(null);
    const [focused, setFocused] = useState(false);
    const [userQuery, setUserQuery] = useState('');
    const [postQuery, setPostQuery] = useState('');

    const { userQueryList, fetchUserQuery } = useUserSearch(userQuery);
    const { postQueryList, fetchPostQuery } = usePostSearch(postQuery);

    const handleInputChange = useCallback((event) => {
        event.preventDefault();
        event.stopPropagation();
        const value = event.target.value.trim();

        setUserQuery(value);
        setFocused(!!value);
    }, []);

    const handleKeyDown = useCallback((event) => {
        if (event.key === 'Escape') setFocused(false);

        if (queryInputRef.current === null || !queryInputRef.current.value.length) return;

        if (event.key === 'Enter') {
            const value = queryInputRef.current.value.trim();
            setPostQuery(value);
        }
    }, []);

    useEffect(() => {
        if (!userQueryList.length) setFocused(false);
    }, [userQueryList]);

    const handleInputFocus = useCallback((event) => {
        event.preventDefault();
        event.stopPropagation();
        if (event.target.value.length) setFocused(true);
    }, []);

    const handleInputBlur = useCallback((event) => {
        console.log("(!) unhandled input blur event", event.target.value);
    }, []);

    return {
        queryInputRef,
        focused,
        userQueryList,
        postQueryList,
        handleInputChange,
        handleKeyDown,
        handleInputFocus,
        handleInputBlur,
        setUserQuery,
        fetchUserQuery,
        fetchPostQuery
    };
};

export default useSearch;
