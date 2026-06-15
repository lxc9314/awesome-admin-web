import { config as loadEnv } from 'dotenv';
import { resolve } from 'path';
import { MidwayConfig } from '@midwayjs/core';
import { UserEntity } from '../entity/user.entity';

if (process.env.NODE_ENV === 'local') {
  loadEnv({ path: resolve(process.cwd(), '.env') });
}

export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1780041554739_5358',
  koa: {
    port: 7001,
  },
  jwt: {
    secret: 'midway-user-auth-secret-change-in-production',
    sign: {
      expiresIn: '7d',
    },
  },
  swagger: {
    title: 'Awesome Admin API',
    description: '用户认证与管理后台 API 文档',
    version: '1.0.0',
    contact: {
      name: 'API Support',
    },
    auth: {
      name: 'BearerAuth',
      authType: 'bearer',
      description:
        'JWT Bearer Token，请求头格式: Authorization: Bearer <token>',
    },
    displayOptions: {
      docExpansion: 'list',
      filter: true,
      tryItOutEnabled: true,
    },
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'mysql',
        host: process.env.MYSQL_HOST || '127.0.0.1',
        port: Number(process.env.MYSQL_PORT || 3306),
        username: process.env.MYSQL_USERNAME || 'root',
        password: process.env.MYSQL_PASSWORD || '',
        database: process.env.MYSQL_DATABASE || 'awesome_admin',
        charset: 'utf8mb4',
        synchronize: true,
        logging: false,
        entities: [UserEntity],
      },
    },
  },
} as MidwayConfig;
