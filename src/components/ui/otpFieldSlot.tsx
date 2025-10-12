import { InputOTPSlot } from "@/components/ui/input-otp";
import { IOtpFieldSlot } from "@/types/client/form";

export function OtpFieldSlot({ index, isInvalid }: IOtpFieldSlot) {
  return (
    <InputOTPSlot
      className={`border rounded-md  min-h-[60px] data-[active=true]:ring-[0px] min-w-[52px] border-textSecondary text-sm leading-sm font-normal text-textPrimary bg-white
        focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-transparent focus-visible:outline-none ${
          isInvalid && "border-red-500"
        }`}
      index={index}
    />
  );
}
