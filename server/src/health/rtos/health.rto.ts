import { HealthStatus } from '../health-status.enum';
import { HealthReport } from '../health.type';

export class HealthRto implements HealthReport {
  public static fromHealthReport(healthReport: HealthReport): HealthRto {
    return new this(healthReport);
  }

  public http: HealthStatus;
  public redis: HealthStatus;

  private constructor(healthReport: HealthReport) {
    this.http = healthReport.http;
    this.redis = healthReport.redis;
  }
}
