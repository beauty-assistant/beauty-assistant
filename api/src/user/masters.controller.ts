import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { toPublicUserDto, type PublicUserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { WorkingHoursService } from './working-hours/working-hours.service';

/** Public, no sign-in: the web booking page loads the master by the slug from its URL. */
@Controller('masters')
export class MastersController {
  constructor(
    private readonly userService: UserService,
    private readonly workingHoursService: WorkingHoursService,
  ) {}

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string): Promise<PublicUserDto> {
    const user = await this.userService.findBySlug(slug);
    if (!user) {
      throw new NotFoundException('Master not found');
    }
    return toPublicUserDto(user, await this.workingHoursService.findByUser(user.id));
  }
}
