import { useEffect, useState } from 'react';
import { Box, styled, Typography, CardContent, Grid, Card, Snackbar, Alert, CircularProgress } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import AnalyticsCards from './AnalyticsCards';
import ModeChangeChart from './ModeChangeChart';
import axios from 'axios.js';
import Undesirablechart from './Undesirablechart';
import AnalysisStatuschart from './AnalysisStatuschart';
import Barchart from './Barchart';
import BarchartgroupByMedha from './BarchartgroupByMedha';
import BarchartgroupByKernex from './Barchartgroupbykernex';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const Title = styled('span')(() => ({
  fontSize: '1rem',
  fontWeight: '500',
  marginRight: '.5rem',
  textTransform: 'capitalize'
}));

const SubTitle = styled('span')(({ theme }) => ({
  fontSize: '0.875rem',
  color: theme.palette.text.secondary
}));

const Analytics = () => {
  const [modeChangeData, setModeChangeData] = useState([]);
  const [analysisStatus, setAnalysisStatus] = useState([]);
  const [undesirableBreakingData, setUndesirableBreakingData] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [groupByStatus, setGroupByStatus] = useState([]);
  const [groupByStatusKernex, setGroupByStatusKernex] = useState([]);
  const [groupByStatusMedha, setGroupByStatusMedha] = useState([]);
  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  useEffect(() => {
    const fetchModeChangeData = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/analysis/getCountsByModeChangeGroupByFirm', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("chart Data", response.data.data);
        setModeChangeData(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
        setSnackbarMessage('Error loading mode change data. Please refresh the page.');
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    };
    fetchModeChangeData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  useEffect(() => {
    const fetchAnalysisFirmStatusData = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/analysis/getCountsByFirmsAndStatus', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("chart Data", response.data.data);
        setAnalysisStatus(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
        setSnackbarMessage('Error loading Count data. Please refresh the page.');
        setOpenSnackbar(true);
      }
    };
    fetchAnalysisFirmStatusData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  useEffect(() => {
    const fetchUndesirableBreakingData = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/analysis/getCountsByUndesirableBreakingGroupByFirm', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("chart Data", response.data.data);
        setUndesirableBreakingData(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
        setSnackbarMessage('Error loading undesirable breaking data. Please refresh the page.');
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    };
    fetchUndesirableBreakingData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  useEffect(() => {
    const fetchGroupByData = async () => {
      try {
       
        const token = serviceToken;
        const currentDate = new Date();

        const currentYear = currentDate.getFullYear();
        const response = await axios.get(`/analysis/getMonthlyInspectionCountsForHBLGroupByStatus?year=${currentYear}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
      
        setGroupByStatus(response?.data?.data);
      } catch (error) {
        
        setSnackbarMessage('Error loading  data. Please refresh the page.');
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    };
    fetchGroupByData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  useEffect(() => {
    const fetchGroupByDataKernex = async () => {
      try {
       
        const token = serviceToken;
        const currentDate = new Date();

        const currentYear = currentDate.getFullYear();
        const response = await axios.get(`/analysis/getMonthlyInspectionCountsForKernexGroupByStatus?year=${currentYear}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("chart Data", response.data.data);
        setGroupByStatusKernex(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
        setSnackbarMessage('Error loading data. Please refresh the page.');
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    };
    fetchGroupByDataKernex();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  useEffect(() => {
    const fetchGroupByDataMedha = async () => {
      try {
       
        const token = serviceToken;
        const currentDate = new Date();

        const currentYear = currentDate.getFullYear();
        const response = await axios.get(`/analysis/getMonthlyInspectionCountsForMedhaGroupByStatus?year=${currentYear}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("chart Data", response.data.data);
        setGroupByStatusMedha(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
        setSnackbarMessage('Error loading data. Please refresh the page.');
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    };
    fetchGroupByDataMedha();
  }, []); // Empty dependency array means this useEffect runs once after initial render


  return (
    <>
      <Container>
        
        {loading ? (
          <Typography variant="h6">Loading...</Typography>
        ) : (
          <>

            <AnalyticsCards />

            <Grid container spacing={1} sx={{ mb: 3 }}>
              {analysisStatus.map((firmData, index) => (
                firmData?.firm !== "GGT" && (
                  <Grid item xs={12} md={4} key={index}>
                    <Card sx={{ px: 3, py: 2 }}>
                      <Typography variant="h6" gutterBottom>
                        Incident Data for {firmData?.firm}
                      </Typography>
                      <AnalysisStatuschart 
                        data={{ total: firmData.total, open: firmData.open, close: firmData.close }} 
                        height="300px" 
                        marginTop="50px" 
                      />
                    </Card>
                  </Grid>
                )
              ))}
            </Grid>

            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <Card sx={{ px: 3, py: 2 }}>
                  <ModeChangeChart data={modeChangeData} height="300px" />
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ px: 3, py: 2 }}>
                  <Undesirablechart data={undesirableBreakingData} height="300px" />
                </Card>
              </Grid>

            </Grid>

            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={12} >
                <Card sx={{  py: 3 }}>
                  <Title sx={{px:3}}>Monthly HBL Incident Data</Title>
                  <Barchart height="300px" data={groupByStatus}  />
                </Card>
              </Grid>
            </Grid>

            <Grid container spacing={3} sx={{ mb: 3 }}>
             
             <Grid item xs={12} md={12} >
               <Card sx={{  py: 3 }}>
                  <Title sx={{px:3}}>Monthly Kernex Incident Data</Title>
                  <BarchartgroupByKernex height="300px" data={groupByStatusKernex}  />
               </Card>
             </Grid>
          
            </Grid>

          <Grid container spacing={3} sx={{ mb: 3 }}>
              
              <Grid item xs={12} md={12} >
                <Card sx={{  py: 3 }}>
                <Title sx={{px:3}}>Monthly Medha Incident Data</Title>
                  <BarchartgroupByMedha height="300px" data={groupByStatusMedha}  />
                </Card>
              </Grid>
            
          </Grid>

          </>


        )}
      </Container>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Analytics;
