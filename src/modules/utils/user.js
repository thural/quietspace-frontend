import { useAuthStore } from '@/modules/store/stores.js';

export function getSignedUser() {
  const { data } = useAuthStore.getState();
  return data?.id ? data : null;
}

export function getSignedUserElseThrow() {
  const user = getSignedUser();
  if (!user) throw new Error('No signed-in user');
  return user;
}
