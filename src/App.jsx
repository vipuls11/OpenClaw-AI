import React from 'react';
import { 
  AppBar, Toolbar, Typography, Button, Container, Box, 
  Grid, Card, CardContent, Stack, IconButton, CssBaseline, ThemeProvider, createTheme 
} from '@mui/material';
import { 
  GitHub, Download, Security, Memory, AutoFixHigh, Terminal 
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import TestimonialCard from './component/TestimonialCard';
import TestimonialsSection from './component/TestimonialsSection';
import QuickStart from './component/QuickStart';
import Integrations from './component/Integrations';
import Architecture from './component/Architecture';

// OpenClaw "Cyber-Dark" Theme
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#f5b041' }, // OpenClaw Gold
    background: { default: '#0a192f', paper: '#112240' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h2: { fontWeight: 800 },
  },
});

const Feature = ({ icon, title, text }) => (
  <Grid size={{ xs: 12, md: 4 }} >
    <Card variant="outlined" sx={{ height: '100%', borderColor: 'rgba(255,255,255,0.1)' }}>
      <CardContent>
        <Box sx={{ color: 'primary.main', mb: 2 }}>{icon}</Box>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{text}</Typography>
      </CardContent>
    </Card>
  </Grid>
);

export default function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      
      {/* Navbar */}
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(10px)' }}>
        <Container>
          <Toolbar disableGutters>
            <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: -1,textTransform: 'uppercase'}}>
              OPEN<span style={{ color: '#f5b041' }}>CLAW</span> AI
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button color="inherit">Docs</Button>
              <Button color="inherit" startIcon={<GitHub />}>GitHub</Button>
              <Button variant="contained" color="primary" sx={{ borderRadius: 5 }}>Get Started</Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ py: 3, textAlign: 'center' }}>
        <Container maxWidth="md">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Typography variant="h2" gutterBottom>
              The AI Agent That <span style={{ color: '#f5b041' }}>Actually Does Things.</span>
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
              Open-source, local-first automation. Control your computer, manage your life, and build skills via natural language.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="contained" size="large" startIcon={<Download />}>Download v2.4</Button>
              <Button variant="outlined" size="large" startIcon={<Terminal />}>Try CLI</Button>
            </Stack>
          </motion.div>
        </Container>
      </Box>
    <Container sx={{ py: 2 }}>
      <TestimonialsSection />
    </Container>
    <Container sx={{ py: 2 }}>
      <QuickStart />
    </Container>
    <Container sx={{ py: 2 }}>
      <Integrations />
    </Container>
    <Container sx={{ py: 2 }}>
      <Architecture />
    </Container>
      {/* Feature Section */}
      <Container sx={{ py: 5 }}>
        <Grid container spacing={4}>
          <Feature 
            icon={<Security fontSize="large" />} 
            title="Local & Private" 
            text="Your data never leaves your machine. OpenClaw runs on your hardware with your rules." 
          />
          <Feature 
            icon={<Memory fontSize="large" />} 
            title="Persistent Memory" 
            text="An agent that remembers. Context stays alive across sessions, platforms, and years." 
          />
          <Feature 
            icon={<AutoFixHigh fontSize="large" />} 
            title="Self-Improving" 
            text="Need a new feature? Just ask. OpenClaw can write its own code to expand its skills." 
          />
        </Grid>
      </Container>

      {/* Integration Bar */}
      <Box sx={{ py: 5, bgcolor: 'background.paper', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Container>
          <Typography variant="overline" align="center" display="block" color="text.secondary" sx={{ mb: 2 }}>
            Integrates with 10+ Platforms
          </Typography>
          <Stack direction="row" justifyContent="center" spacing={4} sx={{ opacity: 0.6 }}>
            <Typography variant="h6">WhatsApp</Typography>
            <Typography variant="h6">Telegram</Typography>
            <Typography variant="h6">Discord</Typography>
            <Typography variant="h6">Slack</Typography>
            <Typography variant="h6">iMessage</Typography>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 3, borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          © 2026 OpenClaw Project • MIT License • Built with MUI
        </Typography>
      </Box>
    </ThemeProvider>
  );
}