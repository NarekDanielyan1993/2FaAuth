import { AUTH_API } from "@/constant/api";
import { AUTH_ROUTES } from "@/constant/route";
import { useAuthStore } from "@/store/useAuthStore";
import { ITwoFactor, IUser } from "@/types/client/store/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const AUTH_SIGN_IN = "AUTH_SIGN_IN";
export const TWO_FACTOR_SETUP = "TWO_FACTOR_SETUP";

const signIn = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<IUser> => {
  try {
    const res = await fetch(`/api/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    const data: IUser = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
};

export const useSignIn = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const router = useRouter();
  return useMutation({
    mutationFn: signIn,
    mutationKey: [AUTH_SIGN_IN],
    onSuccess: (data: IUser) => {
      if (data?.error) {
        toast("", {
          description: data?.message,
        });
        return;
      }
      setUser(data);
      router.push(AUTH_ROUTES.VERIFY);
    },
    onError: (error: unknown) => {},
  });
};

const twoFactorSetup = async ({
  token,
  email,
}: {
  token: string;
  email: string;
}): Promise<ITwoFactor> => {
  try {
    const res = await fetch(AUTH_API.VERIFY, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ token, email }),
    });
    const data: ITwoFactor = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
};

export const useTwoFactorSetup = () => {
  const setTwoFactor = useAuthStore((state) => state.setTwoFactor);
  return useMutation({
    mutationFn: twoFactorSetup,
    mutationKey: [TWO_FACTOR_SETUP],
    onSuccess: (data: ITwoFactor) => {
      setTwoFactor(data);
    },
    onError: (error: ITwoFactor) => {
      console.log("error", error);
      setTwoFactor(error);
    },
  });
};
