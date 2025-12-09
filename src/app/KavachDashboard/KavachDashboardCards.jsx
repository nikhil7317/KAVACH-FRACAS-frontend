import {
  Button, Card, Fab, Grid, Icon, lighten, styled, useTheme, Dialog, Box, DialogContent
} from '@mui/material';
import axios from 'axios.js';
import { useEffect, useState } from 'react';


const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center'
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

const Span = styled('span')(({ textcolor }) => ({
  fontSize: '13px',
  color: textcolor,
  marginLeft: '4px'
}));

const CardWrapper = styled(Card)(({ color }) => ({
  background: color,
  position: 'relative',
  color: '#fff',
  padding: '16px',
  '&:hover img': {
    opacity: 1,
    transform: 'scale(1.4)',
  },
}));

const SubTitle = styled('span')(({ theme }) => ({
  fontSize: '0.875rem',
  color: theme.palette.text.secondary
}));

const DashboardCards = () => {

  const getFormattedDateTime = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0'); // Ensure two digits
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0'); // Ensure two digits
    const minutes = String(now.getMinutes()).padStart(2, '0'); // Ensure two digits
    const seconds = String(now.getSeconds()).padStart(2, '0'); // Ensure two digits

    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
  };

  const { palette } = useTheme();
  const textError = palette.error.main;
  const bgError = lighten(palette.error.main, 0.85);
  const [data, setData] = useState([]);
  const [currentDateTime, setCurrentDateTime] = useState(getFormattedDateTime());

  const formatTime = (timeString) => {
    if (timeString) {
      const timeParts = timeString.split(':'); // Split by colon
      const hours = timeParts[0]; // Extract hours
      const minutes = timeParts[1]; // Extract minutes
      return `${hours}:${minutes}`; // Return formatted time
    }
    return '00:00'; // Default if no time is provided
  };

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getCardCount();
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const getCardCount = async () => {
    try {
      const response = await axios.get('/kavachDashboard/getAll', {
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json'
        }
      });
      // console.log("Kavach Dashboard Data", response.data.data);
      setData(response?.data?.data[0]);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDateTime(getFormattedDateTime());
      getCardCount();
    }, 300000); // 300000 ms = 5 min

    // Cleanup the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <Box>

        <Grid item container lg={12} md={12} sm={12} xs={12} justifyContent="space-between" alignItems="center">
          <Grid item>
            <SubTitle>Last fetched at: <Span sx={{color: "black"}}>{currentDateTime}</Span></SubTitle>
          </Grid>
        </Grid>

        <Grid container spacing={1} sx={{ mb: 3 }}>

          <Grid item xs={12} md={3} sm={6}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: 'cornflowerblue' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Total Kavach Loco</H3>
                <img src="/assets/images/kavach_dashboard/loco.png" alt="" width="60px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>{data?.kavach_loco}</H1>
                {/* <H3></H3> */}
              </ContentBox>
            </CardWrapper>
          </Grid>

          <Grid item xs={12} md={3} sm={6}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: 'darkorchid' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Total Kavach Station</H3>
                <img src="/assets/images/kavach_dashboard/railway-station.png" alt="" width="50px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>{data?.kavach_station}</H1>
              </ContentBox>
            </CardWrapper>
          </Grid>

          {/* <Grid item xs={12} md={3}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: 'darkslateblue' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Total Route KMs</H3>
                <img src="/assets/images/kavach_dashboard/route.png" alt="" width="50px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>{data?.total_route} <span style={{fontSize: "15px", color: "white"}}>km</span></H1>
              </ContentBox>
            </CardWrapper>
          </Grid> */}

          <Grid item xs={12} md={3} sm={6}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: 'darkturquoise' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Total KMs Run</H3>
                <img src="/assets/images/kavach_dashboard/km.png" alt="" width="60px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>{data?.total_km} <span style={{fontSize: "15px", color: "white"}}>kms</span></H1>
              </ContentBox>
            </CardWrapper>
          </Grid>

          <Grid item xs={12} md={3} sm={6}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: 'dodgerblue' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Total Running Hours</H3>
                <img src="/assets/images/kavach_dashboard/digital-clock.png" alt="" width="60px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>{formatTime(data?.total_hours)} <span style={{fontSize: "15px", color: "white"}}>hours</span></H1>
              </ContentBox>
            </CardWrapper>
          </Grid>

          {/* <Grid item xs={12} md={3}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: 'deepskyblue' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Total Trips</H3>
                <img src="/assets/images/kavach_dashboard/counter.png" alt="" width="60px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>184</H1>
              </ContentBox>
            </CardWrapper>
          </Grid>

          <Grid item xs={12} md={3}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: palette.success.light }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Trips without Issues</H3>
                <img src="/assets/images/kavach_dashboard/counter.png" alt="" width="60px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>142</H1>
              </ContentBox>
            </CardWrapper>
          </Grid>

          <Grid item xs={12} md={3}>
            <CardWrapper  elevation={3} sx={{ backgroundColor: palette.secondary.main }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H3 sx={{ marginLeft: 0, color: "white" }}>Trips with Issues</H3>
                <img src="/assets/images/kavach_dashboard/counter.png" alt="" width="60px" height="30px" />
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{paddingTop: 0}}>
                <H1 style={{ color: 'white' }}>42</H1>
              </ContentBox>
            </CardWrapper>
          </Grid> */}

        </Grid>
        
      </Box>

    </>
  );
};

export default DashboardCards;
