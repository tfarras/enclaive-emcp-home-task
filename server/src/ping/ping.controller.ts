import { Body, Controller, Post, Sse, MessageEvent } from '@nestjs/common';
import { PingService } from './ping.service';
import { PingDto } from './dtos/ping.dto';
import { AcknowledgmentRto } from './rtos/acknowledgment.rto';
import { map, Observable } from 'rxjs';
import { MessageType } from '../common/enums';

@Controller('ping')
export class PingController {
  constructor(private readonly pingService: PingService) {}

  @Post()
  ping(@Body() pingDto: PingDto): AcknowledgmentRto {
    const result = this.pingService.handlePing(pingDto.message);

    return result
      ? AcknowledgmentRto.createOk(result)
      : AcknowledgmentRto.createFailed(result);
  }
  /**
   * SSE endpoint to subscribe to PONG events
   */
  @Sse('pong')
  events(): Observable<MessageEvent> {
    return this.pingService.getEventsSubscription().pipe(
      map((data) => {
        return {
          data: {
            ...data,
            type: MessageType.Pong,
          },
        };
      }),
    );
  }
}
