export interface IAuthTwoFactor {
  token: string;
  email: string;
}

export interface ITwoFactor {
  code: number;
  message: string;
  valid: boolean;
}

export interface IUser {
  error?: boolean;
  message?: string;
  id: string;
  email: string;
  password: string;
  twoFactorEnabled: boolean;
  twoFactorSecret: string;
  createdAt: string;
  updatedAt: string;
}
