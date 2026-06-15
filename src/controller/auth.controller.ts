import { Body, Controller, Get, Inject, Post, Put } from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@midwayjs/swagger';
import { AuthService } from '../service/auth.service';
import { UserService } from '../service/user.service';
import {
  ChangePasswordDTO,
  LoginDTO,
  RegisterDTO,
  UpdateProfileDTO,
} from '../dto/auth.dto';
import { AuthResultSchema, UserProfileSchema } from '../dto/swagger.dto';
import { AuthError } from '../error/auth.error';
import { IJwtPayload } from '../interface';

@ApiTags(['认证'])
@Controller('/api/auth')
export class AuthController {
  @Inject()
  ctx: Context;

  @Inject()
  authService: AuthService;

  @Inject()
  userService: UserService;

  @ApiOperation({ summary: '用户注册', description: '注册成功后返回用户信息与 JWT token' })
  @ApiResponse({ status: 200, description: '注册成功' })
  @Post('/register')
  async register(@Body() dto: RegisterDTO) {
    const result = await this.authService.register(dto);
    return { success: true, message: '注册成功', data: result };
  }

  @ApiOperation({ summary: '用户登录' })
  @ApiResponse({
    status: 200,
    description: '登录成功',
    type: AuthResultSchema,
  })
  @Post('/login')
  async login(@Body() dto: LoginDTO) {
    const result = await this.authService.login(dto);
    return { success: true, message: '登录成功', data: result };
  }

  @ApiBearerAuth('BearerAuth')
  @ApiOperation({ summary: '获取当前用户资料' })
  @ApiResponse({ status: 200, description: 'OK', type: UserProfileSchema })
  @Get('/profile', { middleware: ['authMiddleware'] })
  async profile() {
    const currentUser = this.ctx.state.user as IJwtPayload;
    const user = await this.userService.findById(currentUser.userId);
    if (!user) {
      throw new AuthError('用户不存在', 404);
    }
    return {
      success: true,
      message: 'OK',
      data: this.userService.toProfile(user),
    };
  }

  @ApiBearerAuth('BearerAuth')
  @ApiOperation({ summary: '更新当前用户资料' })
  @ApiResponse({ status: 200, description: '更新成功', type: UserProfileSchema })
  @Put('/profile', { middleware: ['authMiddleware'] })
  async updateProfile(@Body() dto: UpdateProfileDTO) {
    const currentUser = this.ctx.state.user as IJwtPayload;
    const profile = await this.userService.updateProfile(
      currentUser.userId,
      dto
    );
    return { success: true, message: '更新成功', data: profile };
  }

  @ApiBearerAuth('BearerAuth')
  @ApiOperation({ summary: '修改密码' })
  @ApiResponse({ status: 200, description: '密码修改成功' })
  @Put('/password', { middleware: ['authMiddleware'] })
  async changePassword(@Body() dto: ChangePasswordDTO) {
    const currentUser = this.ctx.state.user as IJwtPayload;
    await this.userService.changePassword(
      currentUser.userId,
      dto.oldPassword,
      dto.newPassword
    );
    return { success: true, message: '密码修改成功', data: null };
  }
}
