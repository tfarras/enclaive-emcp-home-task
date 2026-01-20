import { useState, useEffect, useRef } from 'react';
import { Message, PongMessage } from '../types';
import { createMessage } from '../helpers/create-message.helper';
import { apiClient } from '../../lib/api/api.client';
import {
  EventSourceClient,
  EventSourceEvents,
} from '../../lib/api/common/eventsource.client';

type UsePongProps = {
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
};

export function usePong({ setMessages }: UsePongProps) {
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSourceClient<PongMessage> | null>(null);

  const onOpen = () => {
    setConnected(true);
    setError(null);

    console.info('SSE Connected');
  };

  const onMessage: EventSourceEvents<PongMessage>['onMessage'] = (
    data,
    _event,
  ) => {
    const pongMessage = createMessage(data);

    setMessages((prev) => [pongMessage, ...prev]);
    setError(null);
  };

  useEffect(() => {
    const connectSSE = () => {
      try {
        const eventSourceClient = new EventSourceClient<PongMessage>(
          apiClient.ping.getPongEndpoint(),
        );

        const onError = () => {
          setConnected(false);
          setError('Lost connection to server');

          eventSourceClient.disconnect();

          // Attempt to reconnect after 3 seconds
          setTimeout(connectSSE, 3000);
        };

        eventSourceClient.connect({
          onOpen,
          onMessage,
          onError,
        });

        eventSourceRef.current = eventSourceClient;
      } catch (err) {
        setConnected(false);
        setError('Failed to connect to server');
        console.error('SSE Connection error:', err);

        // Attempt to reconnect after 3 seconds
        setTimeout(connectSSE, 3000);
      }
    };

    connectSSE();

    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.disconnect();
      }
    };
  }, []);

  return {
    connected,
    pongError: error,
  };
}
