import {useEffect, useState} from 'react';

const usePlaceholderCount = (placeholderHeight) => {
    const [placeholders, setPlaceholders] = useState(0);

    useEffect(() => {
        const calculatePlaceholders = () => {
            const windowHeight = window.innerHeight;
            const numPlaceholders = Math.ceil(windowHeight / placeholderHeight);
            setPlaceholders(numPlaceholders);
        };

        calculatePlaceholders();

        window.addEventListener('resize', calculatePlaceholders);

        return () => {
            window.removeEventListener('resize', calculatePlaceholders);
        };
    }, [placeholderHeight]);

    return placeholders;
};

export default usePlaceholderCount;
