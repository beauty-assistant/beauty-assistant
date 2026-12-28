import type { MigrationInterface, QueryRunner } from 'typeorm';

/** The schema `synchronize: true` used to create. Does nothing on a database that already has it. */
export class InitialSchema1798400000000 implements MigrationInterface {
  name = 'InitialSchema1798400000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    if (await queryRunner.hasTable('users')) {
      return;
    }

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "slug" character varying(40) NOT NULL,
        "firstName" character varying(64) NOT NULL,
        "lastName" character varying(64) NOT NULL,
        "telephone" character varying(16) NOT NULL,
        "email" character varying,
        "photo" character varying,
        "passwordHash" character varying NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_bc0c27d77ee64f0a097a5c269b3" UNIQUE ("slug"),
        CONSTRAINT "UQ_aacbcbfc16077f6b485951adfb4" UNIQUE ("telephone"),
        CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"),
        CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "user_sessions" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "userId" uuid NOT NULL,
        "sessionKey" character varying NOT NULL,
        "sessionId" character varying NOT NULL,
        "ip" character varying,
        "userAgent" character varying,
        "expiresAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        "lastActivity" TIMESTAMP WITH TIME ZONE NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_8082a7147febc97e417b800fa97" UNIQUE ("sessionKey"),
        CONSTRAINT "PK_e93e031a5fed190d4789b6bfd83" PRIMARY KEY ("id"),
        CONSTRAINT "FK_55fa4db8406ed66bc7044328427" FOREIGN KEY ("userId")
          REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);
    await queryRunner.query(
      `CREATE INDEX "IDX_55fa4db8406ed66bc704432842" ON "user_sessions" ("userId")`,
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "user_sessions"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
