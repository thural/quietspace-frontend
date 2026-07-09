const BACKEND_HOST = import.meta.env.VITE_BACKEND_HOST ?? "localhost"
const BACKEND_PORT = import.meta.env.VITE_BACKEND_PORT ?? "8000"

// In development, use relative URLs so requests hit the Vite dev proxy
// (configured in vite.config.ts) and avoid CORS. In production, use the
// configured backend host/port directly.
const BACKEND_URL = import.meta.env.DEV
  ? ""
  : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
const BASE_URL = BACKEND_URL + "/api/v1";
const AUTH_URL = BASE_URL + "/auth";

export const USER_PATH = BASE_URL + "/users";
export const POST_URL = BASE_URL + "/posts";
export const SIGNUP_URL = AUTH_URL + "/register";
export const LOGIN_URL = AUTH_URL + "/login";
export const LOGOUT_URL = AUTH_URL + "/logout";
export const RESEND_CODE = AUTH_URL + "/resend-code";
export const ACTIVATE_ACCOUNT = AUTH_URL + "/activate-account";
export const REFRESH_TOKEN = AUTH_URL + "/refresh";
export const COMMENT_PATH = BASE_URL + "/comments";

export const CHAT_PATH = BASE_URL + "/chats";
export const MESSAGE_PATH = BASE_URL + "/messages";

export const NOTIFICATION_PATH = BASE_URL + "/notifications";
export const REACTION_PATH = BASE_URL + "/reactions";
export const PHOTO_PATH = BASE_URL + "/photos";