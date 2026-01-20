import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CoreModule } from '../../src/core';
import { HealthModule, HealthService } from '../../src/health';
import * as request from 'supertest';

describe(HealthService.name, () => {
  describe('with RedisModule', () => {
    let module: TestingModule;
    let service: HealthService;
    let app: INestApplication;

    beforeAll(async () => {
      module = await Test.createTestingModule({
        imports: [CoreModule, HealthModule],
      }).compile();
      app = await module.createNestApplication().init();
      service = module.get(HealthService);
    });

    afterAll(async () => {
      await module.close();
      jest.clearAllMocks();
    });

    it('should be defined', () => {
      expect(service).toBeDefined();
    });

    it('should have healthy status', async () => {
      const response = await request(app.getHttpServer())
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        http: 'healthy',
        redis: 'healthy',
      });
    });
  });

  describe('without RedisModule', () => {
    let module: TestingModule;
    let app: INestApplication;

    beforeAll(async () => {
      module = await Test.createTestingModule({
        imports: [HealthModule],
      }).compile();
      app = await module.createNestApplication().init();
    });

    afterAll(async () => {
      await module.close();
      jest.clearAllMocks();
    });

    it('should have unhealthy status for redis', async () => {
      const response = await request(app.getHttpServer())
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        http: 'healthy',
        redis: 'unhealthy',
      });
    });
  });
});
