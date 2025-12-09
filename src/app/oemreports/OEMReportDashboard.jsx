import { useState, useEffect } from 'react';
import { Box, styled, Fab, Icon, Typography, CardContent, Button, FormControl, Dialog, DialogContent, Autocomplete, TextField, TableCell, TableContainer, Paper, Table, TableHead, TableRow, TableBody, CircularProgress } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import FilterListIcon from '@mui/icons-material/FilterList';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import axios from 'axios.js';
// import { SimpleCard } from 'app/components';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import OEMBasedBarChart from './OEMBasedBarChart';
import { Card, Grid, useTheme } from '@mui/material';
import OEMBasedPieChart from './OEMBasedPieChart';
import OEMBasedBarTicket from './OEMBasedBarTicket';
import { LoadingButton } from '@mui/lab';
import { Span } from 'app/components/Typography';

dayjs.extend(customParseFormat);


const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const OEMReportDashboard = () => {

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [OEMData, setOEMData] = useState([]);

  const [data, setData] = useState(null);
  const [chartData, setchartData] = useState([]);

  const [filterZone, setFilterZone] = useState({ id: 10, code: "SCR" });
  const [filterDivision, setFilterDivision] = useState({ id: 0, code: "ALL" });
  const [filterFirm, setFilterFirm] = useState(2);

  const [zoneList, setZoneList] = useState([]);
  const [divisionList, setDivisionList] = useState([]);
  const [firmList, setFirmList] = useState([]);

  const [dashBoardFilter, setDashBoardFilter] = useState(false);

  const [oemAnalysisReportData, setOemAnalysisReportData] = useState(null);

  const formatLeftDate = (date) => {
    const options = { year: "numeric", month: "2-digit", day: "2-digit" };
    const formattedDate = new Intl.DateTimeFormat("en-GB", options).format(date);

    // Reformat to "yyyy-MM-dd"
    const [day, month, year] = formattedDate.split('/');
    return `${year}-${month}-${day}`;
  };

  const [filterToDate, setFilterToDate] = useState(formatLeftDate(new Date()));

  const formatRightDate = (date) => {
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    return new Intl.DateTimeFormat("en-GB", options).format(date).replace(/\//g, '-');
  };

  const [fromDate, setFromDate] = useState(() => {
    const currentDate = new Date();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const day   = String(firstDayOfMonth.getDate()).padStart(2, '0'); // Always '01'
    const month = String(firstDayOfMonth.getMonth() + 1 - 1).padStart(2, '0'); // Ensure 2 digits
    const year  = firstDayOfMonth.getFullYear();
    return `${day}-${month}-${year}`;
  });

  const [toDate, setToDate] = useState(formatRightDate(new Date()));

  const [filterFromDate, setFilterFromDate] = useState(() => {
    const currentDate = new Date();
    const options = { year: "numeric", month: "2-digit", day: "2-digit" };
    const formattedDate = new Intl.DateTimeFormat("en-GB", options).format(currentDate);

    // Reformat to "yyyy-MM-dd"
    const [day, month, year] = formattedDate.split('/');
    return `${year}-${month - 1}-01`;
  });

  const sessionData = JSON.parse(localStorage.getItem('sessionData'));
  var user_id = sessionData?.user_id;
  var user_role = sessionData?.user_role;
  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFilterToDate(formattedDate);
    setToDate(dayjs(newDate).format('DD-MM-YYYY'));
  };

  const handleFromDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFilterFromDate(formattedDate);
    setFromDate(dayjs(newDate).format('DD-MM-YYYY'));
    if (toDate && dayjs(newDate).isAfter(toDate)) {
      setFilterToDate(null);  // Reset To Date if it's before From Date
    }
  };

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

  const handleFirmChange = async (event, newValue) => {

    if (newValue) {
      setFilterFirm(newValue);
    } else {
      setFilterFirm({ name: "Medha" });
    }
  };

  // Fetch data using Axios within useEffect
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

    fetchDivisions();
  };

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

    fetchLocoFirm();
  };

  const fetchLocoFirm = async () => {
    try {
      const token = serviceToken; // Make sure you have serviceToken defined
      const response = await axios.get('/firm/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setFirmList(response.data.data);
      setFilterFirm({ id: 1, name: "Medha" });
    } catch (error) {
      console.error('ErrorFirm:', error.message);
    }

    fetchReports(1);
    fetchOEMAnalysisReport();

  };

  const handleFilterClick = () => {
    setDashBoardFilter(true);
  };

  // const chartData = async () => {
  //   const currentDate = new Date();
  //   const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11, so we add 1
  //   const currentYear = currentDate.getFullYear();

  //   const formattedFromDate = dayjs(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD');
  //   const formattedToDate = dayjs(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD');

  //   const url = `/analysis/getFirmWiseBarGraphData?fromDate=${formattedFromDate}&toDate=${formattedToDate}`;
  //   try {

  //     const token = serviceToken;
  //     const response = await axios.get(url, {
  //       headers: {
  //         'Authorization': `Bearer ${token}`,
  //         'Content-Type': 'application/json'
  //       }
  //     });
  //     //console.log("Graph wise Data", response.data.data);
  //     setchartData(response?.data?.data);
  //   } catch (error) {
  //     console.error('Error:', error.message);
  //   }
  // };

  const OEMChartData = async () => {

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    const url = '/report/getAvgTicketClosureTimeReport';
    const params = {
      zoneId: filterZone.id,
      divisionId: filterDivision.id,
      year: null,
    };

    try {

      const token = serviceToken;
      const response = await axios.get(url, {
        params: params,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      setOEMData(response?.data?.data);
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

  const fetchReports = async (firm_id) => {

    const formattedFromDate = dayjs(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD');
    const formattedToDate = dayjs(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD');

    // console.log("firm_id", firm_id); 

    const token = serviceToken;
    const url = `/analysis/firmWiseOverview`;
    const params = {
      zoneId: filterZone.id,
      divisionId: filterDivision.id,
      firmId: firm_id,
      fromDate: formattedFromDate,
      toDate: formattedToDate,
    };
    try {
      setLoading(true);
      const response = await axios.get(url, {
        params: params,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      //console.log('report data', response.data.data);

      setData(response?.data?.data);
      // Handle the response as needed
    } catch (error) {
      console.error('Error fetching filtered inspections:', error.message);
    }
    finally {
      setLoading(false);
    }

    OEMChartData();
  };

  const fetchOEMAnalysisReport = async (firm_id) => {
    const formattedFromDate = dayjs(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD');
    const formattedToDate = dayjs(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD');

    const token = serviceToken;
    const url = `/report/getOEMAnalysisReport`;
    const params = {
      zoneId: filterZone.id,
      divisionId: filterDivision.id,
      fromDate: formattedFromDate,
      toDate: formattedToDate,
      // page: page,
      // size: rowsPerPage,
    };

    try {
      setLoading(true);
      const response = await axios.get(url, {
        params: params,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setOemAnalysisReportData(response?.data?.data);
    } catch (error) {
      console.error('Error fetching OEM analysis report:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSubmit = async (event) => {
    setDashBoardFilter(false);
    fetchReports(filterFirm.id);
    fetchOEMAnalysisReport(filterFirm.id);
  };

  const handleFilterClose = () => {
    setDashBoardFilter(false);
  };

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    fetchZone();
  };

  const { palette } = useTheme();

  const StyledTable = styled(Table)(({ theme }) => ({
    whiteSpace: 'pre',
    boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
    // overflow: 'hidden',
    borderRadius: '8px',
    '& thead th': {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.common.white,
      position: 'sticky',
      top: 0,
      zIndex: 1,
    },
    '& tbody td': {
      padding: theme.spacing(1),
      textAlign: 'center',
    },
    '& tbody tr:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    '& tbody tr:hover': {
      backgroundColor: theme.palette.action.focus,
    }
  }));

  return (
    <Container>

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          py: 2,
        }}
      >

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>

          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#1976d2",
              backgroundColor: "#e3f2fd",
              p: "4px 8px",
              borderRadius: "4px",
            }}
          >
            Zone - <span style={{ color: "grey" }}>{filterZone.code}</span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#d32f2f",
              backgroundColor: "#ffebee",
              p: "4px 8px",
              borderRadius: "4px",
            }}
          >
            Division - <span style={{ color: "grey" }}>{filterDivision.code}</span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#d32f2f",
              backgroundColor: "#ffebee",
              p: "4px 8px",
              borderRadius: "4px",
              display: 'none',
            }}
          >
            Firm - <span style={{ color: "grey" }}>{filterFirm.name}</span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#388e3c",
              backgroundColor: "#e8f5e9",
              p: "4px 8px",
              borderRadius: "4px",
            }}
          >
            From - <span style={{ color: "grey" }}>{fromDate}</span>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#1976d2",
              backgroundColor: "#e3f2fd",
              p: "4px 8px",
              borderRadius: "4px",
            }}
          >
            To - <span style={{ color: "grey" }}>{toDate}</span>
          </Typography>

          <Button
            color="primary"
            variant="contained"
            size="small"
            sx={{
              display: "flex",
              alignItems: "center",
              padding: "4px 8px",
              fontSize: "0.8rem",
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

      <Grid container spacing={1} sx={{ mb: 1 }}>
        {
          // data?.map((item, index) =>
          //   item.total > 0 && (
          //     <Grid item xs={12} md={12} >
          //       <Card sx={{ px: 1, py: 1 }} key={index}>
          //         <Title>{item.chartTitle}</Title>
          //         <SubTitle>Total : {item.total}</SubTitle>
          //         <OEMBasedPieChart height="300px" data={item} />
          //       </Card>
          //     </Grid>
          //   )
          // )
        }

        {/* {
          chartData?.map((item, index) => (
            <Grid item xs={12} md={12}>

              <Card sx={{ px: 3, py: 3 }} key={index} >
                <Title>{item.title}</Title>
                <OEMBasedBarChart height="300px" data={item} chartId={index} />
              </Card>
            </Grid>
          ))
        } */}
      </Grid>

      <SimpleCard title={"OEM Wise Incidents Analysis"}>

        <Box width="100%">
          <Box width="100%" minHeight="30vh">
            <TableContainer component={Paper}
              sx={{
                borderTop: '2px solid wheat',
                minHeight: '40vh',
                maxHeight: 500, // Set fixed height for the table
                overflow: "auto", // Enable scrollbars
              }}>

              <StyledTable>
                <TableHead>
                  <TableRow>
                    <TableCell align="center" width="180" sx={{ border: '1px solid black', fontWeight: 'bold', color: 'black' }}>
                      Loco Kavach OEM
                    </TableCell>
                    <TableCell align="center" width="180" sx={{ border: '1px solid black', fontWeight: 'bold', color: 'black' }}>
                      Station Kavach OEM
                    </TableCell>
                    <TableCell align="center" width="180" sx={{ border: '1px solid black', fontWeight: 'bold', color: 'black' }}>
                      Desirable Braking
                    </TableCell>
                    <TableCell align="center" width="180" sx={{ border: '1px solid black', fontWeight: 'bold', color: 'black' }}>
                      Undesirable Braking
                    </TableCell>
                    <TableCell align="center" width="180" sx={{ border: '1px solid black', fontWeight: 'bold', color: 'black' }}>
                      Mode Change
                    </TableCell>
                    <TableCell align="center" width="180" sx={{ border: '1px solid black', fontWeight: 'bold', color: 'black' }}>
                      Total
                    </TableCell>

                  </TableRow>
                </TableHead>
                <TableBody>

                  {tableLoading ? (

                    <TableRow>
                      <TableCell colSpan={7} align="center">
                        <CircularProgress />
                      </TableCell>
                    </TableRow>

                  ) : oemAnalysisReportData && oemAnalysisReportData.length > 0 ? (
                    oemAnalysisReportData.map(
                      ({ locoKavachOem, stationKavachOem, undesirableBraking, desirableBraking, modeChange, total }, index) => (
                        <TableRow key={index}>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>{locoKavachOem}</TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>{stationKavachOem}</TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>{undesirableBraking}</TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>{desirableBraking}</TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>{modeChange}</TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>{total}</TableCell>
                        </TableRow>
                      )
                    )
                  ) : (
                    <TableRow>
                      <TableCell align="center" colSpan={7}>
                        {/* <CircularProgress /> */}
                        No data available
                      </TableCell>
                    </TableRow>
                  )}

                </TableBody>
              </StyledTable>
            </TableContainer>
          </Box>

        </Box>

      </SimpleCard>

      {/* To be opened */}
      {/* <SimpleCard title={"Avg Ticket Closing Days"}>
        <OEMBasedBarTicket data={OEMData} chartId="1" />
      </SimpleCard> */}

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
                  <Grid item lg={4} sx={{ display: 'none' }}>
                    <Autocomplete
                      id="firm-autocomplete"
                      options={firmList}
                      getOptionLabel={(option) => option.name}
                      value={filterFirm || null}
                      onChange={handleFirmChange}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Loco Firm"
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

    </Container >
  );
};

export default OEMReportDashboard;
