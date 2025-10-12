import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp";
import { OtpFieldSlot } from "@/components/ui/otpFieldSlot";
import { IField } from "@/types/client/form";

export function OtpField({ onChange, isInvalid, value }: IField) {
  return (
    <InputOTP
      value={value}
      aria-invalid={isInvalid}
      onChange={onChange}
      maxLength={6}
    >
      <InputOTPGroup aria-invalid={isInvalid} className="flex gap-[13px]">
        <OtpFieldSlot isInvalid={isInvalid} index={0} />
        <OtpFieldSlot isInvalid={isInvalid} index={1} />
        <OtpFieldSlot isInvalid={isInvalid} index={2} />
        <OtpFieldSlot isInvalid={isInvalid} index={3} />
        <OtpFieldSlot isInvalid={isInvalid} index={4} />
        <OtpFieldSlot isInvalid={isInvalid} index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}
