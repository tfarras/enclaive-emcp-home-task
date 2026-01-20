import { IsString, MinLength } from 'class-validator';

export class PingDto {
  /**
   * @example "ping"
   */
  @IsString()
  @MinLength(1)
  message: string;
}
