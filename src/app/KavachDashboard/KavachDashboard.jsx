import { useState, useEffect } from 'react';
import { Box, styled, Typography, CardContent, Snackbar, Alert, Stack, Grid } from '@mui/material';
import KavachDashboardCards from './KavachDashboardCards';
import KavachWeeklyTimeChart from './KavachWeeklyTimeChart';
import KavachWeeklyKMChart from './KavachWeeklyKMChart';


const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const DashboardAnalytics = () => {
  const [loading, setLoading] = useState(false);

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');


  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <Container>
      
      {loading ? (
        <Typography variant="h6">Loading...</Typography>
      ) : (
        <>
          <KavachDashboardCards />

          <Grid container spacing={1}>
            <Grid item xs={12} md={6} sm={6} lg={6}>
              <KavachWeeklyTimeChart />
            </Grid>
            <Grid item xs={12} md={6} sm={6} lg={6}>
              <KavachWeeklyKMChart />
            </Grid>
          </Grid>
            
        </>
      )}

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
    </Container>
  );
};

export default DashboardAnalytics;
