import { Box, Typography, useTheme } from '@mui/material';

export function Footer() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        textAlign: 'center',
        pt: 4,
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Typography
        sx={{
          color: theme.palette.secondary.dark,
          fontSize: '0.9rem',
        }}
      >
        Ensure the backend server is running on localhost:3001
      </Typography>
    </Box>
  );
}
