import { memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Hidden,
  Icon,
  IconButton,
  MenuItem,
  useMediaQuery,
  Box,
  styled,
  useTheme,
  SvgIcon
} from '@mui/material';
import { Modal, Typography, Button } from "@mui/material";
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import { MatxMenu, MatxSearchBox } from 'app/components';
import { themeShadows } from 'app/components/MatxTheme/themeColors';
import { NotificationProvider } from 'app/contexts/NotificationContext';
import useAuth from 'app/hooks/useAuth';
import AlbumIcon from '@mui/icons-material/Album';
import useSettings from 'app/hooks/useSettings';
import { topBarHeight } from 'app/utils/constant';
import CloseIcon from '@mui/icons-material/Close';
import { Span } from '../../Typography';
import NotificationBar from '../../NotificationBar/NotificationBar';
import ShoppingCart from '../../ShoppingCart';
import UserProfile from 'app/profile/UserProfile';
import { useState } from 'react';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.primary
}));

const TopbarRoot = styled('div')({
  top: 0,
  zIndex: 96,
  height: topBarHeight,
  boxShadow: themeShadows[8],
  transition: 'all 0.3s ease'
});

const TopbarContainer = styled(Box)(({ theme }) => ({
  padding: '8px',
  paddingLeft: 18,
  paddingRight: 20,
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: theme.palette.primary.main,
  [theme.breakpoints.down('sm')]: {
    paddingLeft: 16,
    paddingRight: 16
  },
  [theme.breakpoints.down('xs')]: {
    paddingLeft: 14,
    paddingRight: 16
  }
}));

const UserMenu = styled(Box)({
  padding: 4,
  display: 'flex',
  borderRadius: 24,
  cursor: 'pointer',
  alignItems: 'center',
  '& span': { margin: '0 8px' }
});

const StyledItem = styled(MenuItem)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  minWidth: 185,
  '& a': {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none'
  },
  '& span': { marginRight: '10px', color: theme.palette.text.primary }
}));

const IconBox = styled('div')(({ theme }) => ({
  display: 'inherit',
  [theme.breakpoints.down('md')]: { display: 'none !important' }
}));

const sessionData = localStorage.getItem('sessionData');


