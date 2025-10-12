"use client";

import { Button } from "@/components/ui/button";
import TextField from "@/components/ui/textField";
import { useSignIn } from "@/hooks/services";
import useForm from "@/hooks/useForm";
import { useAuthStore } from "@/store/useAuthStore";
import { AuthSignInTypes, authSignInValidationSchema } from "@/validation/auth";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import { FormProvider } from "react-hook-form";

const SignInModule = () => {
  const { mutateAsync, isPending: isLoading } = useSignIn();

  const { twoFactor, clearTwoFactor } = useAuthStore((state) => state);

  useEffect(() => {
    if (twoFactor && twoFactor.code !== 1) {
      clearTwoFactor();
    }
  }, []);

  const formSubmitHandler = useCallback((data: AuthSignInTypes) => {
    mutateAsync(data);
  }, []);

  const authDefaultData: AuthSignInTypes = {
    email: "",
    password: "",
  };

  const methods = useForm<AuthSignInTypes>({
    validationSchema: authSignInValidationSchema,
    defaultValues: authDefaultData,
  });

  const { handleSubmit, formState } = methods;

  return (
    <main className="flex items-center justify-center h-[100vh] w-full">
      <section className="bg-background max-w-[440px] rounded-sm flex flex-col items-center p-[32px] text-center">
        <Image
          className="my-[30px]"
          width={98}
          height={24}
          src="/logo.png"
          alt="logo"
        />
        <h3 className="font-semibold text-md leading-md mb-[20px] text-textPrimary">
          Sign in to your account to continue
        </h3>
        <FormProvider {...methods}>
          <form
            className="w-full flex flex-col gap-[16px]"
            onSubmit={handleSubmit(formSubmitHandler)}
          >
            <TextField
              icon="email"
              placeholder="Email"
              type="email"
              name="email"
            />
            <TextField
              icon="password"
              placeholder="Password"
              type="password"
              name="password"
            />
            <Button
              isLoading={isLoading}
              disabled={!(formState.isDirty && formState.isValid)}
              type="submit"
              variant="default"
            >
              Submit
            </Button>
          </form>
        </FormProvider>
      </section>
    </main>
  );
};

export default SignInModule;
