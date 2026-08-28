import {useCallback, useState} from "react";

const useMultiSelect = () => {
    const [selectedItems, setSelectedItems] = useState([]);

    const toggleSelection = useCallback((item) => {
        setSelectedItems(prevSelected =>
            prevSelected.includes(item)
                ? prevSelected.filter(selectedItem => selectedItem !== item)
                : [...prevSelected, item]
        );
    }, []);

    return { selectedItems, toggleSelection, setSelectedItems };
};

export default useMultiSelect;
