import ErrorComponent from "@/shared/errors/ErrorComponent";
import Overlay from "@/shared/Overlay";
import { useCurrentProfile } from "@features/feed/application/hooks/useUserProfile";
import withErrorBoundary from "@shared/hooks/withErrorBoundary";
import { Button } from "../../shared/ui/components";
import DefaultContainer from "@/shared/DefaultContainer";
import { PiSignOut } from "react-icons/pi";
import { Link } from "react-router-dom";
import { Container } from "@/shared/ui/components/layout/Container";
import LoaderStyled from "@/shared/LoaderStyled";
// import UserConnections from "./components/connections/UserConnections";
import FollowsSection from "./components/follow-section/FollowSection";
import ProfileControls from "./components/profile-controls/ProfileControls";
import UserProfileTabs from "./components/tabs/UserProfileTabs";
import UserDetailsSection from "./components/user-details/UserDetailsSection";
import { BaseClassComponent, IBaseComponentProps } from "@/shared/components/base/BaseClassComponent";
import { ReactNode } from "react";

/**
 * Props for UserProfileContainer component
 */
interface IUserProfileContainerProps extends IBaseComponentProps {
    // No additional props needed
}

/**
 * State for UserProfileContainer component
 */
interface IUserProfileContainerState {
    hookData: any;
    hookError: Error | null;
    isLoading: boolean;
    isError: boolean;
    error: string | null;
}

/**
 * UserProfileContainer component.
 * 
 * This component fetches and displays current user's profile, including their details, followers, and followings.
 * It handles loading states, errors, and provides functionality for signing out and navigating to profile settings.
 * 
 * Converted to class-based component following enterprise patterns with proper state management
 * and lifecycle handling.
 * 
 * @author QuietSpace Team
 * @version 1.0.0
 * @since 2023-01-01
 */
class UserProfileContainer extends BaseClassComponent<IUserProfileContainerProps, IUserProfileContainerState> {

    protected override getInitialState(): Partial<IUserProfileContainerState> {
        return {
            hookData: null,
            hookError: null,
            isLoading: true,
            isError: false,
            error: null
        };
    }

    protected override onMount(): void {
        super.onMount();
        this.initializeProfileData();
    }

    private initializeProfileData(): void {
        try {
            const hookData = useCurrentProfile();
            this.safeSetState({
                hookData,
                hookError: null,
                isLoading: false,
                isError: false,
                error: null
            });
        } catch (error) {
            console.error('Error initializing profile data:', error);
            const errorMessage = `error loading user profile data: ${(error as Error).message}`;
            this.safeSetState({
                hookError: error as Error,
                isLoading: false,
                isError: true,
                error: errorMessage
            });
        }
    }

    private getProfileData() {
        const { hookData } = this.state;
        if (!hookData) {
            return {
                signedUser: undefined,
                userPosts: { isLoading: true },
                followers: { isLoading: true },
                followings: { isLoading: true },
                followingsCount: 0,
                followersCount: 0,
                viewFollowers: false,
                viewFollowings: false,
                toggleFollowings: () => { },
                toggleFollowers: () => { },
                handleSignout: () => { }
            };
        }

        return hookData;
    }

    protected override renderContent(): ReactNode {
        const { hookError, isLoading, isError, error } = this.state;

        if (hookError) {
            return <ErrorComponent message={error || 'Error loading profile data'} />;
        }

        if (isError) {
            return <ErrorComponent message={error || 'Error loading profile data'} />;
        }

        if (isLoading) {
            return <LoaderStyled />;
        }

        const {
            signedUser,
            userPosts,
            followers,
            followings,
            followingsCount,
            followersCount,
            viewFollowers,
            viewFollowings,
            toggleFollowings,
            toggleFollowers,
            handleSignout
        } = this.getProfileData();

        // Show a loader while data is being fetched
        if (signedUser === undefined || userPosts.isLoading || followers.isLoading || followings.isLoading) {
            return <LoaderStyled />;
        }

        return (
            <DefaultContainer>
                <UserDetailsSection user={signedUser} /> {/* Display user details */}
                <FollowsSection {...this.getProfileData()}>
                    <div className="signout-icon" onClick={handleSignout} style={{ cursor: 'pointer' }}>
                        <PiSignOut /> {/* Sign out icon */}
                    </div>
                </FollowsSection>
                {/* Overlay for displaying followings */}
                <Overlay isOpen={viewFollowings && !!followingsCount} onClose={toggleFollowings}>
                    {/* <UserConnections userFetch={followings} title="followings" toggleView={toggleFollowings} /> */}
                </Overlay>
                {/* Overlay for displaying followers */}
                <Overlay isOpen={viewFollowers && !!followersCount} onClose={toggleFollowers}>
                    {/* <UserConnections userFetch={followers} title="followers" toggleView={toggleFollowers} /> */}
                </Overlay>
                <ProfileControls>
                    <Link style={{ width: "100%", textDecoration: "none" }} to="/settings">
                        <Button
                            variant="secondary"
                            fullWidth
                        >
                            Edit Profile
                        </Button>
                    </Link>
                </ProfileControls>
                <UserProfileTabs userId={signedUser.id} /> {/* Render user profile tabs */}
            </DefaultContainer>
        );
    }
}

export default withErrorBoundary(UserProfileContainer);