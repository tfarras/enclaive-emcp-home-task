import { Controller, Get } from '@nestjs/common';
import { HealthRto } from './rtos';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async checkHealth(): Promise<HealthRto> {
    const healthReport = await this.healthService.checkHealth();

    return HealthRto.fromHealthReport(healthReport);
  }
}
