import {
  Box,
  ListItem,
  Stack,
  Chip,
  Typography,
  Divider,
  useTheme,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { MessageType } from '../../lib/enums/message-type.enum';

interface MessageItemProps {
  message: string;
  type: 'PING' | 'PONG';
  timestamp: string;
  showDivider: boolean;
}

export function MessageItem({
  message,
  type,
  timestamp,
  showDivider,
}: MessageItemProps) {
  const theme = useTheme();
  const isPong = type === 'PONG';

  return (
    <>
      <ListItem
        sx={{
          backgroundColor: isPong
            ? theme.palette.background.paper
            : theme.palette.background.default,
          py: 2,
          px: 2,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 2,
        }}
      >
        <Box sx={{ pt: 0.5 }}>
          {isPong ? (
            <CheckCircleIcon sx={{ color: theme.palette.success.main }} />
          ) : (
            <SendIcon sx={{ color: theme.palette.text.primary }} />
          )}
        </Box>
        <Box sx={{ flex: 1 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Chip
              label={type}
              size="small"
              sx={{
                backgroundColor: isPong
                  ? theme.palette.success.light
                  : theme.palette.background.paper,
                color: isPong
                  ? theme.palette.success.main
                  : theme.palette.text.primary,
                border: isPong
                  ? `1px solid ${theme.palette.success.main}`
                  : `1px solid ${theme.palette.divider}`,
              }}
            />
            <Typography
              sx={{
                color: theme.palette.secondary.dark,
                fontSize: '0.875rem',
              }}
            >
              {timestamp}
            </Typography>
          </Stack>
          <Typography sx={{ color: theme.palette.text.primary }}>
            {message}
          </Typography>
        </Box>
      </ListItem>
      {showDivider && <Divider sx={{ borderColor: theme.palette.divider }} />}
    </>
  );
}
