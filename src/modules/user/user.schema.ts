import {z} from "zod";
import { Status, UserRole } from "../../generated/prisma/enums";

export const getUserIdSchema = z.object({
  id: z.uuid(), // or z.string().min(1)
});

export const getUserEmailSchema  = z.object({
  email: z.email()
});

export const getAllUserSchema = z.object({
  limit: z.coerce.number().int().positive().optional(),
  skip: z.coerce.number().int().min(0).optional()
});

export const changeRoleBodySchema = z.object({
  role: z.enum(UserRole)
});

export const changeUserStatusBodySchema = z.object({
  status:z.enum(Status)
});

export type GetUserIdParams = z.infer<typeof getUserIdSchema>;
export type GetUserEmailParams = z.infer<typeof getUserEmailSchema>;
export type GetAllUserParams = z.infer<typeof getAllUserSchema>;
export type UserRoleBodyType = z.infer<typeof changeRoleBodySchema>;
export type UserStatusBodyType = z.infer<typeof changeUserStatusBodySchema>;