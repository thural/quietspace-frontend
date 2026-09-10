import { useAuthStore } from './stores.js';

/**
 * Returns the signed-in user if authenticated, otherwise null.
 * @returns {Object|null} User object or null
 */
export function getSignedUser() {
  const { data } = useAuthStore.getState();
  return data?.id ? data : null;
}

/**
 * Returns the signed-in user or throws if not authenticated.
 * @returns {Object} User object
 * @throws {Error} If no signed-in user
 */
export function getSignedUserElseThrow() {
  const user = getSignedUser();
  if (!user) throw new Error('No signed-in user');
  return user;
}