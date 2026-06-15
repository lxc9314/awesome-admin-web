import { MidwayConfig } from '@midwayjs/core';

/**
 * 本地开发：业务日志只写文件，不输出到 npm run dev 终端。
 * 查看方式：tail -f logs/awesome-admin-web/common-error.log.$(date +%Y-%m-%d)
 */
export default {
  midwayLogger: {
    clients: {
      appLogger: {
        disableConsole: true,
      },
    },
  },
} as MidwayConfig;
