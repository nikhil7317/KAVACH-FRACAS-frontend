import React, { useState, useEffect } from 'react';
import { Box, styled, Typography, CardContent, Snackbar, Alert, Button, Dialog, DialogContent, Autocomplete, TextField, FormControl, TableCell, TableRow, TableBody, TableHead, Paper, Stack, Table, DialogTitle, TableContainer, DialogActions } from '@mui/material';
import DashboardCards from './OEMDashboardCards';
import axios from 'axios.js';
import dayjs from 'dayjs';
import { Card, Grid, useTheme } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import { DatePicker, DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LoadingButton } from '@mui/lab';
import { Span } from 'app/components/Typography';
import { NavLink, useNavigate } from "react-router-dom";
import './OEMDashboard.css'; // Custom CSS for animation
import CloseTicket from 'app/CloseTicket/CloseTicket';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));
const blue = {
  200: '#A5D8FF',
  400: '#3399FF',
};

const grey = {
  50: '#F3F6F9',
  100: '#E5EAF2',
  200: '#DAE2ED',
  300: '#C7D0DD',
  400: '#B0B8C4',
  500: '#9DA8B7',
  600: '#6B7A90',
  700: '#434D5B',
  800: '#303740',
  900: '#1C2025',
};


const Small = styled('small')(({ bgcolor }) => ({
  width: 50,
  height: 15,
  fontSize: 14,
  color: '#fff',
  padding: '2px 8px',
  borderRadius: '4px',
  overflow: 'hidden',
  background: bgcolor,
  boxShadow: '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)',
}));


const DashboardAnalytics = () => {

  const navigate = useNavigate();

  const sessionData = JSON.parse(localStorage.getItem('sessionData'));
  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;
  var role_name = sessionData.role?.name;
  var user_id = sessionData.id;
  const bgPrimary = palette.primary.main;
  var division_id = sessionData.division?.id;
  var zone_id = sessionData.zone?.id;
  var firm_id = sessionData.firm?.id;

  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);

  useEffect(() => {

    if (role_name === "ROLE_DIVISION") {

      setFilterDivision(sessionData.division);
      setFilterZone(sessionData.division);
      setZoneDisable(true);
      setDivisionDisable(true);

    } else if (role_name === "ROLE_ZONE") {

      setFilterZone(sessionData.zone);
      setZoneDisable(true);

    }

  }, []);

  const [loading, setLoading] = useState(false);
  const [onClose, setOnClose] = useState(true);
  const [onOpen, setOnOpen] = useState(false);
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openTickets, setOpenTickets] = useState(null);

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const [openTicketData, setOpenTicketData] = useState([]);
  const [issueCategory, setIssueCategory] = useState('');
  const [possibleIssue, setPossibleIssues] = useState('');
 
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
    return `${day}-${month}-${year}`;
  });

  const [toDate, setToDate] = useState('');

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
    const firstDateOfMonth = new Date(Date.UTC(
      currentDate.getUTCFullYear(),
      currentDate.getUTCMonth(),
      1, // First day of the month
      0, 0, 0 // Set time to 00:00:00
    ));
    return firstDateOfMonth;
  });
  const [filterToDate, setFilterToDate] = useState('');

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


  const [lastTripDate, setLastTripDate] = useState('');

  const handleCloseTicket = () => {
    setIssueCategory(null);
    setPossibleIssues(null);
    setOnClose(false)
  }

  const fetchLastTripDate = async () => {
    try {

      var params = {
        zoneId: filterZone.id,
        divisionId: filterDivision.id
      };
      const response = await axios.get(`/dashboard/getLastTripDate`, {
        params: params,
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json',
        },
      });

      const lastTripDate = formatDateToDDMMYYYY(response.data.data);
      setLastTripDate(lastTripDate);
      setFilterToDate(response.data.data ? response.data.data : formatRightDate(new Date()));
      setToDate(response.data.data ? lastTripDate : formatRightDate(new Date()));

    } catch (error) {
      console.error('Error:', error.message);
      setToDate(formatRightDate(new Date()));
      setFilterToDate(formatRightDate(new Date()));
    }
  };

  function formatDateToDDMMYYYY(dateString) {
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  }

  const handleFilterSubmit = async (event) => {

    // setLoading(true);
    setDashBoardFilter(false);
    // getNMMSIncidentList();
    fetchDashboardCountsData();
  };

  const [dashBoardFilter, setDashBoardFilter] = useState(false);

  const handleFilterClick = () => {
    setDashBoardFilter(true);
  };

  const handleFilterClose = () => {
    setDashBoardFilter(false);
  };

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    fetchLastTripDate();
  };

  useEffect(() => {
    // Fetch dashboard counts data after toDate is set
    if (filterToDate) {
      fetchDashboardCountsData();
    }
  }, [filterToDate]);

  const fetchDashboardCountsData = async () => {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
        firmId: firm_id
      };
      const response = await axios.get('/dashboard/getDashboardCountCards', {
        params: params,
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json'
        }
      });
      setDashBoardCountData(response?.data?.data);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  const handleRedirect = () => {
    setOpenSuccessAlert(false);
    navigate('/incident');
  };

  useEffect(() => {
    if (dashBoardCountData && Array.isArray(dashBoardCountData)) {
      const openTicketsData = dashBoardCountData.find(item => item.name === "Open Unique Tickets");
      if (openTicketsData && openTicketsData.count != null) {
        setOpenTickets(openTicketsData.count);
        setOpenSuccessAlert(true); // Open Snackbar when data is available
      }
    }
  }, [dashBoardCountData]);


  return (
    <Container>
      <CloseTicket/>

      {openSuccessAlert && (
        <div className="moving-train">
          <img src="/assets/images/train_side.png" alt="Moving Train" className="train-image" />
          <div className="message">
            Total no. of Open Tickets - &nbsp;
            <Small bgcolor={bgPrimary}>
              {openTickets}
            </Small>
            {/* {openTickets} */}
          </div>
        </div>
      )}

      {loading ? (
        <Typography variant="h6">Loading...</Typography>
      ) : (
        <>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between", // Align all content to the right
              alignItems: "center",
              py: 2, // Vertical padding (top and bottom)
            }}
          >
            {/* Left Content */}
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              {/* Add your left content here */}
              {/* To Date */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2", // Darker blue for text, ensuring visibility on light background
                  backgroundColor: "#C2EFEB", // Soft light blue background
                  p: "4px 8px", // Padding around text for better spacing
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                Data As On - <span style={{ color: "grey" }}>
                  {lastTripDate && lastTripDate.trim() !== "" ? lastTripDate : "No Data"}
                </span>

              </Typography>
            </Box>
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

        </>
      )}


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
                      getOptionLabel={(option) => option.code}s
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
                      disabled={divisionDisable}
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

export default DashboardAnalytics;
