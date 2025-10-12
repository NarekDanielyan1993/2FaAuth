"use client";

import { Button } from "@/components/ui/button";
import { OtpField } from "@/components/ui/otpField";
import { AUTH_ROUTES } from "@/constant/route";
import { useTwoFactorSetup } from "@/hooks/services";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuthStore } from "@/store/useAuthStore";
import { IAuthTwoFactor } from "@/types/client/store/auth";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const TwoFactorModule = () => {
  const { mutateAsync, isPending: isLoading } = useTwoFactorSetup();
  const user = useAuthStore((state) => state.user);
  const { twoFactor, clearTwoFactor } = useAuthStore((state) => state);
  const [otp, setOtp] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push(AUTH_ROUTES.SIGN_IN);
  }, []);

  const formSubmitHandler = useCallback((data: IAuthTwoFactor) => {
    mutateAsync(data);
  }, []);

  const debounceSubmit = useDebounce(formSubmitHandler, 1000);

  const handleChange = (value: string) => {
    setOtp(value);
    if (value.length === 6 && user?.email) {
      debounceSubmit({ email: user?.email, token: value });
    }
  };

  const handleClick = () => {
    if (twoFactor && twoFactor.code === -1) {
      clearTwoFactor();
      setOtp("");
    }
  };

  return (
    <main className="flex items-center justify-center h-[100vh] w-full">
      <section className="relative bg-background max-w-[440px] rounded-sm flex flex-col items-center p-[32px] text-center">
        <Image
          onClick={() => router.push(AUTH_ROUTES.SIGN_IN)}
          className="absolute top-[45px] left-[45px] cursor-pointer"
          width={16}
          height={16}
          src="/arrow.png"
          alt="arrow"
        />
        <Image
          className="my-[30px]"
          width={98}
          height={24}
          src="/logo.png"
          alt="logo"
        />
        <h3 className="font-semibold text-md leading-md mb-[5px] text-textPrimary">
          Two-Factor Authentication
        </h3>
        <p className="text-sm leading-sm font-normal text-textPrimary mb-[20px]">
          Enter the 6-digit code from the Google Authenticator app
        </p>
        {!user?.twoFactorEnabled && (
          <p className="text-sm leading-sm font-normal text-textPrimary mb-[20px] break-all">
            Enter the secret key with you authenticator app:
            <br /> {user?.twoFactorSecret}
          </p>
        )}
        <form className="w-full flex flex-col items-center gap-[16px]">
          <OtpField
            value={otp}
            isInvalid={!twoFactor.valid}
            onChange={handleChange}
          />
          {!twoFactor.valid && (
            <p className="text-red-500 text-[12px] mr-auto">
              {twoFactor.message}
            </p>
          )}
          {twoFactor.code !== 1 && (
            <Button
              onClick={handleClick}
              isLoading={isLoading}
              disabled={!twoFactor.valid && twoFactor.code !== -1}
              type="submit"
              variant="default"
            >
              {twoFactor.code === -1 ? "Get new" : "Continue"}
            </Button>
          )}
        </form>
      </section>
    </main>
  );
};

export default TwoFactorModule;
