
import { PureComponent, ReactNode } from 'react';
import { Link } from "react-router-dom";

export interface ICustomLinkProps {
    to: string;
    text?: string;
    Component?: ReactNode;
}

class CustomLink extends PureComponent<ICustomLinkProps> {
    override render(): ReactNode {
        const { to, Component } = this.props;

        return (
            <Link to={to}>
                {Component}
            </Link>
        );
    }
}

export default CustomLink;