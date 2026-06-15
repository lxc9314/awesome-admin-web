import { Catch } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import { AuthError } from '../error/auth.error';

@Catch(AuthError)
export class AuthFilter {
  async catch(err: AuthError, ctx: Context) {
    ctx.logger.warn(
      `[${ctx.method} ${ctx.path}] AuthError ${err.status}: ${err.message}`
    );
    ctx.status = err.status;
    return {
      success: false,
      message: err.message,
      data: null,
    };
  }
}
