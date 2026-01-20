import { createTheme } from '@mui/material';

export const defaultTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0f0f0f',
      paper: '#1a1a1a',
    },
    primary: {
      main: '#ffffff',
      light: '#e5e5e5',
      dark: '#b0b0b0',
    },
    secondary: {
      main: '#cccccc',
      light: '#f0f0f0',
      dark: '#666666',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
    success: {
      main: '#4ade80',
      light: '#2d5016',
      dark: '#22c55e',
    },
    error: {
      main: '#ef4444',
      light: '#5a2c2c',
      dark: '#dc2626',
    },
    warning: {
      main: '#fbbf24',
    },
    info: {
      main: '#3b82f6',
    },
    divider: '#333333',
    action: {
      disabled: '#444444',
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a1a1a',
          border: '1px solid #333333',
          boxShadow: 'none',
        },
      },
    },
  },
});
