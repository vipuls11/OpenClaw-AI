import React, { useState } from 'react';
import { 
  Box, Typography, Tabs, Tab, IconButton, Paper, Container, Stack, 
  Chip
} from '@mui/material';
import { ContentCopy } from '@mui/icons-material';

const QuickStart = () => {
  const [methodTab, setMethodTab] = useState(0);
  const [platformTab, setPlatformTab] = useState(0); // 0: Mac/Linux, 1: Windows

  // This function generates the command based on BOTH the method and the platform
  const getCommand = (index) => {
    const isWin = platformTab === 1;
    
    const data = [
      {
        label: "One-liner",
        comment: "# Living on the edge. Bugs are features you found first. 🦞",
        code: isWin 
          ? 'powershell -Command "iwr https://openclaw.ai/install.ps1 | iex"' 
          : 'curl -fsSL https://openclaw.ai/install.sh | bash -s -- --beta',
        footer: "Works on macOS, Windows & Linux. The one-liner installs Node.js for you."
      },
      {
        label: "npm",
        comment: "# Install the core package via Node Package Manager",
        code: isWin
          ? 'npm install -g @openclaw/core --platform=win'
          : 'npm install -g @openclaw/core',
        footer: "Requires Node.js 18+ to be installed on your machine."
      },
      {
        label: "Hackable",
        comment: "# Clone the repository to start building custom modules",
        code: 'git clone https://github.com/openclaw/openclaw.git',
        footer: "Perfect for developers who want to contribute to the engine."
      }
    ];
    return data[index];
  };

  const current = getCommand(methodTab);

  return (
    <Container maxWidth="md" >
      <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'white', mb: 3 }}>
        <Box component="span" sx={{ color: '#ff5f56', mr: 1 }}>❯</Box> Quick Start
      </Typography>

      <Paper 
        elevation={0}
        sx={{ 
          bgcolor: '#0d1117', 
          borderRadius: 3, 
          border: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden'
        }}
      >
        {/* Terminal Header */}
        <Box sx={{ 
          px: 2, 
          display: 'flex', 
          alignItems: 'center', 
          bgcolor: 'rgba(255,255,255,0.03)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          height: 48
        }}>
          {/* Traffic Lights */}
          <Stack direction="row" spacing={1} sx={{ mr: 3 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ff5f56' }} />
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ffbd2e' }} />
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#27c93f' }} />
          </Stack>

          {/* Method Selection (Left) */}
          <Tabs 
            value={methodTab} 
            onChange={(e, v) => setMethodTab(v)}
            sx={{
              minHeight: 48,
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-root': {
                textTransform: 'none',
                color: 'rgba(255,255,255,0.4)',
                minWidth: 'auto',
                px: 2,
                fontSize: '0.85rem',
                '&.Mui-selected': {
                  color: '#00f2ff', // Cyan
                  bgcolor: 'rgba(0, 242, 255, 0.1)',
                  borderRadius: 1,
                  height: 32,
                  mt: 1
                }
              }
            }}
          >
            <Tab label="One-liner" />
            <Tab label="npm" />
            <Tab label="Hackable" />
          </Tabs>

          <Box sx={{ flexGrow: 1 }} />

          {/* Platform Selection (Right) */}
          <Tabs 
            value={platformTab} 
            onChange={(e, v) => setPlatformTab(v)}
            sx={{
              minHeight: 48,
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-root': {
                textTransform: 'none',
                color: 'rgba(255,255,255,0.4)',
                minWidth: 'auto',
                fontSize: '0.75rem',
                fontWeight: 600,
                '&.Mui-selected': {
                  color: '#ff5f56', // Becomes Red when active
                }
              }
            }}
          >
            <Tab label="macOS/Linux" />
            <Tab label="Windows" />
          </Tabs>
           <Chip label="β BETA" sx={{ height: 24, borderRadius: 1, bgcolor: 'transparent', border: '1px solid #00f2ff', color: '#00f2ff', fontWeight: 900, fontSize: '0.65rem' }} />
        </Box>

        {/* Terminal Body */}
        <Box sx={{ p: 4 }}>
          <Typography sx={{ color: '#8b949e', fontStyle: 'italic', mb: 2, fontFamily: 'monospace' }}>
            {current.comment}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography sx={{ color: '#ff7b72', fontFamily: 'monospace' }}>$</Typography>
            <Typography sx={{ color: 'white', fontFamily: 'monospace', flexGrow: 1 }}>
              {current.code}
            </Typography>
            <IconButton 
              size="small" 
              sx={{ color: 'rgba(255,255,255,0.3)' }}
              onClick={() => navigator.clipboard.writeText(current.code)}
            >
              <ContentCopy fontSize="inherit" />
            </IconButton>
          </Box>
        </Box>
      </Paper>

      <Typography variant="body2" sx={{ mt: 3, textAlign: 'center', color: 'rgba(255,255,255,0.4)' }}>
        {current.footer}
      </Typography>
    </Container>
  );
};

export default QuickStart;