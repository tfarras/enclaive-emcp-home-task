import { AxiosClient } from '../common/axios.client';
import { AcknowledgementResponse } from './ping.types';

export class PingClient extends AxiosClient {
  private static ENDPOINT = {
    PING: '/ping',
    PONG: '/ping/pong',
  } as const;

  triggerPing(message: string): Promise<AcknowledgementResponse> {
    return this.post<AcknowledgementResponse>(PingClient.ENDPOINT.PING, {
      message,
    });
  }

  getPongEndpoint(): string {
    return `${this.axios.defaults.baseURL}${PingClient.ENDPOINT.PONG}`;
  }
}
