import {z} from "zod";

const ErrorSchema = z.instanceof(Error);

export const CustomErrorSchema = z.object({
    name: z.string(),
    message: z.string(),
    statusCode: z.number().optional()
});

/**
 * @typedef {z.infer<typeof CustomErrorSchema>} CustomError
 */

/**
 * @param {unknown} error
 * @returns {boolean}
 */
export const validateCustomError = (error) => {
    return CustomErrorSchema.safeParse(error).success && ErrorSchema.safeParse(error).success;
};
