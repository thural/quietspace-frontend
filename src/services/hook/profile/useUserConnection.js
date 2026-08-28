import {useState} from "react";

const useUserConnection = (userFetch) => {
    if (userFetch.data === undefined) throw new Error("userFetch data is undefined");

    const content = userFetch.data?.pages.flatMap((page) => page.content);
    const [queryResult, setQueryResult] = useState(content);

    const filterByQuery = (value) => {
        return content.filter(f => (f.username.includes(value) || f.email.includes(value)));
    }

    const handleInputChange = (event) => {
        event.preventDefault();
        const value = event.target.value;
        if (value.length) {
            setQueryResult(filterByQuery(value));
        } else {
            setQueryResult(content);
        }
    }

    const handleItemClick = (event) => {
        event.preventDefault();
        event.stopPropagation();
        console.log("connections item was clicked");
    }

    const handleInputFocus = (event) => {
        event.preventDefault();
    }

    const handleInputBlur = (event) => {
        event.preventDefault();
    }

    return {
        queryResult,
        handleInputChange,
        handleItemClick,
        handleInputFocus,
        handleInputBlur
    }
}

export default useUserConnection;
