export const ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  USER: 'USER',
});

/**
 * Check if a user has admin privileges.
 * @param {{ role?: string }} user
 * @returns {boolean}
 */
export function isAdmin(user) {
  return user?.role?.toUpperCase() === ROLES.ADMIN;
}

/**
 * Check if a user can mutate a resource.
 * @param {{ role?: string, id?: string|number }} user
 * @param {{ userId?: string|number }} resource
 * @returns {boolean}
 */
export function canMutate(user, resource) {
  return isAdmin(user) || resource?.userId === user?.id;
}
