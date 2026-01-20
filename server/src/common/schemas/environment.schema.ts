import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Environment } from '../enums';
import { IsStringNumber } from '../decorators';

export class EnvironmentSchema {
  @IsEnum(Environment)
  ENVIRONMENT: Environment;

  @IsStringNumber()
  PORT: number;

  @IsString()
  @IsNotEmpty()
  REDIS_HOST: string;

  @IsStringNumber()
  REDIS_PORT: number;

  @IsString()
  @IsOptional()
  REDIS_PASSWORD?: string;
}
