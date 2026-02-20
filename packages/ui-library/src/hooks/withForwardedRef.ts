/**
 * withForwardedRef HOC
 * 
 * A simple Higher-Order Component that forwards refs to child components.
 */

import React, { forwardRef, ReactNode } from 'react';

/**
 * Simple HOC for forwarding refs
 */
function withForwardedRef(WrappedComponent: any) {
  const ForwardedComponent = forwardRef((props: any, ref: any) => {
    const { children, ...restProps } = props;
    return <WrappedComponent { ...restProps } ref = { ref } />;
  });

  ForwardedComponent.displayName = `withForwardedRef(${WrappedComponent.displayName || WrappedComponent.name})`;

  return ForwardedComponent;
}

export default withForwardedRef;
