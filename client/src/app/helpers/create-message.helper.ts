import { AcknowledgementResponse } from '../../lib/api/ping/ping.types';
import { Message, PongMessage } from '../types';

export function createMessage(
  message: AcknowledgementResponse | PongMessage,
): Message {
  return {
    ...message,
    id: `${message.type}-${Date.now().toString()}`,
    timestamp: new Date().toLocaleTimeString(),
  };
}
