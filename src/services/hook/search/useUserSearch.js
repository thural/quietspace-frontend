import {queryUsers as useQueryUsers} from "@/services/data/useUserData";
import {useEffect, useState} from "react";
import useDebounce from "./useDebounce";

const useUserSearch = (query) => {
    const [userQueryList, setUserQueryResult] = useState([]);
    const fetchUserQuery = useQueryUsers(setUserQueryResult);
    const [prevQuery, setPrevQuery] = useState('');

    const fetchQuery = (value) => {
        if (value && value !== prevQuery) {
            fetchUserQuery.mutate(value);
            setPrevQuery(value);
        } else if (!value) {
            setUserQueryResult([]);
        }
    };

    const debouncedFetchQuery = useDebounce(fetchQuery, 300);

    useEffect(() => {
        debouncedFetchQuery(query);
    }, [query]);

    return { userQueryList, fetchUserQuery };
};

export default useUserSearch;
