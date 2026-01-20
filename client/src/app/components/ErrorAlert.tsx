import { Alert, useTheme } from '@mui/material';

interface ErrorAlertProps {
  error: string | null;
  onClose: () => void;
}

export function ErrorAlert({ error, onClose }: ErrorAlertProps) {
  const theme = useTheme();

  if (!error) return null;

  return (
    <Alert
      severity="error"
      onClose={onClose}
      sx={{
        backgroundColor: theme.palette.error.light,
        color: theme.palette.error.main,
        border: `1px solid ${theme.palette.error.dark}`,
      }}
    >
      {error}
    </Alert>
  );
}
