import { emailSchema, passwordSchema } from "@/lib/utils";
import { z } from "zod";

export const authSignUpValidationSchema = z.object({
  password: passwordSchema,
  email: emailSchema,
});

export const authSignInValidationSchema = z.object({
  password: passwordSchema,
  email: emailSchema,
});

export type AuthSignUpTypes = z.infer<typeof authSignUpValidationSchema>;
export type AuthSignInTypes = z.infer<typeof authSignInValidationSchema>;
