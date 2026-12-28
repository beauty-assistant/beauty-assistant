import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MastersController } from './masters.controller';
import { UserController } from './user.controller';
import { User } from './user.entity';
import { UserService } from './user.service';
import { WorkingHours } from './working-hours/working-hours.entity';
import { WorkingHoursService } from './working-hours/working-hours.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, WorkingHours])],
  controllers: [UserController, MastersController],
  providers: [UserService, WorkingHoursService],
  exports: [UserService],
})
export class UserModule {}
