import React, {forwardRef} from 'react';

const withForwardedRefAndErrBoundary = (Component) => {
    return forwardRef((props, ref) => (
        <Component {...props} forwardedRef={ref} />
    ));
};

export default withForwardedRefAndErrBoundary;
