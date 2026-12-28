import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { User } from '../user.entity';

/** One row per weekday, always 7 per user. */
@Entity('working_hours')
@Check('CHK_working_hours_day', '"dayOfWeek" BETWEEN 1 AND 7')
@Check('CHK_working_hours_range', '"startTime" < "endTime"')
export class WorkingHours {
  @PrimaryColumn('uuid', { primaryKeyConstraintName: 'PK_working_hours' })
  userId: string;

  /** ISO weekday: 1 = Monday … 7 = Sunday. */
  @PrimaryColumn('smallint', { primaryKeyConstraintName: 'PK_working_hours' })
  dayOfWeek: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', foreignKeyConstraintName: 'FK_working_hours_user' })
  user: User;

  @Column({ default: true })
  isWorking: boolean;

  /** Local time of the master. Kept on days off, so turning the day back on restores it. */
  @Column({ type: 'time', default: '08:00:00' })
  startTime: string;

  @Column({ type: 'time', default: '20:00:00' })
  endTime: string;
}
