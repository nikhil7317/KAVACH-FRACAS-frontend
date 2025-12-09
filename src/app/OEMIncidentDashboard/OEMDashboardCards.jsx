import {
  Button, Card, Fab, Grid, Icon, lighten, styled, useTheme, Dialog, Box, DialogContent, DialogContentText, DialogTitle, DialogActions,
} from '@mui/material';
import axios from 'axios.js';
import { useEffect, useState } from 'react';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import { NoCrash } from '@mui/icons-material';
import * as React from 'react';
import { NavLink, useNavigate } from "react-router-dom";

const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center'
}));

const CardWrapper = styled(Card)(({ color }) => ({
  background: color,
  position: 'relative',
  color: '#fff',
  paddingTop: '7px',
  paddingBottom: '7px',
  paddingLeft: '10px',
  '&:hover img': {
    opacity: 1,
    transform: 'scale(1.4)',
  },
}));

const FabIcon = styled(Fab)(() => ({
  width: '44px !important',
  height: '44px !important',
  boxShadow: 'none !important'
}));

const H3 = styled('h7')(({ textcolor }) => ({
  margin: 0,
  color: textcolor,
  fontWeight: '500',
  marginLeft: '12px'
}));

const H1 = styled('h3')(({ theme }) => ({
  margin: 0,
  flexGrow: 1,
  color: theme.palette.text.secondary
}));

const DashboardCards = ({ dashBoardCountData, fromDate, toDate }) => {

  const navigate = useNavigate();

  const [openConfirm, setOpenConfirm] = useState(false);
  const [openTickets, setOpenTickets] = useState(null);

  const getIconByName = (name) => {
    switch (name) {
      case 'Total Tickets':
        return <WarningAmberIcon style={{ color: 'grey' }} />;
      case 'Without Ticket':
        return <WarningAmberIcon style={{ color: 'grey' }} />;
      case 'Open Unique Tickets':
        return <LockOpenIcon sx={{ color: 'rgb(255,0,0)' }} />;
      case 'With Open Unique Tickets':
        return <LockOpenIcon sx={{ color: 'rgb(255,0,0)' }} />;
      case 'Closed Tickets':
        return <LockIcon sx={{ color: 'rgb(145,204,117)' }} />;
      case 'With Closed Tickets':
        return <LockIcon sx={{ color: 'rgb(145,204,117)' }} />;
      case 'Trip Without Issues':
        return <NoCrash sx={{ color: 'rgb(231,115,33)' }} />;
      case 'Total Users':
        return <PersonIcon sx={{ color: 'rgb(231,115,33)' }} />;
      default:
        return <WarningAmberIcon sx={{ color: '#08ad6c' }} />; // Default icon
    }
  };

  const getColorByName = (name) => {
    switch (name) {
      case 'Total Incidents':
        return 'cornflowerblue';
      case 'Incidents Without Attached Ticket':
        return 'darkorchid';
      case 'Incidents With Attached Ticket':
        return 'darkslateblue';
      case 'Total Unique Tickets Generated':
        return 'darkturquoise';
      case 'Open Unique Tickets':
        return 'dodgerblue';
      case 'Closed Unique Tickets':
        return 'deepskyblue';
        case 'Total Trips':
          return '#3498db';
          case 'Trip With Issues':
            return '#1abc9c';
            case 'Trip Without Issues':
              return '#a29bfe';
      default:
        return 'goldenrod'; // Default color
    }
  };

  const handleConfirmClose = (reason) => {
    if (reason !== 'closeButtonClick') {
      return; // Prevent dialog from closing
    }
    setOpenConfirm(false);
  };

  useEffect(() => {
    if (dashBoardCountData && Array.isArray(dashBoardCountData)) {
      const openTicketsData = dashBoardCountData.find(item => item.name === "Open Unique Tickets");
      if (openTicketsData && openTicketsData.count != null && openTicketsData.count > 0) {
        setOpenTickets(openTicketsData.count);
        setOpenConfirm(true); // Open Snackbar when data is available
      }
    }
  }, [dashBoardCountData]);

  const handleRedirect = () => {
    setOpenConfirm(false);
    window.open(`/incident?cardName=open&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`, '_blank');
  };

  return (
    <>

      <Box>
        <Grid container spacing={0.5} sx={{ mb: 1 }}>
          {dashBoardCountData?.map((item, index) => (
            <>
              <Grid item xs={12} md={4}>
                <CardWrapper
                  elevation={3}
                  sx={{
                    backgroundColor: getColorByName(item?.name),
                  }}
                >
                  <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <H3 sx={{ marginLeft: 0, color: "white" }}>{item?.name}</H3>
                    {/* <img
                             src={getIconByName(item?.name)}
                             alt={item?.name || "Default Icon"}
                             style={{
                               position: 'absolute', // Position the image absolutely within the card
                               bottom: '5%',           // Center vertically
                               right: '5%',          // Center horizontally
                               // transform: 'translate(-50%, -50%)', // Align to center
                               opacity: 0.8,         // Make the image semi-transparent
                               width: '20%',        // Full width of the card
                               height: '80%',       // Maintain aspect ratio
                               zIndex: 1,           // Ensure it is behind the text
                             }}
                           /> */}
                  </ContentBox>
                  <ContentBox sx={{ pt: 2 }} style={{ paddingTop: 0 }}>
                    <H1
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        margin: 0,
                        cursor: "pointer", // Indicate interactivity
                        transition: "all 0.3s ease",
                        transformOrigin: "left", // Transform starts from the left edge
                        fontSize: "1.8rem"
                      }}

                      onMouseOver={(e) => (e.target.style.transform = "scale(1.3)")} // Enlarge on hover
                      onMouseOut={(e) => (e.target.style.transform = "scale(1)")} // Reset on mouse out
                    >
                      {item?.count}
                    </H1>

                  </ContentBox>
                </CardWrapper>
              </Grid>
            </>
          ))}
        </Grid>
      </Box>

      {/* <Dialog
        open={openConfirm}
        onClose={(reason) => {
          if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
            return; // Prevent closing on backdrop click or escape key
          }
          handleConfirmClose(reason);
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      // onClick={handleRedirect}
      >
        <DialogTitle id="alert-dialog-title">
          Total no. of Open Tickets - {openTickets}
        </DialogTitle>
        <DialogActions>
          <Button onClick={() => handleConfirmClose('closeButtonClick')} color="primary" variant="contained">
            Close
          </Button>
          <Button onClick={handleRedirect} color="success" variant="contained">
            View
          </Button>
        </DialogActions>
      </Dialog> */}

    </>
  );
};

export default DashboardCards;
