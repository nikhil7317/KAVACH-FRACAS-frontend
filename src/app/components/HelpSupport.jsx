import React, { useState } from 'react';
import { Paper, Typography, IconButton, Collapse, Tooltip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Phone, Email, Close, HeadsetMic } from '@mui/icons-material';

const FloatingButton = styled(IconButton)(({ theme }) => ({
  position: 'fixed',
  bottom: '20px',
  right: '20px',
  backgroundColor: '#1976d2',
  color: 'white',
  width: '56px',
  height: '56px',
  boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
  zIndex: 1000,
  '&:hover': {
    backgroundColor: '#1565c0',
    transform: 'scale(1.1) rotate(15deg)',
    boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
  },
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: 'pulse 2s infinite',
  '@keyframes pulse': {
    '0%': {
      transform: 'scale(1)',
      boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
    },
    '50%': {
      transform: 'scale(1.05)',
      boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
    },
    '100%': {
      transform: 'scale(1)',
      boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
    },
  },
}));

const HelpSupportCard = styled(Paper)(({ theme }) => ({
  position: 'fixed',
  bottom: '85px',
  right: '20px',
  padding: '15px',
  borderRadius: '10px',
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  zIndex: 1000,
  width: '280px',
}));

const ContactItem = styled('div')(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '8px',
  '& .MuiTypography-root': {
    color: '#000000',
  }
}));

const HeaderContainer = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
}));

const HelpSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  const toggleCard = () => {
    setIsOpen(!isOpen);
    setShowTooltip(!showTooltip);
  };

  return (
    <>
      <Collapse in={isOpen}>
        <HelpSupportCard elevation={3}>
          <HeaderContainer>
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#1976d2', 
                fontWeight: 'bold',
              }}
            >
              Help & Support
            </Typography>
            <IconButton 
              size="small" 
              onClick={toggleCard}
              sx={{ padding: '4px' }}
            >
              <Close fontSize="small" />
            </IconButton>
          </HeaderContainer>
          
          <ContactItem>
            <Email sx={{ color: '#1976d2' }} />
            <Typography 
              variant="body2" 
              sx={{ color: '#000000' }}
            >
              <strong>Email:</strong> rohit.kumar@railbit.in
            </Typography>
          </ContactItem>

          <ContactItem>
            <Phone sx={{ color: '#1976d2' }} />
            <Typography 
              variant="body2"
              sx={{ color: '#000000' }}
            >
              <strong>Mobile:</strong> +91 8789170642
            </Typography>
          </ContactItem>
        </HelpSupportCard>
      </Collapse>

      <Tooltip 
        title={isOpen ? "" : "Help & Support"} 
        placement="left"
        open={showTooltip}
        onClose={() => setShowTooltip(true)}
      >
        <FloatingButton 
          onClick={toggleCard}
          aria-label="help and support"
        >
          <HeadsetMic sx={{ fontSize: 28 }} />
        </FloatingButton>
      </Tooltip>
    </>
  );
};

export default HelpSupport; 