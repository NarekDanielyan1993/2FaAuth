import { DefaultValues, Path } from "react-hook-form";
import { ZodType } from "zod";

export interface IOtpFieldSlot {
  index: number;
  isInvalid: boolean;
}

export interface IFormProps<T> {
  validationSchema?: ZodType<T, T>;
  defaultValues: DefaultValues<T>;
  isDisabled?: boolean;
}

export interface IField {
  onChange: (value: string) => void;
  isInvalid: boolean;
  value: string;
}

export type TextFieldType =
  | "text"
  | "email"
  | "number"
  | "password"
  | "textarea";

export type ITextFieldProps<T> = {
  label?: string;
  name: Path<T>;
  disabled?: boolean;
  icon?: string;
  type?: TextFieldType;
  errorMessage?: string;
  placeholder?: string;
};
