import { useState, useEffect } from 'react';
import { Box, styled, Typography, CardContent, Snackbar, Alert, Button, Dialog, DialogContent, Autocomplete, TextField, FormControl } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import DashboardCards from './DashboardCards';
import axios from 'axios.js';
import dayjs from 'dayjs';
import { Card, Grid, useTheme } from '@mui/material';
import PieChartMajorStation from './PieChartMajorStation';
import PieChartMajorLoco from './PieChartMajorLoco';
import PieChartMajorCause from './PieChartMajorCause';
import PieChartMajorDivision from './PieChartMajorDivision';
import DailyChart from './DailyChart';
import WeeklyChart from './WeeklyChart';
import FilterListIcon from '@mui/icons-material/FilterList';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import { DatePicker, DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LoadingButton } from '@mui/lab';
import { Span } from 'app/components/Typography';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const CMSDashboard = () => {
  const [buttonState, setButtonState] = useState(false);
  const handleButtonClick = () => setButtonState(true);
  const [data, setData] = useState(null);
  const [yeardata, setYearData] = useState(null);
  // const [fromDate, setFromDate] = useState(dayjs().startOf('year').format('YYYY-MM-DD'));
  // const [toDate, setToDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [majorIncidentsStationWise, setMajorIncidentsStationWise] = useState('');
  const [majorIncidentsLocoWise, setMajorIncidentsLocoWise] = useState('');
  const [majorIncidentsCauseWise, setMajorIncidentsCauseWise] = useState('');
  const [majorIncidentsDivisionWise, setMajorIncidentsDivisionWise] = useState('');

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleZoneChange = async (event, newValue) => {

    if (newValue) {
      setFilterZone(newValue);
    } else {
      setFilterZone({ id: 0, code: "ALL" });
    }

  };

  const handleDivisionChange = async (event, newValue) => {

    if (newValue) {
      setFilterDivision(newValue);
    } else {
      setFilterDivision({ id: 0, code: "ALL" });
    }

  };

  const [filterZone, setFilterZone] = useState({ id: 0, code: "ALL" });
  const [filterDivision, setFilterDivision] = useState({ id: 0, code: "ALL" });

  // filters

  const [zoneList, setZoneList] = useState([]);
  const [divisionList, setDivisionList] = useState([]);

  useEffect(() => {

    //   // Fetch data using Axios within useEffect
    const fetchZone = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/zone/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        setZoneList([{ id: 0, code: "All" }, ...response.data.data]);
        setFilterZone({ id: 10, code: "SCR" });
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchZone();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {

    const fetchDivisions = async () => {
      try {

        const response = await axios.get(`/division/`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });

        setDivisionList([{ id: 0, code: "All" }, ...response.data.data]);

      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchDivisions();

  }, []);

  // Function to format date to 'dd-MM-yyyy'
  const formatRightDate = (date) => {
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    return new Intl.DateTimeFormat("en-GB", options).format(date).replace(/\//g, '-');
  };

  const [dashBoardCountData, setDashBoardCountData] = useState([]);

  const [fromDate, setFromDate] = useState(() => {
    const currentDate = new Date();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const day = String(firstDayOfMonth.getDate()).padStart(2, '0'); // Always '01'
    const month = String(firstDayOfMonth.getMonth() + 1).padStart(2, '0'); // Ensure 2 digits
    const year = firstDayOfMonth.getFullYear();
    //To Do
    // return `${day}-${month}-${year}`;
    return `${15}-${9}-${2024}`;

  });
  const [toDate, setToDate] = useState(formatRightDate(new Date()));

  // Function to format date to 'dd-MM-yyyy'
  const formatLeftDate = (date) => {
    const options = { year: "numeric", month: "2-digit", day: "2-digit" };
    const formattedDate = new Intl.DateTimeFormat("en-GB", options).format(date);

    // Reformat to "yyyy-MM-dd"
    const [day, month, year] = formattedDate.split('/');
    return `${year}-${month}-${day}`;
  };

  const [filterFromDate, setFilterFromDate] = useState(() => {
    const currentDate = new Date();
    // const firstDateOfMonth = new Date(Date.UTC(
    //   currentDate.getUTCFullYear(),
    //   currentDate.getUTCMonth(),
    //   1, // First day of the month
    //   0, 0, 0 // Set time to 00:00:00
    // ));
    //To Do
    // Set the date to 15th September 2024
    const firstDateOfMonth = new Date(Date.UTC(2024, 8, 15, 0, 0, 0)); // Month is 0-indexed, so 8 is September
    return firstDateOfMonth;
  });
  
  const [filterToDate, setFilterToDate] = useState(formatLeftDate(new Date()));

  const handleFromDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFilterFromDate(formattedDate);
    setFromDate(dayjs(newDate).format('DD-MM-YYYY'));
    if (toDate && dayjs(newDate).isAfter(toDate)) {
      setFilterToDate(null);  // Reset To Date if it's before From Date
    }
  };

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFilterToDate(formattedDate);
    setToDate(dayjs(newDate).format('DD-MM-YYYY'));
  };

  const handleFilterSubmit = async (event) => {

    // setLoading(true);
    setDashBoardFilter(false);
    // getNMMSIncidentList();
    fetchDashboardCountsData();

    getMajorIncidentsStationWise();
    getMajorIncidentsLocoWise();
    getMajorIncidentsCauseWise();
    getMajorIncidentsDivisionWise();

    // fetchOverviewData();
    // yearlychartData();

  };

  const [dashBoardFilter, setDashBoardFilter] = useState(false);

  const handleFilterClick = () => {
    setDashBoardFilter(true);
  };

  const handleFilterClose = () => {
    setDashBoardFilter(false);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getMajorIncidentsStationWise();
  };

  async function getMajorIncidentsStationWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id
      };
      axios
        .get('/cmsAbnDashboard/getMajorIncidentsStationWise', {

          params: params,
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          }
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsStationWise API call successful:', response_data);
            setMajorIncidentsStationWise(response_data);
            getMajorIncidentsLocoWise();
          }
        })
        .catch((error) => {
          // Handle error
          console.error('MajorIncidentsStationWise API call failed:', error);
          if (error.response) {
            console.error('MajorIncidentsStationWise Error data:', error.response.data);
            console.error('MajorIncidentsStationWise Error status:', error.response.status);
            console.error('MajorIncidentsStationWise Error headers:', error.response.headers);
          } else if (error.request) {
            console.error('MajorIncidentsStationWise No response received:', error.request);
          } else {
            console.error('MajorIncidentsStationWise Error message:', error.message);
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getMajorIncidentsLocoWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id
      };
      axios
        .get('/cmsAbnDashboard/getMajorIncidentsLocoWise', {
          params: params,
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          }
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsLocoWise API call successful:', response_data);
            setMajorIncidentsLocoWise(response_data);
            getMajorIncidentsCauseWise();
          }
        })
        .catch((error) => {
          // Handle error
          console.error('MajorIncidentsLocoWise API call failed:', error);
          if (error.response) {
            console.error('MajorIncidentsLocoWise Error data:', error.response.data);
            console.error('MajorIncidentsLocoWise Error status:', error.response.status);
            console.error('MajorIncidentsLocoWise Error headers:', error.response.headers);
          } else if (error.request) {
            console.error('MajorIncidentsLocoWise No response received:', error.request);
          } else {
            console.error('MajorIncidentsLocoWise Error message:', error.message);
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getMajorIncidentsCauseWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id
      };
      axios
        .get('/cmsAbnDashboard/getMajorIncidentsCauseWise', {
          params: params,
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          }
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsCauseWise API call successful:', response_data);
            setMajorIncidentsCauseWise(response_data);
            getMajorIncidentsDivisionWise();
          }
        })
        .catch((error) => {
          // Handle error
          console.error('MajorIncidentsCauseWise API call failed:', error);
          if (error.response) {
            console.error('MajorIncidentsCauseWise Error data:', error.response.data);
            console.error('MajorIncidentsCauseWise Error status:', error.response.status);
            console.error('MajorIncidentsCauseWise Error headers:', error.response.headers);
          } else if (error.request) {
            console.error('MajorIncidentsCauseWise No response received:', error.request);
          } else {
            console.error('MajorIncidentsCauseWise Error message:', error.message);
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getMajorIncidentsDivisionWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id
      };
      axios
        .get('/cmsAbnDashboard/getMajorIncidentsDivisionWise', {
          params: params,
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          }
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsDivisionWise API call successful:', response_data);
            setMajorIncidentsDivisionWise(response_data);
            // getTotalCustomers();
          }
        })
        .catch((error) => {
          // Handle error
          console.error('MajorIncidentsDivisionWise API call failed:', error);
          if (error.response) {
            console.error('MajorIncidentsDivisionWise Error data:', error.response.data);
            console.error('MajorIncidentsDivisionWise Error status:', error.response.status);
            console.error('MajorIncidentsDivisionWise Error headers:', error.response.headers);
          } else if (error.request) {
            console.error('MajorIncidentsDivisionWise No response received:', error.request);
          } else {
            console.error('MajorIncidentsDivisionWise Error message:', error.message);
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  // const fetchOverviewData = async () => {
  //   // const currentDate = new Date();
  //   // const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11, so we add 1
  //   // const currentYear = currentDate.getFullYear();

  //   const url = `/analysis/incidentsOverViewDatewise`;
  //   try {
  //     const token = serviceToken;
  //     var params = {
  //       fromDate: filterFromDate,
  //       toDate: filterToDate,
  //       zoneId: filterZone.id,
  //       divisionId: filterDivision.id
  //     };
  //     const response = await axios.get(url, {
  //       params: params,
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Content-Type': 'application/json'
  //       }
  //     });
  //     //console.log("chart Data", response.data.data);
  //     setData(response?.data?.data);
  //     setLoading(false);
  //   } catch (error) {
  //     console.error('Error:', error.message);
  //     setError(true);
  //     setSnackbarMessage('Error loading data. Please refresh the page.');
  //     setOpenSnackbar(true);
  //     setLoading(false);
  //   }
  // };

  useEffect(() => {
    // yearlychartData();
    fetchDashboardCountsData();
    // fetchOverviewData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  // const yearlychartData = async () => {

  //   const currentDate = new Date();
  //   const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11, so we add 1
  //   const currentYear = currentDate.getFullYear();

  //   var params = {
  //     year: currentYear,
  //     zoneId: filterZone.id,
  //     divisionId: filterDivision.id
  //   };

  //   const url = `/analysis/getIssueWiseYearlyGraphData`;
  //   try {
  //     const token = serviceToken;
  //     const response = await axios.get(url, {
  //       params: params,
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Content-Type': 'application/json'
  //       }
  //     });
  //     //console.log("year Data", response.data.data);
  //     setYearData(response?.data?.data);
  //     setLoading(false);
  //   } catch (error) {
  //     console.error('Error:', error.message);
  //     setError(true);
  //     setSnackbarMessage('Error loading yearly data. Please refresh the page.');
  //     setOpenSnackbar(true);
  //     setLoading(false);
  //   }
  // };

  const fetchDashboardCountsData = async () => {
    try {
      const token = serviceToken;
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id
      };
      const response = await axios.get('/cmsAbnDashboard/getDashboardCountCards', {
        params: params,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setDashBoardCountData(response?.data?.data);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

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


  const { palette } = useTheme();

  return (
    <Container>

      {loading ? (
        <Typography variant="h6">Loading...</Typography>
      ) : (
        <>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end", // Align all content to the right
              alignItems: "center",
              py: 2, // Vertical padding (top and bottom)
            }}
          >
            {/* Right Content */}
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              {/* Zone */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2", // Blue color for Zone
                  backgroundColor: "#e3f2fd", // Light blue background for better visibility
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                Zone - <span style={{ color: "grey" }}>{filterZone.code}</span>
              </Typography>

              {/* Division */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#d32f2f", // Red color for Division
                  backgroundColor: "#ffebee", // Light red background for better visibility
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                Division - <span style={{ color: "grey" }}>{filterDivision.code}</span>
              </Typography>

              {/* From Date */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#388e3c", // Green color for From Date
                  backgroundColor: "#e8f5e9", // Light green background
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                From - <span style={{ color: "grey" }}>{fromDate}</span>
              </Typography>

              {/* To Date */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2", // Blue color for To Date
                  backgroundColor: "#e3f2fd", // Light blue background for better visibility
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                To - <span style={{ color: "grey" }}>{toDate}</span>
              </Typography>

              {/* Filter Button */}
              <Button
                color="primary"
                variant="contained"
                size="small" // Smaller button
                sx={{
                  display: "flex",
                  alignItems: "center",
                  padding: "4px 8px", // Adjust padding for smaller size
                  fontSize: "0.8rem", // Optional: Adjust font size
                }}
                onClick={handleFilterClick}
              >
                <FilterListIcon />
                <span style={{ paddingLeft: "8px", textTransform: "capitalize" }}>
                  Filter
                </span>
              </Button>
            </Box>
          </Box>

          <DashboardCards dashBoardCountData={dashBoardCountData} fromDate={fromDate} toDate={toDate} />

          <Grid container spacing={3} sx={{ mb: 3 }}>

            <Grid item xs={12} md={6}>
              <PieChartMajorStation majorIncidentsStationWise={majorIncidentsStationWise} fromDate={fromDate} toDate={toDate} />
            </Grid>

            <Grid item xs={12} md={6}>
              <PieChartMajorLoco majorIncidentsLocoWise={majorIncidentsLocoWise} fromDate={fromDate} toDate={toDate} />
            </Grid>

            {/* <Grid item xs={12} md={8}>
              <PieChartMajorCause majorIncidentsCauseWise={majorIncidentsCauseWise} fromDate={fromDate} toDate={toDate} />
            </Grid> */}

            <Grid item xs={12} md={4}>
              <PieChartMajorDivision majorIncidentsDivisionWise={majorIncidentsDivisionWise} fromDate={fromDate} toDate={toDate} />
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

      <Dialog open={dashBoardFilter} aria-labelledby="form-dialog-title" maxWidth="md">

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="zone-autocomplete"
                      options={zoneList}
                      getOptionLabel={(option) => option.code}
                      value={filterZone || null} // Ensure division is not undefined
                      onChange={handleZoneChange}
                      disabled={true}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Zone"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="division-autocomplete"
                      options={divisionList}
                      getOptionLabel={(option) => option.code}
                      value={filterDivision || null} // Ensure division is not undefined
                      onChange={handleDivisionChange}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Division"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="Start Date"
                          renderInput={(props) => <TextField {...props} required />}
                          value={filterFromDate ? dayjs(filterFromDate) : null}
                          onChange={handleFromDateChange}
                          name="fromDate"
                          format="DD-MM-YYYY"
                          maxDate={dayjs()}
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="End Date"
                          renderInput={(props) => <TextField {...props} required />}
                          value={filterToDate ? dayjs(filterToDate) : null}
                          onChange={handleToDateChange}
                          name="toDate"
                          format="DD-MM-YYYY"
                          minDate={filterFromDate ? dayjs(filterFromDate) : null}
                          maxDate={dayjs()}
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Grid container justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={handleFilterClose}
                        sx={{ mx: 0.5 }}
                      >
                        Cancel
                      </Button>
                      <LoadingButton color="primary" variant="contained" type="submit" loading={loading}>
                        <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                      </LoadingButton>
                    </Grid>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </ValidatorForm>
        </DialogContent>
      </Dialog>

    </Container>
  );
};

export default CMSDashboard;
