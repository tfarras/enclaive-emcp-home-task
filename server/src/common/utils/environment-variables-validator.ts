import type { ClassConstructor } from 'class-transformer';
import { plainToClass } from 'class-transformer';
import { validateSync } from 'class-validator';
import { Environment } from '../enums/environment.enum';

export function environmentVariablesValidator(
  config: Record<string, unknown>,
  environment: Environment,
  EnvironmentSchema: ClassConstructor<Record<string, unknown>>,
) {
  const validatedConfig = plainToClass(EnvironmentSchema, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0 && environment !== Environment.Test) {
    throw new Error(errors.toString());
  }

  return validatedConfig;
}
