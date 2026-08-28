import {useCallback, useState} from "react";

const useFormInput = (
    initialValue,
    options = { preventDefault: true }
) => {
    const [value, setValue] = useState(initialValue);

    const handleChange = useCallback((e) => {
        if (options.preventDefault) {
            e.preventDefault();
            e.stopPropagation();
        }
        setValue(e.target.value);
    }, [options.preventDefault]);

    return { value, setValue, handleChange };
};

export default useFormInput;
