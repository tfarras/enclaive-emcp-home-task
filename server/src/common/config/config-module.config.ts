import { ConfigModuleOptions } from '@nestjs/config';

import { ServerConfig } from './server.config';
import { RedisConfig } from './redis.config';
import { EnvironmentSchema } from '../schemas';
import { Environment } from '../enums';
import { getConfigModuleOptions } from '../utils';

export const ConfigModuleConfig: ConfigModuleOptions = {
  ...getConfigModuleOptions(
    EnvironmentSchema,
    process.env.ENVIRONMENT as Environment,
  ),
  load: [ServerConfig, RedisConfig],
};
