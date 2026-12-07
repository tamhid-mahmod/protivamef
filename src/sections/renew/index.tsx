'use client';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { Logo } from 'src/components/logo';

// ----------------------------------------------------------------------

const DURATION = 10;

type Props = {
  children: React.ReactNode;
  expiryDate: string;
};

export function ReNew({ children, expiryDate }: Props) {
  const [remaining, setRemaining] = useState(DURATION);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (remaining === 0) {
    return <>{children}</>;
  }

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 3,
        py: 5,
      }}
    >
      <Stack
        spacing={3}
        alignItems="center"
        sx={{
          width: '100%',
          maxWidth: 480,
          textAlign: 'center',
        }}
      >
        <Logo sx={{ width: 80, height: 80 }} />

        <Stack spacing={1.5}>
          <Typography variant="h4">Hosting Renewal Reminder</Typography>

          <Typography color="text.secondary">
            Your hosting subscription is approaching its expiration date. Please renew your hosting
            service before the due date to ensure uninterrupted access and service availability.
          </Typography>
        </Stack>

        <Box
          sx={{
            width: '100%',
            p: 3,
            borderRadius: 2,
            bgcolor: 'background.neutral',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Hosting expiration date
          </Typography>

          <Typography variant="h5" color="warning.main" sx={{ mt: 1 }}>
            {expiryDate}
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          For renewal assistance, please contact your service provider.
        </Typography>

        <Stack spacing={1} sx={{ width: '100%', pt: 2 }}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption" color="text.secondary">
              Continuing to dashboard
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {remaining}s
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={(remaining / DURATION) * 100}
            sx={{
              height: 5,
              borderRadius: 5,
            }}
          />
        </Stack>
      </Stack>
    </Box>
  );
}