const Layout1Topbar = () => {
  const theme = useTheme();
  const { settings, updateSettings } = useSettings();
  const { logout, user } = useAuth();
  const isMdScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [buttonState, setButtonState] = useState(false);
  const [showSections, setShowSections] = useState(false);

  const navigate = useNavigate();

  const handleButtonClick = () => {
    // Change the URL
    navigate('/UserProfile');

    // Reload the page
    // window.location.reload();
  };

  // const handleButtonClick = () => setButtonState(true);

  const updateSidebarMode = (sidebarSettings) => {
    updateSettings({ layout1Settings: { leftSidebar: { ...sidebarSettings } } });
  };

  const handleSidebarToggle = () => {
    let { layout1Settings } = settings;
    let mode;
    if (isMdScreen) {
      mode = layout1Settings.leftSidebar.mode === 'close' ? 'mobile' : 'close';
    } else {
      mode = layout1Settings.leftSidebar.mode === 'full' ? 'close' : 'full';
    }
    updateSidebarMode({ mode });
  };

  const pull_data = (data) => {
    setButtonState(data.state);
  };

  const dataRoles = JSON.parse(localStorage.getItem("sessionData"));;
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleToggleClick = () => {
    setShowSections(!showSections);
  };

  return (
    <>
      <TopbarRoot>
        <TopbarContainer>
          <Box display="flex">
            <StyledIconButton onClick={handleSidebarToggle}>
              {/* <Icon>menu</Icon> */}
              <SvgIcon>
                <path
                  opacity="0.32"
                  d="M15.7798 4.5H5.2202C4.27169 4.5 3.5 5.06057 3.5 5.75042C3.5 6.43943 4.27169 7 5.2202 7H15.7798C16.7283 7 17.5 6.43943 17.5 5.75042C17.5 5.06054 16.7283 4.5 15.7798 4.5Z"
                  fill="currentColor"
                />
                <path
                  d="M18.7798 10.75H8.2202C7.27169 10.75 6.5 11.3106 6.5 12.0004C6.5 12.6894 7.27169 13.25 8.2202 13.25H18.7798C19.7283 13.25 20.5 12.6894 20.5 12.0004C20.5 11.3105 19.7283 10.75 18.7798 10.75Z"
                  fill="currentColor"
                />
                <path
                  d="M15.7798 17H5.2202C4.27169 17 3.5 17.5606 3.5 18.2504C3.5 18.9394 4.27169 19.5 5.2202 19.5H15.7798C16.7283 19.5 17.5 18.9394 17.5 18.2504C17.5 17.5606 16.7283 17 15.7798 17Z"
                  fill="currentColor"
                />
              </SvgIcon>
            </StyledIconButton>

            {/* <IconBox>
            <StyledIconButton>
              <Icon>mail_outline</Icon>
            </StyledIconButton>

            <StyledIconButton>
              <Icon>web_asset</Icon>
            </StyledIconButton>

            <StyledIconButton>
              <Icon>star_outline</Icon>
            </StyledIconButton>
          </IconBox> */}
          </Box>

          <Box display="flex" alignItems="center">
            {/* <MatxSearchBox /> */}

            {/* <NotificationProvider>
            <NotificationBar />
          </NotificationProvider> */}

            {/* <ShoppingCart /> */}

            <MatxMenu
              menuButton={
                <UserMenu>
                  <Hidden xsDown>
                    <Span>
                      Hi <strong>{user?.name}</strong>
                    </Span>
                  </Hidden>
                  <Avatar src={user?.avatar} sx={{ cursor: 'pointer' }} />
                </UserMenu>
              }
            >
              {/* <StyledItem>
              <Link to="/">
                <Icon> home </Icon>
                <Span> Home </Span>
              </Link>
            </StyledItem> */}

              <StyledItem onClick={handleButtonClick}>
                <Icon> person </Icon>
                <Span> Profile </Span>
              </StyledItem>
              {/* <StyledItem>
                <Icon></Icon>
                <Span> License </Span>
              </StyledItem> */}
              <div>
                {dataRoles?.role?.name === "ROLE_SUPER_ADMIN" && (
                  <StyledItem onClick={handleOpen}>
                    {/* <Icon></Icon> */}
                    <AlbumIcon />&nbsp;&nbsp;&nbsp;
                    <Span>License</Span>
                  </StyledItem>
                )}


              </div>


              {/* <StyledItem>
              <Icon> settings </Icon>
              <Span> Settings </Span>
            </StyledItem> */}

              <StyledItem onClick={logout}>
                <Icon> power_settings_new </Icon>
                <Span> Logout </Span>
              </StyledItem>
            </MatxMenu>
          </Box>
        </TopbarContainer>
      </TopbarRoot>

      {/* <UserProfile state={buttonState} func={pull_data} /> */}
      <Modal open={open} onClose={handleClose}>
  <Box
    sx={{
      position: "absolute",
      top: 16, // 16px from the top
      right: 16, // 16px from the right
      width: 450,
      bgcolor: "background.paper",
      boxShadow: 24,
      p: 4,
      borderRadius: 2,
    }}
  >
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 3,
      }}
    >
      <Typography variant="h6" component="h2">
        License Information
      </Typography>
      <IconButton onClick={handleClose} size="small">
        <CloseIcon />
      </IconButton>
    </Box>

    <Box
      sx={{
        display: "grid",
        gap: 2,
        "& .license-row": {
          display: "flex",
          borderBottom: "1px solid #eee",
          py: 1,
        },
        "& .license-label": {
          fontWeight: "bold",
          width: "180px",
        },
        "& .license-value": {
          flex: 1,
        },
      }}
    >
      <Box className="license-row">
        <Typography className="license-label">License Key:</Typography>
        <Typography
          className="license-value"
          sx={{ fontFamily: "monospace" }}
        >
          9f86d081884c7d65
        </Typography>
      </Box>

      <Box className="license-row">
        <Typography className="license-label">License Activation:</Typography>
        <Typography className="license-value">
          6 Sections
        </Typography>
        <IconButton onClick={handleToggleClick} size="small">
          {showSections ? <VisibilityOffIcon /> : <VisibilityIcon />}
        </IconButton>
      </Box>

      {showSections && (
        <Box
          sx={{
            mt: 2,
            p: 2,
            border: "1px solid #eee",
            borderRadius: 2,
            backgroundColor: "#e0f7fa",
            transition: "max-height 0.3s ease",
            overflow: "hidden",
            maxHeight: showSections ? "200px" : "0",
          }}
        >
          <ul>
            <li style={{ color: "#00796b" }}>MANMAND - MUDKHED</li>
            <li style={{ color: "#00796b" }}>MUDKHED- SECUNDERABAD DHONE</li>  
            <li style={{ color: "#00796b" }}>BIDAR-PARLI-VAJNATH-PARBHANI</li>
            <li style={{ color: "#00796b" }}>VIKARABAD-WADI</li>
            <li style={{ color: "#00796b" }}>VIKARABAD-SADASHIVPETROAD</li>
            <li style={{ color: "#00796b" }}>MARPARLI-BIDAR</li>
          </ul>
        </Box>
      )}

      <Box className="license-row">
        <Typography className="license-label">License Status:</Typography>
        <Typography
          className="license-value"
          sx={{ display: "flex", alignItems: "center", color: "success.main" }}
        >
          <CheckBoxIcon sx={{ mr: 1 }} /> Active
        </Typography>
      </Box>

      <Box className="license-row">
        <Typography className="license-label">License Issued To:</Typography>
        <Typography className="license-value">
          South Central Railway (SCR)
        </Typography>
      </Box>

      <Box className="license-row">
        <Typography className="license-label">License Type:</Typography>
        <Typography className="license-value">Perpetual</Typography>
      </Box>

      <Box className="license-row">
        <Typography className="license-label">Activation Date:</Typography>
        <Typography className="license-value">01-01-2025</Typography>
      </Box>
    </Box>
  </Box>
</Modal>

    
    </>
  );
};

export default memo(Layout1Topbar);
