import React from 'react';
import { Card, CardContent, Typography, Stack, Avatar, Box } from '@mui/material';
import { FormatQuote } from '@mui/icons-material';

const TestimonialCard = ({ item }) => {
  if (!item) return null;
  
  return (
    <Card sx={{ 
      minWidth: 300, 
      mx: 2, 
      bgcolor: 'background.paper', 
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: 4
    }}>
      <CardContent>
        <FormatQuote sx={{ color: 'primary.main', mb: 1, opacity: 0.5 }} />
        <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
          "{item.text}"
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar sx={{ bgcolor: 'primary.dark', fontSize: 14 }}>{item.avatar}</Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{item.name}</Typography>
            <Typography variant="caption" color="text.secondary">{item.role}</Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;