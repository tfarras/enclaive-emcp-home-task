import { Inject, Injectable } from '@nestjs/common';
import type { Redis } from 'ioredis';

import { RedisServerType } from './redis-server-type.enum';
import { REDIS_CLIENT } from './redis.constants';
import { RedisClient } from './redis.types';

@Injectable()
export class RedisService {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redisClient: RedisClient,
  ) {}

  get defaultClient(): Redis {
    return this.redisClient.clients.get(RedisServerType.Primary);
  }

  getClients(): Map<string, Redis> {
    return this.redisClient.clients;
  }
}
