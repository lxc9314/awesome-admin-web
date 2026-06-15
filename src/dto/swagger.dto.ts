import { ApiProperty } from '@midwayjs/swagger';
import { UserRole } from '../constant/user.constant';

export class UserProfileSchema {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'admin' })
  username: string;

  @ApiProperty({ example: 'admin@example.com', required: false })
  email?: string;

  @ApiProperty({ example: '13800138000', required: false })
  phone?: string;

  @ApiProperty({ enum: UserRole, example: UserRole.ADMIN })
  role: UserRole;

  @ApiProperty({ example: 1, description: '0=禁用 1=启用' })
  status: number;

  @ApiProperty({ example: '2026-06-11T00:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-06-11T00:00:00.000Z' })
  updatedAt: Date;
}

export class AuthResultSchema {
  @ApiProperty({ type: () => UserProfileSchema })
  user: UserProfileSchema;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT，后续请求放在 Authorization: Bearer <token>',
  })
  token: string;
}

export class UserListDataSchema {
  @ApiProperty({ type: [UserProfileSchema] })
  list: UserProfileSchema[];

  @ApiProperty({ example: 1 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  pageSize: number;
}
