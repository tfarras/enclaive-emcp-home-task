import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';

import { CoreModule } from '../../src/core';
import { PingModule } from '../../src/ping';
import { PingDto } from '../../src/ping/dtos/ping.dto';

describe('POST /ping', () => {
  let module: TestingModule;
  let app: INestApplication;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [CoreModule, PingModule],
    }).compile();

    app = await module.createNestApplication().init();
  });

  afterAll(async () => {
    await module.close();
    jest.clearAllMocks();
  });

  describe('Validation errors', () => {
    it.each([
      [-1, 'not string'],
      ['', 'empty string'],
      [null, 'null'],
      [undefined, 'undefined'],
    ])(
      'returns status 400 when %j is %s',
      async (messageContent, _description) => {
        const dto: PingDto = {
          message: messageContent as PingDto['message'],
        };

        const response = await request(app.getHttpServer())
          .post('/ping')
          .send(dto)
          .expect(400);

        expect(response.body).toMatchObject({
          statusCode: 400,
        });
      },
    );
  });

  describe('when message is valid', () => {
    it('should return status 200 and acknowledgment payload', async () => {
      const dto: PingDto = {
        message: 'ping',
      };

      const response = await request(app.getHttpServer())
        .post('/ping')
        .send(dto)
        .expect(201);

      expect(response.body).toMatchObject({
        message: dto.message,
        timestamp: expect.any(Number),
        type: 'PING',
        status: 'OK',
      });
    });
  });
});
