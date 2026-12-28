import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /** Public link id: the master's booking page is `/<slug>`. Random and unique at sign-up, can be changed later. */
  @Column({ unique: true, length: 40 })
  slug: string;

  @Column({ length: 64 })
  firstName: string;

  @Column({ length: 64 })
  lastName: string;

  /** E.164, normalized by the shared phone schema. */
  @Column({ unique: true, length: 16 })
  telephone: string;

  /** Optional, but unique when set (Postgres allows many NULLs in a unique column). */
  @Column({ type: 'varchar', unique: true, nullable: true })
  email: string | null;

  @Column({ type: 'varchar', nullable: true })
  photo: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  specialization: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  bio: string | null;

  /** First day of the month the master started in, `YYYY-MM-DD`. The API exposes `YYYY-MM`. */
  @Column({ type: 'date', nullable: true })
  practiceStartedAt: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  city: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  address: string | null;

  /** Without the leading `@`. */
  @Column({ type: 'varchar', length: 30, nullable: true })
  instagram: string | null;

  /** Without the leading `@`. */
  @Column({ type: 'varchar', length: 32, nullable: true })
  telegram: string | null;

  /** IANA time zone the working hours are in. */
  @Column({ type: 'varchar', length: 64, default: 'Europe/Kyiv' })
  timezone: string;

  /** Never selected by default: load it explicitly with `addSelect`. */
  @Column({ select: false })
  passwordHash: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
