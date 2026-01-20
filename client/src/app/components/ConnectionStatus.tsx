import { Box, Chip, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';

interface ConnectionStatusProps {
  connected: boolean;
}

export function ConnectionStatus({ connected }: ConnectionStatusProps) {
  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Chip
        icon={connected ? <CheckCircleIcon /> : <ErrorIcon />}
        label={connected ? 'Connected' : 'Disconnected'}
        sx={{
          backgroundColor: connected
            ? theme.palette.success.light
            : theme.palette.error.light,
          color: theme.palette.text.primary,
          border: `1px solid ${connected ? theme.palette.success.main : theme.palette.error.main}`,
        }}
      />
    </Box>
  );
}
