import {
  type AuthResponse,
  authResponseSchema,
  type SignInDto,
  type SignUpDto,
  signInSchema,
  signUpSchema,
} from '@beauty/shared';
import { Body, Controller, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiHeader,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { ApiAuth } from '../common/api-auth';
import { StrictRateLimit } from '../common/rate-limit/rate-limit';
import { getRequestMeta } from '../common/request-meta';
import { AuthService } from './auth.service';
import { clearTokensCookie, setTokensCookie } from './cookies';
import { CurrentUser } from './decorators/current-user.decorator';
import { JwtGuard, JwtRefreshGuard } from './guards';
import type { RequestUser } from './model';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @StrictRateLimit()
  @ApiOperation({ summary: 'Create an account and sign in' })
  @ApiCreatedResponse({ standardSchema: authResponseSchema })
  @ApiConflictResponse({ description: 'Telephone or email is already used' })
  @Post('sign-up')
  async signUp(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body({ schema: signUpSchema }) body: SignUpDto,
  ): Promise<AuthResponse> {
    const result = await this.authService.registerUser(body, getRequestMeta(req));
    setTokensCookie(result, res);
    return result;
  }

  @StrictRateLimit()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign in with telephone and password' })
  @ApiOkResponse({ standardSchema: authResponseSchema })
  @ApiUnauthorizedResponse({ description: 'Invalid telephone or password' })
  @Post('sign-in')
  async signIn(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @Body({ schema: signInSchema }) body: SignInDto,
  ): Promise<AuthResponse> {
    const result = await this.authService.login(body, getRequestMeta(req));
    setTokensCookie(result, res);
    return result;
  }

  /** Refresh token comes from the `refresh_token` cookie or the `refresh-token` header. */
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtRefreshGuard)
  @ApiOperation({
    summary: 'Get new tokens',
    description: 'Takes the refresh token from the `refresh_token` cookie or the `refresh-token` header.',
  })
  @ApiHeader({ name: 'refresh-token', required: false })
  @ApiOkResponse({ standardSchema: authResponseSchema })
  @ApiUnauthorizedResponse({ description: 'Refresh token is missing or not valid' })
  @Post('refresh')
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
    @CurrentUser() user: RequestUser,
  ): Promise<AuthResponse> {
    const result = await this.authService.refresh(user, getRequestMeta(req));
    setTokensCookie(result, res);
    return result;
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtGuard)
  @ApiAuth()
  @ApiOperation({ summary: 'End the current session' })
  @ApiNoContentResponse()
  @Post('logout')
  async logout(
    @Res({ passthrough: true }) res: Response,
    @CurrentUser() user: RequestUser,
  ): Promise<void> {
    await this.authService.logout(user);
    clearTokensCookie(res);
  }

  /** Ends every other session of the user, keeps the current one. */
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtGuard)
  @ApiAuth()
  @ApiOperation({ summary: 'End every other session, keep the current one' })
  @ApiNoContentResponse()
  @Post('logout-all')
  async logoutAll(@CurrentUser() user: RequestUser): Promise<void> {
    await this.authService.logoutAll(user);
  }
}
