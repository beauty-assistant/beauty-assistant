import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule, type SwaggerDocumentOptions } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthCookies } from './auth/cookies';

const documentOptions: SwaggerDocumentOptions = {
  // Same conversion Nest does on its own, except that dates don't throw: they are sent as ISO strings.
  standardSchemaConverter: (schema, { schemaType }) => ({
    schema: z.toJSONSchema(schema as z.ZodType, {
      target: 'openapi-3.0',
      io: schemaType,
      unrepresentable: 'any',
      override: ({ zodSchema, jsonSchema }) => {
        if (zodSchema._zod.def.type === 'date') {
          jsonSchema.type = 'string';
          jsonSchema.format = 'date-time';
        }
      },
    }),
  }),
};

/** Swagger UI at `/docs`, the OpenAPI document at `/docs-json`. */
export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Beauty Assistant API')
    .setDescription(
      'After sign-up or sign-in the browser keeps the auth cookies, so protected routes work here right away. ' +
        'Or press Authorize and paste `accessToken.token`.',
    )
    .addBearerAuth()
    .addCookieAuth(AuthCookies.accessToken.name)
    .build();

  SwaggerModule.setup(
    'docs',
    app,
    () => SwaggerModule.createDocument(app, config, documentOptions),
    { swaggerOptions: { persistAuthorization: true } },
  );
}
