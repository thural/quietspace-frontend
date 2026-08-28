import React, {useEffect, useState} from 'react';

const useComponentHeight = (ref) => {
    const [height, setHeight] = useState(0);

    useEffect(() => {
        if (ref.current) {
            const updateHeight = () => {
                setHeight(ref.current.clientHeight);
            };

            updateHeight();

            window.addEventListener('resize', updateHeight);

            return () => {
                window.removeEventListener('resize', updateHeight);
            };
        }
    }, [ref]);

    return height;
};

export default useComponentHeight;
