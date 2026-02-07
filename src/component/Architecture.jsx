import React from 'react';
import { Box, Typography, Container, Stack, Paper, Divider } from '@mui/material';
import { LaptopMac, Storage, CloudQueue, ArrowForward } from '@mui/icons-material';

const Architecture = () => {
  return (
    <Container>
      {/* Heading with the exact red caret style */}
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 6, display: 'flex', alignItems: 'center' }}>
        <Box component="span" sx={{ color: '#ff5f56', mr: 1.5 }}>❯</Box> Private Architecture
      </Typography>

      <Stack 
        direction={{ xs: 'column', md: 'row' }} 
        spacing={4} 
        alignItems="center" 
        justifyContent="space-between"
      >
        {/* Step 1: Your Device */}
        <Paper elevation={0} sx={stepPaperStyle}>
          <LaptopMac sx={{ fontSize: 40, color: '#00f2ff', mb: 2 }} />
          <Typography variant="h6" fontWeight={700}>Your Device</Typography>
          <Typography variant="body2" sx={{ color: '#8b949e', mt: 1 }}>
            The agent runs locally. It accesses your files and browser directly.
          </Typography>
        </Paper>

        <ArrowForward sx={arrowStyle} />

        {/* Step 2: Local Memory */}
        <Paper elevation={0} sx={stepPaperStyle}>
          <Storage sx={{ fontSize: 40, color: '#ffbd2e', mb: 2 }} />
          <Typography variant="h6" fontWeight={700}>Vector Store</Typography>
          <Typography variant="body2" sx={{ color: '#8b949e', mt: 1 }}>
            Context and history are stored in an encrypted local database.
          </Typography>
        </Paper>

        <ArrowForward sx={arrowStyle} />

        {/* Step 3: LLM Connection */}
        <Paper elevation={0} sx={stepPaperStyle}>
          <CloudQueue sx={{ fontSize: 40, color: '#ff5f56', mb: 2 }} />
          <Typography variant="h6" fontWeight={700}>LLM Layer</Typography>
          <Typography variant="body2" sx={{ color: '#8b949e', mt: 1 }}>
            Connects to Anthropic or local Llama 3 models via secure API.
          </Typography>
        </Paper>
      </Stack>

      {/* Hover Info Box */}
      <Box sx={{ 
        mt: 8, p: 3, borderRadius: 4, 
        border: '1px dashed rgba(255,255,255,0.1)', 
        bgcolor: 'rgba(255,255,255,0.02)',
        textAlign: 'center'
      }}>
        <Typography variant="subtitle2" sx={{ color: '#00f2ff', letterSpacing: 1.5 }}>
          SECURITY PROTOCOL: ZERO-KNOWLEDGE LOGGING ACTIVE
        </Typography>
      </Box>
    </Container>
  );
};

// Styles to keep the design consistent with your images
const stepPaperStyle = {
  p: 4, 
  flex: 1,
  minHeight: 200,
  bgcolor: '#0d1117', 
  borderRadius: 4, 
  border: '1px solid #1c2128',
  textAlign: 'center',
  transition: '0.3s',
  '&:hover': {
    borderColor: '#00f2ff',
    transform: 'translateY(-5px)',
    boxShadow: '0 10px 30px -10px rgba(0, 242, 255, 0.2)'
  }
};

const arrowStyle = { 
  color: 'rgba(255,255,255,0.1)', 
  display: { xs: 'none', md: 'block' },
  fontSize: 30 
};

export default Architecture;