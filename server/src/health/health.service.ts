import { Injectable, Optional } from '@nestjs/common';
import { RedisService } from '../redis';
import { HealthReport } from './health.type';
import { HealthStatus } from './health-status.enum';

@Injectable()
export class HealthService {
  constructor(
    @Optional()
    private readonly redisService: RedisService,
  ) {}

  async checkHealth(): Promise<HealthReport> {
    const redisPingResult = await this.redisService?.defaultClient.ping();
    const isRedisHealthy = redisPingResult === 'PONG';

    return {
      http: HealthStatus.HEALTHY,
      redis: isRedisHealthy ? HealthStatus.HEALTHY : HealthStatus.UNHEALTHY,
    };
  }
}
