import {
  Card,
  CardHeader,
  CardContent,
  Box,
  Typography,
  List,
  useTheme,
} from '@mui/material';
import { Message } from '../types';
import { MessageItem } from './MessageItem';

interface MessageHistoryProps {
  messages: Message[];
}

export function MessageHistory({ messages }: MessageHistoryProps) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        maxHeight: '600px',
        overflow: 'auto',
      }}
    >
      <CardHeader
        title="Message History"
        subheader={`${messages.length} message${messages.length !== 1 ? 's' : ''}`}
        titleTypographyProps={{ variant: 'h6' }}
        sx={{
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      />
      <CardContent sx={{ p: 0 }}>
        {messages.length === 0 ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography sx={{ color: theme.palette.secondary.dark }}>
              No messages yet. Send a PING!
            </Typography>
          </Box>
        ) : (
          <List sx={{ width: '100%' }}>
            {messages.map((msg, index) => (
              <MessageItem
                key={msg.id}
                message={msg.message}
                type={msg.type}
                timestamp={msg.timestamp}
                showDivider={index < messages.length - 1}
              />
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}
