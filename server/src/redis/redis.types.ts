import type { ModuleMetadata } from '@nestjs/common';
import type { Redis, RedisOptions } from 'ioredis';

export type RedisModuleOptions = {
  name: string;
  url?: string;
  onClientReady?(client: Redis): void;
} & RedisOptions;

export type RedisModuleAsyncOptions = {
  useFactory?: (
    ...arguments_: any[]
  ) =>
    | RedisModuleOptions
    | RedisModuleOptions[]
    | Promise<RedisModuleOptions>
    | Promise<RedisModuleOptions[]>;
  inject?: any[];
} & Pick<ModuleMetadata, 'imports'>;

export type RedisClient = {
  clients: Map<string, Redis>;
  size: number;
};
