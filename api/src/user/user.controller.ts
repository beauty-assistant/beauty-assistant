import {
  type SlugAvailability,
  type SlugAvailabilityQuery,
  slugAvailabilityQuerySchema,
  type UpdateProfileDto,
  updateProfileSchema,
  type UpdateSlugDto,
  updateSlugSchema,
  type WorkingHours,
  workingHoursSchema,
} from '@beauty/shared';
import { Body, Controller, Get, Patch, Put, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtGuard } from '../auth/guards';
import type { RequestUser } from '../auth/model';
import { toUserDto, type UserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { WorkingHoursService } from './working-hours/working-hours.service';

@Controller('user')
@UseGuards(JwtGuard)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly workingHoursService: WorkingHoursService,
  ) {}

  @Get('me')
  me(@CurrentUser() user: RequestUser): UserDto {
    return toUserDto(user);
  }

  /** Partial update: each profile section sends only its own fields. */
  @Patch('me')
  async updateProfile(
    @CurrentUser() user: RequestUser,
    @Body({ schema: updateProfileSchema }) body: UpdateProfileDto,
  ): Promise<UserDto> {
    return toUserDto(await this.userService.updateProfile(user.id, body));
  }

  @Get('me/working-hours')
  async workingHours(@CurrentUser() user: RequestUser): Promise<WorkingHours> {
    return { days: await this.workingHoursService.findByUser(user.id) };
  }

  /** Replaces the whole week. */
  @Put('me/working-hours')
  async replaceWorkingHours(
    @CurrentUser() user: RequestUser,
    @Body({ schema: workingHoursSchema }) body: WorkingHours,
  ): Promise<WorkingHours> {
    return { days: await this.workingHoursService.replace(user.id, body.days) };
  }

  /** The user's own current link counts as available. */
  @Get('slug-availability')
  async slugAvailability(
    @CurrentUser() user: RequestUser,
    @Query({ schema: slugAvailabilityQuerySchema }) { slug }: SlugAvailabilityQuery,
  ): Promise<SlugAvailability> {
    return { slug, available: await this.userService.isSlugAvailable(slug, user.id) };
  }

  /** Changes the master's public link (`/<slug>`). */
  @Patch('me/slug')
  async updateSlug(
    @CurrentUser() user: RequestUser,
    @Body({ schema: updateSlugSchema }) body: UpdateSlugDto,
  ): Promise<UserDto> {
    return toUserDto(await this.userService.updateSlug(user.id, body.slug));
  }
}
