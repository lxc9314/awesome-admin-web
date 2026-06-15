import {
  Body,
  Controller,
  Del,
  Get,
  Inject,
  Param,
  Put,
  Query,
} from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@midwayjs/swagger';
import { UserService } from '../service/user.service';
import { UpdateUserStatusDTO, UserListQueryDTO } from '../dto/auth.dto';
import { UserListDataSchema, UserProfileSchema } from '../dto/swagger.dto';
import { IJwtPayload } from '../interface';
import { UserStatus } from '../constant/user.constant';
import { AuthError } from '../error/auth.error';

@ApiBearerAuth('BearerAuth')
@ApiTags(['用户管理（管理员）'])
@Controller('/api/users', {
  middleware: ['authMiddleware', 'adminMiddleware'],
})
export class UserController {
  @Inject()
  ctx: Context;

  @Inject()
  userService: UserService;

  @ApiOperation({ summary: '用户列表', description: '分页查询，支持 keyword 模糊搜索' })
  @ApiResponse({ status: 200, description: 'OK', type: UserListDataSchema })
  @Get('/')
  async list(@Query() query: UserListQueryDTO) {
    const data = await this.userService.listUsers(query);
    return { success: true, message: 'OK', data };
  }

  @ApiOperation({ summary: '用户详情' })
  @ApiParam({ name: 'id', description: '用户 ID' })
  @ApiResponse({ status: 200, description: 'OK', type: UserProfileSchema })
  @Get('/:id')
  async detail(@Param('id') id: number) {
    const user = await this.userService.findById(id);
    if (!user) {
      throw new AuthError('用户不存在', 404);
    }
    return {
      success: true,
      message: 'OK',
      data: this.userService.toProfile(user),
    };
  }

  @ApiOperation({ summary: '更新用户状态', description: '0=禁用 1=启用' })
  @ApiParam({ name: 'id', description: '用户 ID' })
  @ApiResponse({ status: 200, description: '状态更新成功', type: UserProfileSchema })
  @Put('/:id/status')
  async updateStatus(
    @Param('id') id: number,
    @Body() dto: UpdateUserStatusDTO
  ) {
    const profile = await this.userService.updateStatus(
      id,
      dto.status as UserStatus
    );
    return { success: true, message: '状态更新成功', data: profile };
  }

  @ApiOperation({ summary: '删除用户', description: '不能删除当前登录的管理员自己' })
  @ApiParam({ name: 'id', description: '用户 ID' })
  @ApiResponse({ status: 200, description: '删除成功' })
  @Del('/:id')
  async remove(@Param('id') id: number) {
    const currentUser = this.ctx.state.user as IJwtPayload;
    await this.userService.deleteUser(id, currentUser.userId);
    return { success: true, message: '删除成功', data: null };
  }
}
