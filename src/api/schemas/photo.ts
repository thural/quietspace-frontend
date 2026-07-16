import { z } from 'zod';
import { BaseSchema } from './common';

export const PhotoResponseSchema = BaseSchema.extend({
    name: z.string(),
    type: z.string(),
    data: z.string()
});

export type PhotoResponse = z.infer<typeof PhotoResponseSchema>;
