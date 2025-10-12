export interface IUser {
  email: string;
  password: string;
}

export interface IUserUpdated {
  email?: string;
  password?: string;
  twoFactorEnabled?: boolean;
  twoFactorSecret?: string;
}

export interface IUserResponse extends IUser {
  id: string;
  twoFactorEnabled: boolean;
  twoFactorSecret: string;
}

export interface IAuthService {
  createUser: (user: IUser) => Promise<IUserResponse>;
  getUser(email: string): Promise<IUserResponse | null>;
  verifyTwoFactorToken({
    secret,
    token,
  }: {
    secret: string;
    token: string;
  }): Promise<{ code: number | null; message: string }>;
  updateUser(id: string, user: IUserUpdated): Promise<IUserResponse>;
}
