import { HealthStatus } from './health-status.enum';

export type HealthReport = Record<'http' | 'redis', HealthStatus>;
