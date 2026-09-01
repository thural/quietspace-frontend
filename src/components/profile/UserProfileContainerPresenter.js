import { BasePresenter } from '@/core/BasePresenter';
import { getFollowers, getFollowings } from '@/services/data/useUserData.js';
import { getPostsByUserId } from '@/services/data/usePostData.js';
import { getSignedUser } from '@/api/queries/useUserQueryCache.js';
import { emit, EVENT } from '@/core/EventBus.js';

export class UserProfileContainerPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      userPosts: null,
      followers: null,
      followings: null,
      signedUser: null,
      isLoading: true,
      error: null,
    };
  }

  onInit() {
    this._loadData();
  }

  async _loadData() {
    try {
      const signedUser = getSignedUser();
      if (!signedUser) throw new Error('User not authenticated');

      const [userPosts, followers, followings] = await Promise.all([
        getPostsByUserId(signedUser.id),
        getFollowers(signedUser.id),
        getFollowings(signedUser.id)
      ]);

      this.setState({ userPosts, followers, followings, signedUser, isLoading: false, error: null });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    this.view.setError(nextState.error);
    if (!nextState.isLoading && !nextState.error) {
      this.view.setProfileData({
        userPosts: nextState.userPosts,
        followers: nextState.followers,
        followings: nextState.followings,
        signedUser: nextState.signedUser,
      });
    }
  }

  onSignout() {
    emit(EVENT.ROUTE_NAVIGATE, '/signout');
  }
}

export default UserProfileContainerPresenter;
