import { z } from "zod";
import { BaseSchema } from "./commonZod";

export const AuthResponseSchema = z.object({
    ...BaseSchema.shape,
    userId: z.string(),
    message: z.string(),
    accessToken: z.string(),
    refreshToken: z.string().optional(),
});

export const AuthRequestSchema = z.object({
    username: z.string(),
    password: z.string()
});

export const RefreshTokenResponseSchema = z.object({
    access_token: z.string(),
    token_type: z.string().optional(),
});

export const RegisterRequestSchema = z.object({
    username: z.string(),
    email: z.string().email(),
    password: z.string(),
    firstname: z.string().optional(),
    lastname: z.string().optional(),
});