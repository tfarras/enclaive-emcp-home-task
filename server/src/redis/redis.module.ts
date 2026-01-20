import type { DynamicModule, OnModuleDestroy } from '@nestjs/common';
import { Global, Inject, Module } from '@nestjs/common';
import Redis from 'ioredis';

import { REDIS_CLIENT, REDIS_MODULE_OPTIONS } from './redis.constants';
import { RedisService } from './redis.service';
import type {
  RedisModuleAsyncOptions,
  RedisModuleOptions,
} from './redis.types';
import { RedisClient } from './redis.types';
import { RedisStreamService } from './redis-stream.service';

@Module({
  providers: [RedisService, RedisStreamService],
  exports: [RedisService, RedisStreamService],
})
@Global()
export class RedisModule implements OnModuleDestroy {
  static forRoot(
    options: RedisModuleOptions | RedisModuleOptions[],
  ): DynamicModule {
    return {
      module: RedisModule,
      providers: [
        RedisModule.clientProvider,
        { provide: REDIS_MODULE_OPTIONS, useValue: options },
      ],
      exports: [RedisService],
    };
  }

  static forRootAsync({
    imports,
    inject,
    useFactory,
  }: RedisModuleAsyncOptions): DynamicModule {
    return {
      module: RedisModule,
      imports,
      providers: [
        RedisModule.clientProvider,
        {
          provide: REDIS_MODULE_OPTIONS,
          inject,
          useFactory,
        },
      ],
      exports: [RedisService],
    };
  }

  private static get clientProvider() {
    return {
      provide: REDIS_CLIENT,
      inject: [REDIS_MODULE_OPTIONS],
      async useFactory(
        options: RedisModuleOptions | RedisModuleOptions[],
      ): Promise<RedisClient> {
        const optionsArray: RedisModuleOptions[] = Array.isArray(options)
          ? [...options]
          : [options];
        const clients = new Map<string, Redis>();

        await Promise.all(
          optionsArray.map(async (moduleOptions) => {
            const key = moduleOptions.name;

            if (clients.has(key)) {
              throw new Error(
                `${key || 'default'} client is already registered`,
              );
            }

            clients.set(key, await RedisModule.getClient(moduleOptions));
          }),
        );

        return {
          clients,
          size: clients.size,
        };
      },
    };
  }

  private static async getClient(options: RedisModuleOptions): Promise<Redis> {
    const { onClientReady, url, ...opt } = options;
    const client = url ? new Redis(url) : new Redis(opt);
    if (onClientReady) {
      onClientReady(client);
    }

    return client;
  }

  constructor(
    @Inject(REDIS_MODULE_OPTIONS)
    private readonly options: RedisModuleOptions | RedisModuleOptions[],
    @Inject(REDIS_CLIENT)
    private readonly redisClient: RedisClient,
  ) {}

  private static closeConnection(redisClient: RedisClient) {
    return (options: RedisModuleOptions) => {
      const client = redisClient.clients.get(options.name);

      if (client && !options.keepAlive) {
        client.disconnect();
      }
    };
  }

  onModuleDestroy() {
    const close = RedisModule.closeConnection(this.redisClient);

    if (Array.isArray(this.options)) {
      for (const option of this.options) {
        close(option);
      }
    } else {
      close(this.options);
    }
  }
}
