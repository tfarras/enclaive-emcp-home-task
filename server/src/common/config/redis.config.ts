import { registerAs } from '@nestjs/config';

import { RedisModuleOptions, RedisServerType } from '../../redis';

export const REDIS_CONFIG_TOKEN = Symbol('REDIS_CONFIG_TOKEN');

export const RedisConfig = registerAs(
  REDIS_CONFIG_TOKEN.toString(),
  async (): Promise<RedisModuleOptions[]> => {
    const redisHost = process.env.REDIS_HOST || 'localhost';
    const redisPort = process.env.REDIS_PORT || '6379';
    const redisPassword = process.env.REDIS_PASSWORD || undefined;

    const redisServers = [
      {
        name: RedisServerType.Primary,
        host: redisHost,
        port: Number.parseInt(redisPort, 10),
        maxRetriesPerRequest: 5,
        enableReadyCheck: false,
        password: redisPassword,
      },
    ];

    return redisServers;
  },
);
