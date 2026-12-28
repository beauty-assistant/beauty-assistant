import {
  type SlugAvailability,
  type SlugAvailabilityQuery,
  slugAvailabilityQuerySchema,
  slugAvailabilitySchema,
  type UpdateProfileDto,
  updateProfileSchema,
  type UpdateSlugDto,
  updateSlugSchema,
  userSchema,
  type WorkingHours,
  workingHoursSchema,
} from '@beauty/shared';
import { Body, Controller, Get, Patch, Put, Query, UseGuards } from '@nestjs/common';
import { ApiConflictResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtGuard } from '../auth/guards';
import type { RequestUser } from '../auth/model';
import { ApiAuth } from '../common/api-auth';
import { toUserDto, type UserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { WorkingHoursService } from './working-hours/working-hours.service';

@ApiTags('user')
@ApiAuth()
@Controller('user')
@UseGuards(JwtGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly workingHoursService: WorkingHoursService,
  ) {}

  @ApiOperation({ summary: 'Own profile' })
  @ApiOkResponse({ standardSchema: userSchema })
  @Get('me')
  me(@CurrentUser() user: RequestUser): UserDto {
    return toUserDto(user);
  }

  /** Partial update: each profile section sends only its own fields. */
  @ApiOperation({
    summary: 'Update the profile',
    description:
      'Only the sent fields change. `null` or an empty string clears an optional field. Telephone is read-only.',
  })
  @ApiOkResponse({ standardSchema: userSchema })
  @ApiConflictResponse({ description: 'Email is already used' })
  @Patch('me')
  async updateProfile(
    @CurrentUser() user: RequestUser,
    @Body({ schema: updateProfileSchema }) body: UpdateProfileDto,
  ): Promise<UserDto> {
    return toUserDto(await this.userService.updateProfile(user.id, body));
  }

  @ApiOperation({ summary: 'Working hours, Monday (1) to Sunday (7)' })
  @ApiOkResponse({ standardSchema: workingHoursSchema })
  @Get('me/working-hours')
  async workingHours(@CurrentUser() user: RequestUser): Promise<WorkingHours> {
    return { days: await this.workingHoursService.findByUser(user.id) };
  }

  /** Replaces the whole week. */
  @ApiOperation({ summary: 'Replace the whole week', description: 'All 7 days are required.' })
  @ApiOkResponse({ standardSchema: workingHoursSchema })
  @Put('me/working-hours')
  async replaceWorkingHours(
    @CurrentUser() user: RequestUser,
    @Body({ schema: workingHoursSchema }) body: WorkingHours,
  ): Promise<WorkingHours> {
    return { days: await this.workingHoursService.replace(user.id, body.days) };
  }

  /** The user's own current link counts as available. */
  @ApiOperation({ summary: 'Check whether a public link is free' })
  @ApiOkResponse({ standardSchema: slugAvailabilitySchema })
  @Get('slug-availability')
  async slugAvailability(
    @CurrentUser() user: RequestUser,
    @Query({ schema: slugAvailabilityQuerySchema }) { slug }: SlugAvailabilityQuery,
  ): Promise<SlugAvailability> {
    return { slug, available: await this.userService.isSlugAvailable(slug, user.id) };
  }

  /** Changes the master's public link (`/<slug>`). */
  @ApiOperation({ summary: 'Change the public link' })
  @ApiOkResponse({ standardSchema: userSchema })
  @ApiConflictResponse({ description: 'The link is already taken' })
  @Patch('me/slug')
  async updateSlug(
    @CurrentUser() user: RequestUser,
    @Body({ schema: updateSlugSchema }) body: UpdateSlugDto,
  ): Promise<UserDto> {
    return toUserDto(await this.userService.updateSlug(user.id, body.slug));
  }
}
