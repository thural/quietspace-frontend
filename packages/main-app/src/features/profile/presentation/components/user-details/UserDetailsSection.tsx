import { cx } from '@emotion/css';
import { createContainerStyles, createHeaderStyles, createTitleStyles, createContentStyles } from "../styles/UserDetailsSectionStyles";
import { UserProfileResponse, UserResponse } from "@/features/profile/data/models/user";
import { isUserProfile } from "@/shared/utils/typeUtils";
import { BaseClassComponent, IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Default theme tokens for fallback
 */
const defaultTheme = {
    spacing: { md: '1rem', sm: '0.5rem' },
    typography: { fontSize: { xl: '1.5rem' } },
    colors: { text: { primary: '#000' } }
};

/**
 * Props for UserDetailsSection component
 */
interface IUserDetailsSectionProps extends IBaseComponentProps {
    user: UserResponse | UserProfileResponse;
    theme?: any; // Optional theme prop
}

/**
 * State for UserDetailsSection component
 */
interface IUserDetailsSectionState {
    bio: string;
}

/**
 * UserDetailsSection component.
 * 
 * This component displays user details including their username and bio.
 * It also renders the user's avatar. The bio is derived based on the type of user data provided.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling. Uses @emotion/css for styling with theme integration.
 */
class UserDetailsSection extends BaseClassComponent<IUserDetailsSectionProps, IUserDetailsSectionState> {

    protected override getInitialState(): Partial<IUserDetailsSectionState> {
        const { user } = this.props;
        return {
            bio: isUserProfile(user) ? user.settings.bio : (user as UserResponse).bio
        };
    }

    protected override onUpdate(prevProps: IUserDetailsSectionProps, _prevState: IUserDetailsSectionState): void {
        const { user } = this.props;
        const { user: prevUser } = prevProps;

        // Update bio if user data changes
        if (user !== prevUser) {
            const newBio = isUserProfile(user) ? user.settings.bio : (user as UserResponse).bio;
            if (newBio !== this.state.bio) {
                this.safeSetState({ bio: newBio });
            }
        }
    }

    protected override renderContent(): ReactNode {
        const { user, className, theme = defaultTheme } = this.props;
        const { bio } = this.state;

        // Create styles using theme
        const containerStyles = createContainerStyles(theme);
        const headerStyles = createHeaderStyles(theme);
        const titleStyles = createTitleStyles(theme);
        const contentStyles = createContentStyles(theme);

        return (
            <div className={cx(containerStyles, className)}>
                <div className={headerStyles}>
                    <h2 className={titleStyles}>{user.username}</h2>
                </div>
                <div className={contentStyles}>
                    <div style={{
                        whiteSpace: "pre-wrap",
                        lineHeight: "1.25rem",
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }}>
                        {bio || ''}
                    </div>
                </div>
                <div style={{
                    width: '6rem',
                    height: '6rem',
                    borderRadius: '50%',
                    background: '#ccc',
                    flexShrink: 0
                }} />
            </div>
        );
    }
}

export default UserDetailsSection;