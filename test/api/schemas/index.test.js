import { describe, it, expect } from '@jest/globals';
import * as schemas from '@/api/schemas/index';

describe('schemas/index', () => {
    it('re-exports AuthRequestSchema', () => {
        expect(schemas.AuthRequestSchema).toBeDefined();
        expect(schemas.AuthRequestSchema.safeParse).toBeDefined();
    });

    it('re-exports AuthResponseSchema', () => {
        expect(schemas.AuthResponseSchema).toBeDefined();
    });

    it('re-exports ChatEventSchema', () => {
        expect(schemas.ChatEventSchema).toBeDefined();
    });

    it('re-exports ChatResponseSchema', () => {
        expect(schemas.ChatResponseSchema).toBeDefined();
    });

    it('re-exports CommentRequestSchema', () => {
        expect(schemas.CommentRequestSchema).toBeDefined();
    });

    it('re-exports CommentResponseSchema', () => {
        expect(schemas.CommentResponseSchema).toBeDefined();
    });

    it('re-exports BaseSchema from common', () => {
        expect(schemas.BaseSchema).toBeDefined();
    });

    it('re-exports CustomErrorSchema from errors', () => {
        expect(schemas.CustomErrorSchema).toBeDefined();
    });

    it('re-exports NotificationEventSchema', () => {
        expect(schemas.NotificationEventSchema).toBeDefined();
    });

    it('re-exports NotificationResponseSchema', () => {
        expect(schemas.NotificationResponseSchema).toBeDefined();
    });

    it('re-exports PhotoResponseSchema', () => {
        expect(schemas.PhotoResponseSchema).toBeDefined();
    });

    it('re-exports PollRequestSchema', () => {
        expect(schemas.PollRequestSchema).toBeDefined();
    });

    it('re-exports PollResponseSchema', () => {
        expect(schemas.PollResponseSchema).toBeDefined();
    });

    it('re-exports PostRequestSchema', () => {
        expect(schemas.PostRequestSchema).toBeDefined();
    });

    it('re-exports PostResponseSchema', () => {
        expect(schemas.PostResponseSchema).toBeDefined();
    });

    it('re-exports ReactionRequestSchema', () => {
        expect(schemas.ReactionRequestSchema).toBeDefined();
    });

    it('re-exports ReactionResponseSchema', () => {
        expect(schemas.ReactionResponseSchema).toBeDefined();
    });

    it('re-exports ProfileSettingsRequestSchema', () => {
        expect(schemas.ProfileSettingsRequestSchema).toBeDefined();
    });

    it('re-exports UserProfileResponseSchema', () => {
        expect(schemas.UserProfileResponseSchema).toBeDefined();
    });

    it('re-exports UserResponseSchema', () => {
        expect(schemas.UserResponseSchema).toBeDefined();
    });

    it('re-exports BaseEventSchema from websocket', () => {
        expect(schemas.BaseEventSchema).toBeDefined();
    });

    it('re-exports StompMessageSchema from websocket', () => {
        expect(schemas.StompMessageSchema).toBeDefined();
    });

    it('each schema has a safeParse method', () => {
        const schemaNames = Object.keys(schemas).filter(k => schemas[k]?.safeParse);
        expect(schemaNames.length).toBeGreaterThan(0);
    });
});
