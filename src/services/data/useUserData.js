import { userService } from "@/services/user/UserService.js";
import { profileService } from "@/services/profile/ProfileService.js";
import { searchService } from "@/services/search/SearchService.js";
import { useAuthStore } from "@/modules/store/stores.js";
import { getSignedUser } from "@/api/queries/useUserQueryCache.js";

export const getCurrentUser = async () => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return;

  const result = await userService.getCurrentUser();
  return result.success ? result.data : undefined;
};

export const queryUsers = async (inputText, callBackFunc) => {
  const signedUser = getSignedUser();

  if (signedUser === undefined) {
    throw new Error("could not perform user query, userId is undefined, ");
  }

  try {
    const result = await userService.queryUsers(inputText);
    if (result.success && callBackFunc) {
      callBackFunc(result.data.content.filter(user => user.id !== signedUser.id));
    }
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error on querying users: ", error.message);
  }
};

export const getUserById = async (userId) => {
  try {
    const result = await userService.getUserById(userId);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error fetching user by id:", error.message);
  }
};

export const getFollowers = async (userId, pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return;

  try {
    const result = await userService.getFollowers(userId, pageParam);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error fetching followers:", error.message);
  }
};

export const getFollowings = async (userId, pageParam = 0) => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) return;

  try {
    const result = await userService.getFollowings(userId, pageParam);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error fetching followings:", error.message);
  }
};

export const toggleFollow = async (userId) => {
  try {
    const result = await userService.toggleFollow(userId);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error on toggling follow: ", error.message);
  }
};

export const blockUser = async (userId) => {
  try {
    const result = await userService.blockUser(userId);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error on blocking user: ", error.message);
  }
};

export const saveProfileSettings = async (settingsForm) => {
  try {
    const result = await profileService.saveProfileSettings(settingsForm);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error on saving user profile settings: ", error.message);
  }
};

export const uploadProfilePhoto = async (formData) => {
  try {
    const result = await profileService.uploadProfilePhoto(formData);
    return result.success ? result.data : undefined;
  } catch (error) {
    console.log("error on uploading user profile photo: ", error.message);
  }
};

// Search compatibility
export const createSearch = () => {
  return {
    get focused() { return false; },
    get userQueryList() { return searchService.userQueryList; },
    get postQueryList() { return searchService.postQueryList; },
    get fetchUserQuery() { 
      return { 
        get isPending() { return searchService.userIsPending; },
        get isError() { return searchService.userIsError; },
        get error() { return searchService.userError; },
        mutate: (value) => searchService.fetchUserQuery(value)
      };
    },
    get fetchPostQuery() { 
      return { 
        get isPending() { return searchService.postIsPending; },
        get isError() { return searchService.postIsError; },
        get error() { return searchService.postError; },
        mutate: (value) => searchService.fetchPostQuery(value)
      };
    },
    handleInputChange: (value) => {
      searchService.updateUserQuery(value);
    },
    handleKeyDown: (key, value) => {
      if (key === 'Enter') {
        const trimmed = value?.trim();
        if (trimmed) searchService.updatePostQuery(trimmed);
      }
    },
    handleInputFocus: (value) => {},
    handleInputBlur: () => {},
    destroy: () => searchService.destroy(),
  };
};