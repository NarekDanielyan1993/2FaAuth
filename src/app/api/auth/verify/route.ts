import AuthService from "@/services/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { token, email } = await req.json();

    if (!token || !email) {
      return NextResponse.json(
        { code: null, message: "Token and email are required" },
        { status: 400 }
      );
    }

    const authService = new AuthService();

    const user = await authService.getUser(email);

    if (!user || !user.twoFactorSecret) {
      return NextResponse.json(
        { code: null, message: "User not found or 2FA not set up" },
        { status: 404 }
      );
    }

    const data = await authService.verifyTwoFactorToken({
      token,
      secret: user.twoFactorSecret,
    });

    if (data?.valid) {
      await authService.updateUser(user.id, { twoFactorEnabled: true });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error verifying 2FA:", error);
    return NextResponse.json(
      { message: "Failed to verify 2FA", code: null },
      { status: 500 }
    );
  }
}
