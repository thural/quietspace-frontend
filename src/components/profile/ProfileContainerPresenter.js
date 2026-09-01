import { BasePresenter } from '@/core/BasePresenter';
import { getUserById, getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';

export class ProfileContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      followers: null,
      followings: null,
      userPosts: null,
      signedUser: null,
      isLoading: true,
      error: null,
    };
  }

  onInit(props) {
    if (props.userId === undefined) {
      this.setState({ isLoading: false, error: new Error('userId is undefined') });
      return;
    }
    this._loadData(props.userId);
  }

  async _loadData(userId) {
    try {
      const [user, followers, followings, userPosts] = await Promise.all([
        getUserById(userId),
        getFollowers(userId),
        getFollowings(userId),
        getPostsByUserId(userId)
      ]);

      const signedUser = getSignedUser();
      this.setState({ user, followers, followings, userPosts, signedUser, isLoading: false, error: null });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setProfileData({
        user: nextState.user,
        followers: nextState.followers,
        followings: nextState.followings,
        userPosts: nextState.userPosts,
        signedUser: nextState.signedUser,
      });
    }
  }

  toggleFollowers() {
    this.view.toggleFollowers();
  }

  toggleFollowings() {
    this.view.toggleFollowings();
  }
}

export default ProfileContainerPresenter;
