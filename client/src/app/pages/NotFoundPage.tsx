import { Box, Button, Container, Typography, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorIcon from '@mui/icons-material/Error';

export function NotFoundPage() {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <ErrorIcon
            sx={{
              fontSize: 120,
              color: theme.palette.text.primary,
              opacity: 0.8,
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: '6rem',
              fontWeight: 600,
              color: theme.palette.text.primary,
              lineHeight: 1,
            }}
          >
            404
          </Typography>

          <Typography
            variant="h4"
            sx={{
              color: theme.palette.text.primary,
              fontWeight: 500,
            }}
          >
            Page Not Found
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: theme.palette.text.secondary,
              fontSize: '1.1rem',
              maxWidth: '400px',
            }}
          >
            Sorry, the page you're looking for doesn't exist. Let's get you back
            on track!
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
              sx={{
                backgroundColor: theme.palette.primary.main,
                color: '#000000',
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: theme.palette.primary.light,
                },
              }}
            >
              Go Home
            </Button>

            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate(-1)}
              sx={{
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                fontWeight: 600,
                '&:hover': {
                  backgroundColor: theme.palette.background.paper,
                  borderColor: theme.palette.primary.main,
                },
              }}
            >
              Go Back
            </Button>
          </Box>
        </Box>
      </Container>
    </div>
  );
}
