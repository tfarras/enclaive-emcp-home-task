import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsNumber, Min } from 'class-validator';

export function IsStringNumber() {
  return applyDecorators(
    IsNumber(),
    Min(0),
    Transform(({ value }) =>
      Number.isNaN(Number(value)) ? (value as unknown) : Number(value),
    ),
  );
}
