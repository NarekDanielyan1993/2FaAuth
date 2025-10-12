import AuthService from "@/services/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required.", error: true },
        { status: 400 }
      );
    }

    const authService = new AuthService();

    let user = await authService.getUser(email);

    if (!user) {
      user = await authService.createUser({ email, password });
    }

    if (!user) {
      return NextResponse.json(
        { message: "User not found or 2FA not set up" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Error verifying 2FA:", error);
    return NextResponse.json(
      { message: "Failed to create user.", error: true },
      { status: 500 }
    );
  }
}
