import { useState } from 'react';
import { apiClient } from '../../lib/api/api.client';
import { Message } from '../types';
import { createMessage } from '../helpers/create-message.helper';

export const usePing = () => {
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const sendPing = async () => {
    if (!inputMessage.trim()) {
      setError('Please enter a message');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.ping.triggerPing(inputMessage);

      if (response) {
        const pingMessage: Message = createMessage(response);

        setMessages((prev) => [pingMessage, ...prev]);
        setInputMessage('');
      }
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Failed to send PING';

      setError(errorMessage);
      console.error('Error sending ping:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    inputMessage,
    setInputMessage,
    messages,
    setMessages,
    loading,
    error,
    setError,
    sendPing,
  };
};
