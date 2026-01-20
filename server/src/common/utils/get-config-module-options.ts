import type { ConfigModuleOptions } from '@nestjs/config';
import type { ClassConstructor } from 'class-transformer';

import { environmentVariablesValidator } from './environment-variables-validator';
import { Environment } from '../enums/environment.enum';

const { DISABLE_ENV_VALIDATION } = process.env;

export function getConfigModuleOptions(
  EnvironmentSchema: ClassConstructor<any>,
  environment: Environment,
): ConfigModuleOptions {
  const validate =
    DISABLE_ENV_VALIDATION?.toLowerCase() === 'true'
      ? undefined
      : (config: Record<string, unknown>) =>
          environmentVariablesValidator(config, environment, EnvironmentSchema);

  return {
    isGlobal: true,
    cache: environment === Environment.Production,
    validate,
  };
}
