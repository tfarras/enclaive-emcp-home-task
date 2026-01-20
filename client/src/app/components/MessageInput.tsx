import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  Stack,
  TextField,
  Button,
  CircularProgress,
  useTheme,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

interface MessageInputProps {
  inputMessage: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
  isDisabled: boolean;
}

export function MessageInput({
  inputMessage,
  onInputChange,
  onSend,
  isLoading,
  isDisabled,
}: MessageInputProps) {
  const theme = useTheme();

  const handleOnKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <Card>
      <CardHeader
        title="Send Message"
        subheader="Enter your message and press Enter or click Send"
        titleTypographyProps={{ variant: 'h6' }}
        sx={{
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      />
      <CardContent>
        <Stack spacing={2}>
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Type your message here..."
            value={inputMessage}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleOnKeyDown}
            disabled={isDisabled}
            variant="outlined"
            size="medium"
          />
          <Button
            fullWidth
            variant="contained"
            endIcon={
              isLoading ? (
                <CircularProgress
                  size={20}
                  sx={{ color: theme.palette.text.primary }}
                />
              ) : (
                <SendIcon />
              )
            }
            onClick={onSend}
            disabled={isDisabled}
            size="large"
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: '#000000',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: theme.palette.primary.light,
              },
              '&:disabled': {
                backgroundColor: theme.palette.action.disabled,
                color: theme.palette.secondary.dark,
              },
            }}
          >
            {isLoading ? 'Sending...' : 'Send PING'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
