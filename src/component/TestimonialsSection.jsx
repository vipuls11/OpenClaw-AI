import React from 'react';
import { Box, Typography } from '@mui/material';
import TestimonialCard from './TestimonialCard';
//import { scrollStyles } from './scrollStyles';
const scrollStyles = {
  '@keyframes scrollLeft': {
    '0%': { transform: 'translateX(0)' },
    '100%': { transform: 'translateX(-50%)' }
  },
  '@keyframes scrollRight': {
    '0%': { transform: 'translateX(-50%)' },
    '100%': { transform: 'translateX(0)' }
  },
  display: 'flex',
  width: 'max-content',
};

const testimonialsRow1 = [
  { name: "Alex Rivera", role: "Software Architect", text: "OpenClaw is the first local agent that doesn't feel like a toy.", avatar: "A" },
  { name: "Sarah Chen", role: "DevOps Lead", text: "The privacy aspect is a game changer for enterprise use.", avatar: "S" },
  { name: "Marcus Thorne", role: "Independent Dev", text: "I taught it to manage my entire Jira backlog in 10 minutes.", avatar: "M" },
  { name: "Elena Rossi", role: "Data Scientist", text: "Finally, an AI that actually respects my local environment.", avatar: "E" },
];

const testimonialsRow2 = [
  { name: "Jordan Smith", role: "UI Designer", text: "Building skills for OpenClaw is easier than writing a README.", avatar: "J" },
  { name: "Liam Wu", role: "Student", text: "OpenClaw helped me automate my entire research workflow locally.", avatar: "L" },
  { name: "Dr. Aris", role: "Researcher", text: "The persistent memory feature is light years ahead of others.", avatar: "D" },
  { name: "Tasha K.", role: "Founder", text: "It's like having a junior dev living in my terminal.", avatar: "T" },
];



const TestimonialsSection = () => {
  return (
    <Box sx={{ py: 10, overflow: 'hidden', bgcolor: 'rgba(0,0,0,0.2)' }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 6 }}>
        What the <span style={{ color: '#f5b041' }}>Community</span> is Saying
      </Typography>

      <Box sx={{ mb: 4, display: 'flex' }}>
        <Box sx={{ ...scrollStyles, animation: 'scrollLeft 30s linear infinite' }}>
          {testimonialsRow1.concat(testimonialsRow1).map((item, index) => (
            <TestimonialCard key={`row1-${index}`} item={item} />
          ))}
        </Box>
      </Box>

      <Box sx={{ display: 'flex' }}>
        <Box sx={{ ...scrollStyles, animation: 'scrollRight 35s linear infinite' }}>
          {testimonialsRow2.concat(testimonialsRow2).map((item, index) => (
            <TestimonialCard key={`row2-${index}`} item={item} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default TestimonialsSection;