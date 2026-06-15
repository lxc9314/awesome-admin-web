import { Catch } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';

@Catch()
export class DefaultErrorFilter {
  async catch(err: Error, ctx: Context) {
    ctx.logger.error(`[${ctx.method} ${ctx.path}] ${err.message}`, err);
    ctx.status = 500;
    return {
      success: false,
      message: err.message,
    };
  }
}
