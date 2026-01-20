import { Container, Stack } from '@mui/material';
import {
  Header,
  ConnectionStatus,
  ErrorAlert,
  MessageInput,
  MessageHistory,
  Footer,
} from '../components';
import { usePong } from '../hooks/usePong';
import { usePing } from '../hooks/usePing';

export function HomePage() {
  const {
    sendPing,
    inputMessage,
    setInputMessage,
    messages,
    setMessages,
    loading,
    error,
    setError,
  } = usePing();
  const { connected, pongError } = usePong({
    setMessages,
  });

  return (
    <div className="app-container">
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack spacing={4}>
          <Header />
          <ConnectionStatus connected={connected} />
          <ErrorAlert
            error={error || pongError}
            onClose={() => setError(null)}
          />
          <MessageInput
            inputMessage={inputMessage}
            onInputChange={setInputMessage}
            onSend={sendPing}
            isLoading={loading}
            isDisabled={loading || !connected}
          />
          <MessageHistory messages={messages} />
          <Footer />
        </Stack>
      </Container>
    </div>
  );
}
