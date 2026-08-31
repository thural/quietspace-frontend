import {
    USER_PATH,
    USER_PROFILE_URL,
    POST_URL,
    SIGNUP_URL,
    LOGIN_URL,
    LOGOUT_URL,
    RESEND_CODE,
    ACTIVATE_ACCOUNT,
    REFRESH_TOKEN,
    COMMENT_PATH,
    CHAT_PATH,
    CHAT_PATH_BY_MEMBER,
    MESSAGE_PATH,
    NOTIFICATION_PATH,
    REACTION_PATH,
    PHOTO_PATH
} from '@/constants/apiPath';

describe('apiPath constants', () => {
    const BASE = '/api/v1';
    const AUTH = BASE + '/auth';

    it('should define USER_PATH correctly', () => {
        expect(USER_PATH).toBe(`${BASE}/users`);
    });

    it('should define USER_PROFILE_URL correctly', () => {
        expect(USER_PROFILE_URL).toBe(`${BASE}/users/profile`);
    });

    it('should define POST_URL correctly', () => {
        expect(POST_URL).toBe(`${BASE}/posts`);
    });

    it('should define SIGNUP_URL correctly', () => {
        expect(SIGNUP_URL).toBe(`${AUTH}/register`);
    });

    it('should define LOGIN_URL correctly', () => {
        expect(LOGIN_URL).toBe(`${AUTH}/authenticate`);
    });

    it('should define LOGOUT_URL correctly', () => {
        expect(LOGOUT_URL).toBe(`${AUTH}/signout`);
    });

    it('should define RESEND_CODE correctly', () => {
        expect(RESEND_CODE).toBe(`${AUTH}/resend-code`);
    });

    it('should define ACTIVATE_ACCOUNT correctly', () => {
        expect(ACTIVATE_ACCOUNT).toBe(`${AUTH}/activate-account`);
    });

    it('should define REFRESH_TOKEN correctly', () => {
        expect(REFRESH_TOKEN).toBe(`${AUTH}/refresh-token`);
    });

    it('should define COMMENT_PATH correctly', () => {
        expect(COMMENT_PATH).toBe(`${BASE}/comments`);
    });

    it('should define CHAT_PATH correctly', () => {
        expect(CHAT_PATH).toBe(`${BASE}/chats`);
    });

    it('should define CHAT_PATH_BY_MEMBER correctly', () => {
        expect(CHAT_PATH_BY_MEMBER).toBe(`${BASE}/chats/members`);
    });

    it('should define MESSAGE_PATH correctly', () => {
        expect(MESSAGE_PATH).toBe(`${BASE}/messages`);
    });

    it('should define NOTIFICATION_PATH correctly', () => {
        expect(NOTIFICATION_PATH).toBe(`${BASE}/notifications`);
    });

    it('should define REACTION_PATH correctly', () => {
        expect(REACTION_PATH).toBe(`${BASE}/reactions`);
    });

    it('should define PHOTO_PATH correctly', () => {
        expect(PHOTO_PATH).toBe(`${BASE}/photos`);
    });
});
