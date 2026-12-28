import type { AuthResponse } from '@beauty/shared';
import { StandardSchemaValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { randomInt } from 'node:crypto';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from './../src/app.module';
import { User } from './../src/user/user.entity';

const randomPhone = () => `+38099${randomInt(1_000_000, 9_999_999)}`;

describe('Master profile (e2e)', () => {
  let app: NestExpressApplication;
  let me: AuthResponse;
  let other: AuthResponse;

  const signUp = async (): Promise<AuthResponse> => {
    const res = await request(app.getHttpServer())
      .post('/auth/sign-up')
      .send({ firstName: 'Test', lastName: 'Master', telephone: randomPhone(), password: 'Passw0rdA' })
      .expect(201);
    return res.body as AuthResponse;
  };
  const call = (method: 'get' | 'patch' | 'put', url: string) =>
    request(app.getHttpServer())
      [method](url)
      .set('Authorization', `Bearer ${me.accessToken.token}`);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication<NestExpressApplication>();
    app.useGlobalPipes(new StandardSchemaValidationPipe());
    await app.init();
    me = await signUp();
    other = await signUp();
  });

  afterAll(async () => {
    const ids = [me, other].filter(Boolean).map((auth) => auth.user.id);
    if (ids.length) {
      await app.get(DataSource).getRepository(User).delete(ids);
    }
    await app.close();
  });

  it('starts with an empty profile and a default week', async () => {
    expect(me.user).toMatchObject({ bio: null, practiceStartedAt: null, timezone: 'Europe/Kyiv' });
    const { body } = await call('get', '/user/me/working-hours').expect(200);
    expect(body.days).toHaveLength(7);
    expect(body.days[0]).toEqual({
      dayOfWeek: 1,
      isWorking: true,
      startTime: '08:00',
      endTime: '20:00',
    });
  });

  it('updates only the sent fields', async () => {
    await call('patch', '/user/me').send({ bio: 'Bio', practiceStartedAt: '2021-03' }).expect(200);
    const { body } = await call('patch', '/user/me').send({ instagram: '@alina.brows' }).expect(200);
    expect(body).toMatchObject({
      firstName: 'Test',
      bio: 'Bio',
      practiceStartedAt: '2021-03',
      instagram: 'alina.brows',
    });
  });

  it('clears a field with an empty string', async () => {
    const { body } = await call('patch', '/user/me').send({ bio: '' }).expect(200);
    expect(body.bio).toBeNull();
  });

  it.each([
    [{}],
    [{ telephone: '+380501234567' }],
    [{ firstName: '' }],
    [{ practiceStartedAt: '2999-01' }],
    [{ practiceStartedAt: '2021-13' }],
    [{ bio: 'x'.repeat(501) }],
  ])('rejects %j', async (payload) => {
    await call('patch', '/user/me').send(payload).expect(400);
  });

  it('answers 409 for an email that is already used', async () => {
    const email = `${me.user.slug}@example.com`;
    await request(app.getHttpServer())
      .patch('/user/me')
      .set('Authorization', `Bearer ${other.accessToken.token}`)
      .send({ email })
      .expect(200);
    await call('patch', '/user/me').send({ email }).expect(409);
  });

  it('checks slug availability', async () => {
    const check = (slug: string) => call('get', `/user/slug-availability?slug=${slug}`);
    expect((await check(other.user.slug).expect(200)).body.available).toBe(false);
    expect((await check(me.user.slug).expect(200)).body.available).toBe(true);
    expect((await check(`free-${me.user.slug}`).expect(200)).body.available).toBe(true);
    await check('admin').expect(400);
  });

  it('replaces the week and shows it on the public page without phone and email', async () => {
    const days = [1, 2, 3, 4, 5, 6, 7].map((dayOfWeek) => ({
      dayOfWeek,
      isWorking: dayOfWeek !== 7,
      startTime: '10:00',
      endTime: '16:00',
    }));
    await call('put', '/user/me/working-hours').send({ days }).expect(200, { days });

    const { body } = await request(app.getHttpServer()).get(`/masters/${me.user.slug}`).expect(200);
    expect(body.workingHours).toEqual(days);
    expect(body.instagram).toBe('alina.brows');
    expect(body).not.toHaveProperty('telephone');
    expect(body).not.toHaveProperty('email');

    await call('put', '/user/me/working-hours').send({ days: days.slice(1) }).expect(400);
    await call('put', '/user/me/working-hours')
      .send({ days: [days[0], ...days.slice(0, 6)] })
      .expect(400);
    await call('put', '/user/me/working-hours')
      .send({ days: [{ ...days[0], endTime: '09:00' }, ...days.slice(1)] })
      .expect(400);
  });

  it('requires sign-in', async () => {
    await request(app.getHttpServer()).get('/user/me/working-hours').expect(401);
  });
});
