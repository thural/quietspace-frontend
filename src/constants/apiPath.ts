const BACKEND_HOST = import.meta.env.VITE_BACKEND_HOST
const BACKEND_PORT = import.meta.env.VITE_BACKEND_PORT

// const BACKEND_URL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
const BACKEND_URL = `http://localhost:8080`;
const BASE_URL = BACKEND_URL + "/api/v1";
const AUTH_URL = BASE_URL + "/auth";

export const USER_PATH = BASE_URL + "/users";
export const USER_PROFILE_URL = USER_PATH + "/profile";
export const POST_URL = BASE_URL + "/posts";
export const SIGNUP_URL = AUTH_URL + "/register";
export const LOGIN_URL = AUTH_URL + "/authenticate";
export const LOGOUT_URL = AUTH_URL + "/signout";
export const RESEND_CODE = AUTH_URL + "/resend-code";
export const ACTIVATE_ACCOUNT = AUTH_URL + "/activate-account";
export const REFRESH_TOKEN = AUTH_URL + "/refresh-token";
export const COMMENT_PATH = BASE_URL + "/comments";
export const CHAT_PATH = BASE_URL + "/chats";
export const CHAT_PATH_BY_MEMBER = CHAT_PATH + "/members";
export const MESSAGE_PATH = BASE_URL + "/messages";
export const NOTIFICATION_PATH = BASE_URL + "/notifications";
export const REACTION_PATH = BASE_URL + "/reactions";
export const PHOTO_PATH = BASE_URL + "/photos";