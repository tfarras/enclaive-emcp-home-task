import { MessageType } from '../enums';

export type NotificationPayload = {
  message: string;
  type: MessageType;
};

export class NotificationPayloadVo {
  static createFromMessage(message: string): NotificationPayload {
    return {
      message,
      type: MessageType.Ping,
    };
  }

  // This is a utility class and should not be instantiated
  private constructor() {}
}
