import { FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ITextFieldProps } from "@/types/client/form";
import Image from "next/image";
import { useFormContext } from "react-hook-form";

function TextField<T>({
  label,
  name,
  disabled,
  placeholder,
  icon = "email",
  type = "text",
}: ITextFieldProps<T>) {
  const { control, formState } = useFormContext();
  const errorMessage = formState.errors[name]
    ? (formState.errors[name]?.message as string)
    : null;

  const Icon = {
    password: "/passwordIcon.png",
    email: "/emailIcon.png",
  } as const;

  const iconPath = Icon[icon as keyof typeof Icon] || "";

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="w-full">
          {label && <Label>{label}</Label>}
          <div className="relative w-full max-w-sm">
            {icon && (
              <Image
                className="absolute left-3 top-1/2 -translate-y-1/2"
                width={16}
                height={16}
                src={iconPath}
                alt={name}
              />
            )}

            <Input
              autoComplete="current-password"
              className="rounded-md bg-white w-full border min-h-[40px] px-[11px] text-textPrimary focus:outline-none focus-visible:ring-0
                         focus-visible:ring-offset-0 pl-[35px] focus:ring-0  text-sm leading-sm focus:border-button focus:shadow-[0_0_0_2px_rgba(5,145,255,0.1)] border-textSecondary  placeholder:text-sm placeholder:leading-sm placeholder:text-textTertiary"
              disabled={disabled}
              type={type}
              placeholder={placeholder}
              {...field}
            />
          </div>
          <FormMessage className="pl-[12px] text-red-500 text-[12px] text-left">
            {errorMessage}
          </FormMessage>
        </FormItem>
      )}
    />
  );
}

export default TextField;
