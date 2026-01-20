import { Box, Typography, useTheme } from '@mui/material';

export function Header() {
  const theme = useTheme();

  return (
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Typography
        variant="h2"
        component="h1"
        sx={{
          fontWeight: 600,
          fontSize: { xs: '2rem', md: '3rem' },
          mb: 2,
        }}
      >
        PING/PONG Service
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: theme.palette.text.secondary,
          fontSize: '1.1rem',
        }}
      >
        Send messages and receive real-time responses. Take home challenge for
        Enclaive.
      </Typography>
    </Box>
  );
}
