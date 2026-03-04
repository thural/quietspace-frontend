import { ReactNode } from 'react';
import { BaseClassComponent } from '../base/BaseClassComponent';
import { IUserQueryItemProps, IUserQueryItemState } from './UserQueryItem/interfaces/IUserQueryItem';
import { createUserQueryItemContainerStyles } from './UserQueryItem/styles/UserQueryItem.styles';

/**
 * UserQueryItem Component
 * 
 * Enterprise-grade user query item component with theme integration,
 * text highlighting, and status indicators.
 */
export class UserQueryItem extends BaseClassComponent<IUserQueryItemProps, IUserQueryItemState> {
    static defaultProps: Partial<IUserQueryItemProps> = {
        hasFollowToggle: false
    };

    protected override getInitialState(): Partial<IUserQueryItemState> {
        return {};
    }

    protected override renderContent(): ReactNode {
        const {
            data,
            hasFollowToggle = false,
            handleItemClick,
            children,
            className,
            testId,
            theme
        } = this.props;

        if (!theme) {
            throw new Error('UserQueryItem component requires a theme prop');
        }

        const styles = createUserQueryItemContainerStyles(theme);

        return (
            <div
                className={`${styles} ${className || ''}`}
                onClick={handleItemClick}
                data-testid={testId}
            >
                <div className="user-info">
                    <div className="user-name">
                        {data.name || data.username}
                    </div>

                    {data.email && (
                        <div className="user-email">
                            {data.email}
                        </div>
                    )}
                </div>

                {children && (
                    <div className="user-actions">
                        {children}
                    </div>
                )}
            </div>
        );
    }
}

export default UserQueryItem;
