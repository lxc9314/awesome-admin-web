import { UserRole } from './constant/user.constant';

import type {} from '@midwayjs/logger';

/**
 * @description User-Service parameters
 */
export interface IUserOptions {
  uid: number;
}

export interface IJwtPayload {
  userId: number;
  username: string;
  role: UserRole;
}

export interface IUserProfile {
  id: number;
  username: string;
  email: string;
  phone: string;
  role: UserRole;
  status: number;
  createdAt: Date;
  updatedAt: Date;
}

declare module '@midwayjs/koa' {
  interface ContextState {
    user?: IJwtPayload;
  }
}
