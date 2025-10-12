import prismaAdapter from "@/lib/db";
import { IAuthService, IUser, IUserResponse, IUserUpdated } from "@/types/auth";
import speakeasy from "speakeasy";

class AuthService implements IAuthService {
  private prisma;

  constructor(prisma = prismaAdapter) {
    this.prisma = prisma;
  }

  async getUser(email: string): Promise<IUserResponse | null> {
    const user = await this.prisma.account.findFirst({
      where: {
        email,
      },
    });
    return user;
  }

  async createUser(user: IUser): Promise<IUserResponse> {
    const secret = await this.generateTwoFactorSecret(user.email);
    const newUser = await this.prisma.account.create({
      data: {
        ...user,
        twoFactorSecret: secret.base32,
        twoFactorEnabled: false,
      },
    });
    return newUser;
  }

  async updateUser(id: string, user: IUserUpdated): Promise<IUserResponse> {
    const updatedUser = await this.prisma.account.update({
      where: { id: id },
      data: user,
    });

    return updatedUser as IUserResponse;
  }

  async generateTwoFactorSecret(email: string) {
    const secret = await speakeasy.generateSecret({
      name: email,
    });
    return secret;
  }

  async verifyTwoFactorToken({
    secret,
    token,
  }: {
    secret: string;
    token: string;
  }): Promise<{ code: number | null; message: string; valid: boolean }> {
    const result = speakeasy.totp.verifyDelta({
      secret,
      encoding: "base32",
      token,
      window: 1,
    });

    if (!result) {
      return { code: null, message: "Invalid code", valid: false };
    }

    if (result.delta === 0) {
      return { code: 0, message: "valid", valid: true };
    } else if (result.delta === -1) {
      return { code: -1, message: "Expired", valid: false };
    }

    return { code: null, message: "Invalid code", valid: false };
  }
}

export default AuthService;
