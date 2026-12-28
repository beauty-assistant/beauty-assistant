import { publicUserSchema } from '@beauty/shared';
import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { toPublicUserDto, type PublicUserDto } from './dto/user.dto';
import { UserService } from './user.service';
import { WorkingHoursService } from './working-hours/working-hours.service';

/** Public, no sign-in: the web booking page loads the master by the slug from its URL. */
@ApiTags('masters')
@Controller('masters')
export class MastersController {
  constructor(
    private readonly userService: UserService,
    private readonly workingHoursService: WorkingHoursService,
  ) {}

  @ApiOperation({ summary: 'Public page of a master' })
  @ApiOkResponse({ standardSchema: publicUserSchema })
  @ApiNotFoundResponse({ description: 'Master not found' })
  @Get(':slug')
  async findBySlug(@Param('slug') slug: string): Promise<PublicUserDto> {
    const user = await this.userService.findBySlug(slug);
    if (!user) {
      throw new NotFoundException('Master not found');
    }
    return toPublicUserDto(user, await this.workingHoursService.findByUser(user.id));
  }
}
