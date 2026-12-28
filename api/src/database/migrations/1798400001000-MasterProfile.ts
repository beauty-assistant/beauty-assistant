import type { MigrationInterface, QueryRunner } from 'typeorm';

/** Profile fields and working hours. Users that already exist get the default week. */
export class MasterProfile1798400001000 implements MigrationInterface {
  name = 'MasterProfile1798400001000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
        ADD "specialization" character varying(100),
        ADD "bio" character varying(500),
        ADD "practiceStartedAt" date,
        ADD "city" character varying(100),
        ADD "address" character varying(200),
        ADD "instagram" character varying(30),
        ADD "telegram" character varying(32),
        ADD "timezone" character varying(64) NOT NULL DEFAULT 'Europe/Kyiv'
    `);
    await queryRunner.query(`
      CREATE TABLE "working_hours" (
        "userId" uuid NOT NULL,
        "dayOfWeek" smallint NOT NULL,
        "isWorking" boolean NOT NULL DEFAULT true,
        "startTime" TIME NOT NULL DEFAULT '08:00:00',
        "endTime" TIME NOT NULL DEFAULT '20:00:00',
        CONSTRAINT "CHK_working_hours_day" CHECK ("dayOfWeek" BETWEEN 1 AND 7),
        CONSTRAINT "CHK_working_hours_range" CHECK ("startTime" < "endTime"),
        CONSTRAINT "PK_working_hours" PRIMARY KEY ("userId", "dayOfWeek"),
        CONSTRAINT "FK_working_hours_user" FOREIGN KEY ("userId")
          REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(`
      INSERT INTO "working_hours" ("userId", "dayOfWeek")
      SELECT "users"."id", "day" FROM "users" CROSS JOIN generate_series(1, 7) AS "day"
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "working_hours"`);
    await queryRunner.query(`
      ALTER TABLE "users"
        DROP COLUMN "specialization",
        DROP COLUMN "bio",
        DROP COLUMN "practiceStartedAt",
        DROP COLUMN "city",
        DROP COLUMN "address",
        DROP COLUMN "instagram",
        DROP COLUMN "telegram",
        DROP COLUMN "timezone"
    `);
  }
}
