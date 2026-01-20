import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { EventSource } from 'eventsource';
import * as request from 'supertest';

import { CoreModule } from '../../src/core';
import { PingModule } from '../../src/ping';

describe('SSE (e2e)', () => {
  let app: INestApplication;
  let url: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [CoreModule, PingModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.listen(0);

    const server = app.getHttpServer();
    const address = server.address();
    url = `http://127.0.0.1:${address.port}/ping/pong`;
  });

  afterAll(async () => {
    await app.close();
  });

  it('receives PONG message after PING trigger', (done) => {
    const es = new EventSource(url);

    es.onmessage = (msg) => {
      const payload = JSON.parse(msg.data);

      expect(payload).toEqual({
        message: 'SSE test',
        type: 'PONG',
      });

      es.close();
      done();
    };

    es.onerror = (err) => {
      es.close();
      done(err);
    };

    request(app.getHttpServer())
      .post('/ping')
      .send({ message: 'SSE test' })
      .expect(201)
      .catch(done);
  });
});
