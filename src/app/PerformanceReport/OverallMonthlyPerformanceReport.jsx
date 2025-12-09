import {
    Box,
    Tooltip,
    Icon,
    IconButton,
    styled,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Button,
    InputLabel, MenuItem,
    Select,
    Switch,
    TableContainer,
    Paper,
    Stack,
    CircularProgress,
    Card,
    CardContent,
    Autocomplete,
    FormControl,
    useTheme,
    TextField
} from '@mui/material';
import {
    TablePagination,
    tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import dayjs from 'dayjs';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { useState, useEffect, useCallback } from 'react';
import { Span } from 'app/components/Typography';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import { SimpleCard } from 'app/components';
import { Grid } from '@mui/material';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import { DateTimePicker, LocalizationProvider, MobileDateTimePicker, MobileTimePicker, TimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LoadingButton } from '@mui/lab';
import PerformanceReportLineChart from './PerformanceReportLineChart';

import FilterListIcon from '@mui/icons-material/FilterList';
import OverallDashboardCards from './OverallDashboardCards';
// import ReallocationLogs from '../customer/ReallocationLogs';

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

const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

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

const CustomTablePagination = styled(TablePagination)(
    ({ theme }) => `
    & .${classes.spacer} {
      display: none;
    }
  
    & .${classes.toolbar}  {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      background-color: ${theme.palette.mode === 'dark' ? grey[900] : '#fff'};
  
      @media (min-width: 768px) {
        flex-direction: row;
        align-items: center;
      }
    }
  
    & .${classes.selectLabel} {
      margin: 0;
    }
  
    & .${classes.select}{
      font-family: 'IBM Plex Sans', sans-serif;
      padding: 2px 0 2px 4px;
      border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
      border-radius: 6px; 
      background-color: transparent;
      color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
      transition: all 100ms ease;
  
      &:hover {
        background-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[50]};
        border-color: ${theme.palette.mode === 'dark' ? grey[600] : grey[300]};
      }
  
      &:focus {
        outline: 3px solid ${theme.palette.mode === 'dark' ? blue[400] : blue[200]};
        border-color: ${blue[400]};
      }
    }
  
    & .${classes.displayedRows} {
      margin: 0;
  
      @media (min-width: 768px) {
        margin-left: auto;
      }
    }
  
    & .${classes.actions} {
      display: flex;
      gap: 6px;
      border: transparent;
      text-align: center;
    }
  
    & .${classes.actions} > button {
      display: flex;
      align-items: center;
      padding: 0;
      border: transparent;
      border-radius: 50%; 
      background-color: transparent;
      border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
      color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
      transition: all 100ms ease;
  
      > svg {
        font-size: 22px;
      }
  
      &:hover {
        background-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[50]};
        border-color: ${theme.palette.mode === 'dark' ? grey[600] : grey[300]};
      }
  
      &:focus {
        outline: 3px solid ${theme.palette.mode === 'dark' ? blue[400] : blue[200]};
        border-color: ${blue[400]};
      }
  
      &:disabled {
        opacity: 0.3;
        &:hover {
          border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
          background-color: transparent;
        }
      }
    }
    `,
);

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

const Container = styled('div')(({ theme }) => ({
    margin: '30px',
    [theme.breakpoints.down('sm')]: { margin: '16px' },
    '& .breadcrumb': {
        marginBottom: '30px',
        [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
    }
}));

const OverallMonthlyPerformanceReport = (props) => {

    const { palette } = useTheme();
    const bgError = palette.error.main;
    const bgPrimary = palette.primary.main;
    const bgSecondary = palette.secondary.main;
    const bgSecondaryDark = palette.secondary.dark;
    const bgSuccess = palette.success.main;

    // filters
    const [zone, setZone] = useState(null);
    const [zones, setZones] = useState([]);
    const [zoneList, setZoneList] = useState([]);
    const [zoneId, setZoneId] = useState(10);

    const [year, setYear] = useState("2025");
    const [divisionId, setDivisionId] = useState(0);
    const [divisions, setDivisions] = useState([]);

    const [loading, setLoading] = useState(false);
    const [tableLoading, setTableLoading] = useState(true);
    // const [fromDate, setFromDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));
    // const [toDate, setToDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));

    const handleFromDateChange = (newDate) => {
        const formattedDate = dayjs(newDate).format('YYYY-MM-DDTHH:mm');
        setFromDate(formattedDate);
        if (toDate && dayjs(newDate).isAfter(toDate)) {
            setToDate(null);  // Reset To Date if it's before From Date
        }
    };

    const handleToTimeChange = (newTime) => {
        if (newTime) {
            const timePart = dayjs(newTime).format('HH:mm'); // Extract the time part
            const fixedDate = dayjs(fromDate).format('YYYY-MM-DD'); // Extract the date part from fromDate
            const formattedDateTime = `${fixedDate}T${timePart}`; // Combine date and time
            setToDate(formattedDateTime); // Update the state
        }
    };

    useEffect(() => {
        // Fetch sections
        const fetchDivisions = async () => {
            try {
                const token = serviceToken;
                const response = await axios.get(`/division/getAllDivisionByZone/${zoneId}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                //console.log('Sections: ', response.data.data);

                setDivisions(response.data.data);
            } catch (error) {
                console.error('Error fetching sections:', error.message);
            }
        };

        fetchDivisions();
    }, []);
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
                setZones(response.data.data);
            } catch (error) {
                console.error('Error:', error.message);
            }
        };
        fetchZone();
    }, []); // Empty dependency array to run effect only once when component mounts
    const handleFilterSubmit = async (event) => {

        setLoading(true);
        setTableLoading(true);
        setMonthlyFilter(false);
        getPerformanceReport();

    };

    const [monthlyFilter, setMonthlyFilter] = useState(false);

    const handleFilterClick = () => {
        setMonthlyFilter(true);
    };

    const handleFilterClose = () => {
        setMonthlyFilter(false);
    };

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(15);
    const [filteredData, setFilteredData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [dashBoardCountData, setDashBoardCountData] = useState([]);

    const [filterZone, setFilterZone] = useState({ id: 0, code: "ALL" });
    const [filterDivision, setFilterDivision] = useState({ id: 0, code: "ALL" });

    const [fromDate, setFromDate] = useState(() => {
        const currentDate = new Date();
        const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const day = String(firstDayOfMonth.getDate()).padStart(2, '0'); // Always '01'
        const month = String(firstDayOfMonth.getMonth() + 1).padStart(2, '0'); // Ensure 2 digits
        const year = firstDayOfMonth.getFullYear();
        return `${day}-${month}-${year}`;
    });
    // Function to format date to 'dd-MM-yyyy'
    const formatLeftDate = (date) => {
        const options = { year: "numeric", month: "2-digit", day: "2-digit" };
        const formattedDate = new Intl.DateTimeFormat("en-GB", options).format(date);

        // Reformat to "yyyy-MM-dd"
        const [day, month, year] = formattedDate.split('/');
        return `${year}-${month}-${day}`;
    };

    const formatRightDate = (date) => {
        const options = { day: "2-digit", month: "2-digit", year: "numeric" };
        return new Intl.DateTimeFormat("en-GB", options).format(date).replace(/\//g, '-');
    };

    const [toDate, setToDate] = useState(formatRightDate(new Date()));

    const handleSearch = (event) => {
        setSearchQuery(event.target.value);
    };

    const [data, setData] = useState([]);

    const handleChangePage = (_, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    useEffect(() => {
        loadDataOnlyOnce(); // Initial load

        // Set interval to call getPerformanceReport every 1 minute (60000ms)
        const interval = setInterval(() => {
            // getPerformanceReport();
        }, 60000);

        // Cleanup the interval when the component is unmounted
        return () => clearInterval(interval);
    }, [loadDataOnlyOnce]);

    const loadDataOnlyOnce = () => {
        getPerformanceReport();
    };

    const sessionData = JSON.parse(localStorage.getItem('sessionData'));


    const serviceToken = JSON.parse(localStorage.getItem('token'));

    async function getPerformanceReport() {
        const token = JSON.parse(localStorage.getItem('token')) || '';

        var params = {
            zoneId: zoneId,
            divisionId: divisionId,
            year: year
        };

      
        try {
            const response = await axios.get('/overallPerformanceReport/getOverallPerformanceReportMonthWise', {
                params: params,
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            const apiData = response?.data?.data;

            if (Array.isArray(apiData)) {
                setData(apiData);
            } else {
                console.error('API did not return an array:', apiData);
                setData([]); // Ensure `data` is an array
            }
            setTableLoading(false);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setData([]); // Fallback to an empty array on error
            setTableLoading(false);
            setLoading(false);
        }
    }

    useEffect(() => {
        const lowercasedFilter = searchQuery.toLowerCase();

        const filteredData = data.filter(item =>
            item.month?.toLowerCase().includes(lowercasedFilter) ||
            item.totalTrips?.toString().toLowerCase().includes(lowercasedFilter) ||
            item.undesirableBraking?.toString().toLowerCase().includes(lowercasedFilter) ||
            item.desirableBraking?.toString().toLowerCase().includes(lowercasedFilter) ||
            item.modeChange?.toString().toLowerCase().includes(lowercasedFilter)
        );

        setFilteredData(filteredData);
    }, [searchQuery, data]);

    // Helper function to format date as dd-mm-yyyy
    function formatDate(dateString) {
        const date = new Date(dateString); // Convert the string to a Date object
        const day = String(date.getDate()).padStart(2, '0'); // Add leading zero to day
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero to month (months are 0-based)
        const year = date.getFullYear(); // Get the year

        return `${day}-${month}-${year}`; // Return formatted date
    }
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
    const [filterToDate, setFilterToDate] = useState(formatLeftDate(new Date()));



    const TextField_6 = styled(TextValidator)(() => ({
        width: '100%',
        marginBottom: '0px'
    }));
    const fetchDashboardCountsData = async () => {
        try {
            const token = serviceToken;
            var params = {
                fromDate: filterFromDate,
                toDate: filterToDate,
                zoneId: filterZone.id,
                divisionId: filterDivision.id
            };
            const response = await axios.get('/dashboard/getDashboardCountCards', {
                params: params,
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            const filteredData = response?.data?.data?.filter(item =>
                ["Total Trips", "Trip With Issues", "Trip Without Issues"].includes(item.name)
            );

            setDashBoardCountData(filteredData);
        } catch (error) {
            console.error('Error:', error.message);
        }
    };

    useEffect(() => {

        fetchDashboardCountsData();

    }, []); // Empty dependency array means this useEffect runs once after initial render

    return (
        <>
            <Container>
                {/* <OverallDashboardCards dashBoardCountData={dashBoardCountData} fromDate={fromDate} toDate={toDate}/> */}

                <SimpleCard title={<span>Overall Performance Graph <strong>{year}</strong></span>}>
                    <PerformanceReportLineChart height="250px" data={data} chartId="1" />
                </SimpleCard>

                <br />

                <SimpleCard title={<span>Overall Performance Report <strong>{year}</strong></span>}>

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' , marginBottom: "5px"}}>

                        <Tooltip title="Filter">
                            <Button
                                  color="warning"
                                  onClick={handleFilterClick}
                                  variant="outlined"
                                  startIcon={<FilterListIcon />}
                                  sx={{ textTransform: "none" }}
                                >
                                  Filter
                                </Button>
                        </Tooltip>

                        {/* <input type="search" className='form-control' placeholder='Search' style={{ width: '200px' }} value={searchQuery} onChange={handleSearch} /> */}
                    </Box>

                    <Box width="100%">
                        <Box width="100%" minHeight="30vh">
                            <TableContainer component={Paper}
                                sx={{
                                    borderTop: '2px solid wheat',
                                    minHeight: '40vh',
                                    maxHeight: 200, // Set fixed height for the table
                                    overflow: "auto", // Enable scrollbars
                                }}>

                                <StyledTable>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center" width="50">SNo.</TableCell>
                                            <TableCell align="center" width="180">Month</TableCell>
                                            <TableCell align="center" width="180">TotalTrips</TableCell>
                                            <TableCell align="center" width="180">EMU Trips</TableCell>
                                            {/* <TableCell align="center" width="180">Non-EMU Trips</TableCell> */}
                                            <TableCell align="center" width="180">Undersirable Breaking</TableCell>
                                            <TableCell align="center" width="180">Desirable Breaking</TableCell>
                                            <TableCell align="center" width="180">ModeChange</TableCell>
                                            {/* <TableCell align="center" width="100">Action</TableCell> */}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {tableLoading ? (

                                            <TableRow>
                                                <TableCell colSpan={7} align="center">
                                                    <CircularProgress />
                                                </TableCell>
                                            </TableRow>

                                        ) : filteredData && filteredData.length > 0 ? (
                                            filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(
                                                ({ month, totalTrips, emuTrips, nonEmuTrips, undesirableBraking, desirableBraking, modeChange }, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell align="center">{page * rowsPerPage + index + 1}</TableCell>
                                                        <TableCell align="center">{month}</TableCell>
                                                        <TableCell align="center">{totalTrips}</TableCell>
                                                        <TableCell align="center">{emuTrips}</TableCell>
                                                        {/* <TableCell align="center">{nonEmuTrips}</TableCell> */}
                                                        <TableCell align="center">{undesirableBraking}</TableCell>
                                                        <TableCell align="center">{desirableBraking}</TableCell>
                                                        <TableCell align="center">{modeChange}</TableCell>
                               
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
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'flex-end', // Aligns pagination to the right
                            width: '100%',
                            padding: '10px', // Adds 5px margin at the top
                        }}
                    >
                        <CustomTablePagination
                            sx={{ px: 2 }}
                            page={page}
                            component="div"
                            rowsPerPage={rowsPerPage}
                            count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
                            // onPageChange={handleChangePage}
                            rowsPerPageOptions={[5, 10, 15]}
                            // onRowsPerPageChange={handleChangeRowsPerPage}
                            nextIconButtonProps={{ 'aria-label': 'Next Page' }}
                            backIconButtonProps={{ 'aria-label': 'Previous Page' }} slotProps={{
                                select: {
                                    'aria-label': 'Rows Per Page',
                                },
                                actions: {
                                    showFirstButton: true,
                                    showLastButton: true,
                                    slots: {
                                        firstPageIcon: FirstPageRoundedIcon,
                                        lastPageIcon: LastPageRoundedIcon,
                                        nextPageIcon: ChevronRightRoundedIcon,
                                        backPageIcon: ChevronLeftRoundedIcon,
                                    },
                                },
                            }}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                        />
                    </Box>

                </SimpleCard>

                <Dialog open={monthlyFilter} aria-labelledby="form-dialog-title" maxWidth="md">

                    <Box py="0px" />

                    <DialogContent>
                        <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
                            <Card sx={{ mt: 2 }}>
                                <CardContent>
                                    <Grid container spacing={2}>
                                        {/* <Grid item xs={4}>
                                            <FormControl sx={{ minWidth: 170 }} fullWidth>
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <MobileDateTimePicker
                                                        label="From"
                                                        renderInput={(props) => <TextField_6 {...props} required />}
                                                        value={fromDate ? dayjs(fromDate) : null}
                                                        onChange={handleFromDateChange}
                                                        name="fromDate"
                                                        format="DD-MM-YYYY HH:mm"
                                                        maxDate={dayjs()}
                                                    />
                                                </LocalizationProvider>
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={4}>
                                            <FormControl sx={{ minWidth: 170 }} fullWidth>
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <MobileTimePicker
                                                        label="To"
                                                        renderInput={(props) => <TextField_6 {...props} required />}
                                                        value={toDate ? dayjs(toDate) : null}
                                                        onChange={handleToTimeChange}
                                                        name="toTime"
                                                    />
                                                </LocalizationProvider>
                                            </FormControl>

                                        </Grid> */}

                                        <Grid item lg={4}>
                                            <FormControl sx={{ minWidth: 170 }} fullWidth>
                                                <InputLabel id="division-select-label">Select Zone</InputLabel>
                                                <Select
                                                    labelId="division-select-label"
                                                    id="division-select"
                                                    value={zoneId}
                                                    onChange={(e) => setZoneId(e.target.value)}
                                                    label="Select Zone"
                                                    disabled
                                                >
                                                    {/* <MenuItem value={0}>Select Zone</MenuItem> */}
                                                    {zones.map((item) => (
                                                        <MenuItem key={item.id} value={item.id}>
                                                            {item.code}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                        <Grid item lg={4}>

                                            <FormControl sx={{ minWidth: 170 }} fullWidth>
                                                <InputLabel id="demo-select-small-label">Select Division</InputLabel>
                                                <Select
                                                    labelId="demo-select-small-label"
                                                    id="demo-select-small"
                                                    name="division"
                                                    value={divisionId}
                                                    label="Select Division"
                                                    onChange={(e) => setDivisionId(e.target.value)}
                                                    fullWidth
                                                // required
                                                // errorMessages={['this field is required']}
                                                >
                                                    <MenuItem value={0}>All</MenuItem>
                                                    {divisions.map((item) => (
                                                        <MenuItem
                                                            key={item.id} value={item.id}>
                                                            {item.code}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                        <Grid item lg={4}>

                                            <FormControl sx={{ minWidth: 170 }} fullWidth>
                                                <InputLabel id="demo-select-small-label"> Select Year</InputLabel>
                                                <Select
                                                    labelId="demo-select-small-label"
                                                    id="demo-select-small"
                                                    name="year"
                                                    value={year}
                                                    label="Select Year"
                                                    onChange={(e) => setYear(e.target.value)}
                                                    fullWidth
                                                // required
                                                // errorMessages={['this field is required']}
                                                >
                                                    <MenuItem value="2024">2024</MenuItem>
                                                    <MenuItem value="2025">2025</MenuItem>
                                                </Select>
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
        </>
    );
};

export default OverallMonthlyPerformanceReport;
