import { Injectable } from '@nestjs/common';
import {
  NotificationPayload,
  NotificationPayloadVo,
} from '../common/vo/notification-payload.vo';

import { RedisStreamService } from '../redis';
import { PING_PONG_STREAM } from './ping.constants';
import { Observable } from 'rxjs';

@Injectable()
export class PingService {
  constructor(private readonly redisStreamsService: RedisStreamService) {}

  handlePing(message: string): NotificationPayload {
    const notificationPayload =
      NotificationPayloadVo.createFromMessage(message);
    const result = this.publishNotification(notificationPayload);

    if (!result) {
      return;
    }

    return notificationPayload;
  }

  getEventsSubscription(): Observable<NotificationPayload> {
    return this.redisStreamsService.subscribeToStream(PING_PONG_STREAM);
  }

  private publishNotification(notificationPayload: NotificationPayload) {
    return this.redisStreamsService.addToStream(
      PING_PONG_STREAM,
      notificationPayload,
    );
  }
}
