import React, {useEffect, useRef, useState} from 'react';
import ReactDOM from 'react-dom/client';

const useComponentInitialHeight = (component) => {
    const [height, setHeight] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        const container = document.createElement('div');
        document.body.appendChild(container);
        const root = ReactDOM.createRoot(container);

        root.render(
            <div ref={containerRef} style={{ visibility: 'hidden', position: 'absolute' }}>
                {component}
            </div>
        );

        const measureHeight = () => {
            if (containerRef.current) {
                setHeight(containerRef.current.clientHeight);
                if (container.parentNode === document.body) {
                    document.body.removeChild(container);
                }
            }
        };

        requestAnimationFrame(measureHeight);

        return () => {
            if (container.parentNode === document.body) {
                document.body.removeChild(container);
            }
        };
    }, [component]);

    return height;
};

export default useComponentInitialHeight;
