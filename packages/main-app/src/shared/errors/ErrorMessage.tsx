import { CenterContainer } from "@/shared/ui/components/layout/CenterContainer";
import { GenericWrapper } from "@shared-types/sharedComponentTypes";
import { Text } from '@quiet-space/ui-library';
import React, { PureComponent, ReactNode } from 'react';

interface IErrorMessageProps extends GenericWrapper {
    children?: ReactNode;
}

class ErrorMessage extends PureComponent<IErrorMessageProps> {
    render(): ReactNode {
        const { children } = this.props;

        return (
            <CenterContainer>
                <Text variant="body2">{children}</Text>
            </CenterContainer>
        );
    }
}

export default ErrorMessage;