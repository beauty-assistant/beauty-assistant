import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Fills the new profile fields of the users that exist when it runs: all of them are test accounts.
 * Runs once, so users who sign up later start with an empty profile.
 */
export class TestUserPlaceholders1798400002000 implements MigrationInterface {
  name = 'TestUserPlaceholders1798400002000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "users" SET
        "specialization" = COALESCE("specialization", 'Бровист · візажист'),
        "bio" = COALESCE("bio", 'Тестовий опис майстра. Працюю з натуральними формами: архітектура та фарбування брів, ламінування, макіяж.'),
        "practiceStartedAt" = COALESCE("practiceStartedAt", '2021-03-01'),
        "city" = COALESCE("city", 'Київ'),
        "address" = COALESCE("address", 'вул. Тестова, 1'),
        "instagram" = COALESCE("instagram", 'test_' || left(replace("slug", '-', '_'), 25)),
        "telegram" = COALESCE("telegram", 'test_' || left(replace("slug", '-', '_'), 25))
    `);
  }

  /** The columns themselves go away in the previous migration's `down`. */
  async down(): Promise<void> {}
}
