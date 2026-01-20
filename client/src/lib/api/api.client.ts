import { env } from '../env';
import { PingClient } from './ping/ping.client';

class ApiClient {
  public readonly ping = new PingClient(env.apiUrl);
}

export const apiClient = new ApiClient();
