import React from 'react';
import { Box, Typography, Container, Stack, Link } from '@mui/material';

const apps = [
  { name: 'WhatsApp', color: '#25D366' }, { name: 'Telegram', color: '#0088cc' },
  { name: 'Discord', color: '#5865F2' }, { name: 'Slack', color: '#E01E5A' },
  { name: 'Signal', color: '#3A76F0' }, { name: 'iMessage', color: '#007AFF' },
  { name: 'Claude', color: '#D97757' }, { name: 'GPT', color: '#10A37F' },
  { name: 'Spotify', color: '#1DB954' }, { name: 'Hue', color: '#4285F4' },
  { name: 'Obsidian', color: '#8257E5' }, { name: 'Twitter', color: '#ffffff' },
  { name: 'Browser', color: '#4285F4' }, { name: 'Gmail', color: '#EA4335' },
  { name: 'GitHub', color: '#ffffff' }
];

const Integrations = () => {
  return (
    <Container sx={{textAlign: 'center' }}>
      <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 4, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Box component="span" sx={{ color: '#ff5f56', mr: 1 }}>❯</Box> Works With Everything
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, mb: 6 }}>
        {apps.map((app) => (
          <Box key={app.name} sx={{
            px: 3, py: 1.5, borderRadius: 10, bgcolor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 1.5,
            transition: 'all 0.2s ease-in-out', cursor: 'pointer',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.07)',
              borderColor: app.color,
              transform: 'translateY(-2px)',
              boxShadow: `0 4px 20px -5px ${app.color}44`
            }
          }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: app.color }} />
            <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', fontWeight: 500 }}>
              {app.name}
            </Typography>
          </Box>
        ))}
      </Box>

      <Stack direction="row" spacing={3} justifyContent="center">
        <Link href="#" sx={{ color: '#ff5f56', textDecoration: 'none', fontWeight: 600, '&:hover': { opacity: 0.8 } }}>
          View all 50+ integrations →
        </Link>
        <Box sx={{ color: 'rgba(255,255,255,0.2)' }}>•</Box>
        <Link href="#" sx={{ color: '#ff5f56', textDecoration: 'none', fontWeight: 600, '&:hover': { opacity: 0.8 } }}>
          See what people built →
        </Link>
      </Stack>
    </Container>
  );
};

export default Integrations;