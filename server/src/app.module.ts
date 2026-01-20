import { Module } from '@nestjs/common';
import { CoreModule } from './core';
import { HealthModule } from './health';
import { PingModule } from './ping';

@Module({
  imports: [CoreModule, HealthModule, PingModule],
})
export class AppModule {}
