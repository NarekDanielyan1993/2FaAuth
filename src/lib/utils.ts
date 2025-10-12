import { DEFAULT_VALIDATION_ERRORS } from "@/constant/error";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(1, { message: DEFAULT_VALIDATION_ERRORS.required });

export const emailSchema = z
  .string()
  .min(1, { message: DEFAULT_VALIDATION_ERRORS.required })
  .email({ message: DEFAULT_VALIDATION_ERRORS.email });
