import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { RedisService } from './redis.service';
import { Observable } from 'rxjs';

@Injectable()
export class RedisStreamService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisStreamService.name);
  private destroyed = false;

  constructor(private readonly redisService: RedisService) {}

  onModuleDestroy() {
    this.destroyed = true;
  }

  async addToStream(
    stream: string,
    message: Record<string, unknown>,
  ): Promise<string> {
    return this.redisService.defaultClient.xadd(
      stream,
      '*',
      'data',
      JSON.stringify(message),
    );
  }

  subscribeToStream<T>(stream: string): Observable<T> {
    return new Observable<T>((subscriber) => {
      let cancelled = false;

      const loop = async () => {
        while (!cancelled && !this.destroyed) {
          try {
            const data = await this.redisService.defaultClient.xread(
              'STREAMS',
              stream,
              '0',
            );

            const messages = data ? data[0][1] : [];

            for (let index = 0; index < messages.length; index++) {
              const [messageId, fields] = messages[index];
              const [_key, value] = fields;

              subscriber.next(JSON.parse(value) as T);

              await this.redisService.defaultClient.xdel(stream, messageId);
            }
          } catch (error) {
            this.logger.error(`Error processing stream: ${error.message}`);
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }
        }
      };

      loop();

      return () => {
        cancelled = true;
      };
    });
  }
}
