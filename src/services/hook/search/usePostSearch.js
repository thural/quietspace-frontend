import {queryPosts as useQueryPosts} from "@/services/data/usePostData";
import {useEffect, useState} from "react";
import useDebounce from "./useDebounce";

const usePostSearch = (query) => {
    const [postQueryList, setPostQueryResult] = useState([]);
    const fetchPostQuery = useQueryPosts(setPostQueryResult);
    const [prevQuery, setPrevQuery] = useState('');

    const fetchQuery = (value) => {
        if (value && value !== prevQuery) {
            fetchPostQuery.mutate(value);
            setPrevQuery(value);
        } else if (!value) {
            setPostQueryResult([]);
        }
    };

    const debouncedFetchQuery = useDebounce(fetchQuery, 300);

    useEffect(() => {
        debouncedFetchQuery(query);
    }, [query]);

    return { postQueryList, fetchPostQuery };
};

export default usePostSearch;
