import { PureComponent, ReactNode } from 'react';
import { ErrorContainer } from '@quiet-space/ui-library';
import ErrorMessage from './ErrorMessage';
import { PiWarningCircleBold } from "react-icons/pi";

interface IErrorComponentProps {
    message: string | undefined | null;
    className?: string;
}

class ErrorComponent extends PureComponent<IErrorComponentProps> {
    public override render(): ReactNode {
        const { message } = this.props;

        return (
            <ErrorContainer className={this.props.className || ''}>
                <PiWarningCircleBold />
                <ErrorMessage>{message}</ErrorMessage>
            </ErrorContainer>
        );
    }
}

export default ErrorComponent;