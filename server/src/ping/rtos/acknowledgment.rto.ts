import { MessageType } from '../../common/enums';
import { NotificationPayload } from '../../common/vo/notification-payload.vo';

type AcknowledgmentStatus = 'OK' | 'FAILED';

export class AcknowledgmentRto implements NotificationPayload {
  public static createOk(
    notificationPayload: NotificationPayload,
  ): AcknowledgmentRto {
    return new AcknowledgmentRto(notificationPayload, 'OK');
  }

  public static createFailed(
    notificationPayload: NotificationPayload,
  ): AcknowledgmentRto {
    return new AcknowledgmentRto(notificationPayload, 'FAILED');
  }

  public readonly message: string;
  public readonly timestamp: number;
  public readonly type: MessageType;
  public readonly status: AcknowledgmentStatus;

  private constructor(
    notificationPayload: NotificationPayload,
    status: AcknowledgmentStatus,
  ) {
    Object.assign(this, notificationPayload);

    this.status = status;
  }
}
