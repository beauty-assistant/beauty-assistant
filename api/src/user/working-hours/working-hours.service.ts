import { DEFAULT_WORKING_DAYS, type WorkingDay } from '@beauty/shared';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { User } from '../user.entity';
import { WorkingHours } from './working-hours.entity';

@Injectable()
export class WorkingHoursService {
  constructor(
    @InjectRepository(WorkingHours) private readonly workingHours: Repository<WorkingHours>,
  ) {}

  /** The week from Monday to Sunday. */
  async findByUser(userId: string): Promise<WorkingDay[]> {
    const rows = await this.workingHours.find({ where: { userId }, order: { dayOfWeek: 'ASC' } });
    return rows.map((row) => ({
      dayOfWeek: row.dayOfWeek,
      isWorking: row.isWorking,
      // Postgres returns `HH:MM:SS`.
      startTime: row.startTime.slice(0, 5),
      endTime: row.endTime.slice(0, 5),
    }));
  }

  /** Takes the sign-up transaction's manager, so the user and the week are saved together. */
  async createDefaults(userId: string, manager: EntityManager): Promise<void> {
    await manager.insert(
      WorkingHours,
      DEFAULT_WORKING_DAYS.map((day) => ({ ...day, userId })),
    );
  }

  async replace(userId: string, days: WorkingDay[]): Promise<WorkingDay[]> {
    await this.workingHours.manager.transaction(async (manager) => {
      await manager.upsert(
        WorkingHours,
        days.map((day) => ({ ...day, userId })),
        ['userId', 'dayOfWeek'],
      );
      // Working hours are a part of the profile, so its "updated" date moves too.
      await manager.update(User, { id: userId }, { updatedAt: () => 'now()' });
    });
    return this.findByUser(userId);
  }
}
