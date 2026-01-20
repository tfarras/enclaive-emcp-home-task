import { MessageType } from '../../enums/message-type.enum';

type AcknowledgmentStatus = 'OK' | 'FAILED';

export type AcknowledgementResponse = {
  message: string;
  type: MessageType;
  status: AcknowledgmentStatus;
};
