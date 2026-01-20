export interface Message {
  id: string;
  message: string;
  type: 'PING' | 'PONG';
  timestamp: string;
}

export interface PongMessage {
  message: string;
  type: 'PONG';
}
