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
  TableContainer, Paper,
  Button,
  InputLabel, Select, MenuItem,
  Switch,
  Stack,
  CircularProgress,
  Card,
  CardContent,
  Autocomplete,
  FormControl, Fab,
  Checkbox,
  TextField,

} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

import dayjs from 'dayjs';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { useState, useEffect, useCallback } from 'react';
import { Small, Span } from 'app/components/Typography';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import { SimpleCard } from 'app/components';
import { Grid } from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import { DateTimePicker, LocalizationProvider, MobileDatePicker, MobileTimePicker, TimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LoadingButton } from '@mui/lab';

import FilterListIcon from '@mui/icons-material/FilterList';
import { formatEpochDate } from 'app/utils/dateUtlis';
import { size } from 'lodash';
// import ReallocationLogs from '../customer/ReallocationLogs';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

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

// Add these width configurations
const columnWidths = {
  xs: {
    sNo: '40px',
    zone: '80px',
    division: '80px',
    station: '70px',
    stationOem: '100px',
    incidentTicket: '120px',
    category: '120px',
    locoNo: '80px',
    locoOem: '80px',
    locoType: '80px',
    locoVersion: '100px',
    date: '90px',
    time: '70px',
    briefDescription: '200px'
  },
  sm: {
    sNo: '50px',
    zone: '100px',
    division: '100px',
    station: '80px',
    stationOem: '120px',
    incidentTicket: '150px',
    category: '150px',
    locoNo: '100px',
    locoOem: '100px',
    locoType: '100px',
    locoVersion: '120px',
    date: '100px',
    time: '80px',
    briefDescription: '300px'
  },
  md: {
    sNo: '50px',
    zone: '120px',
    division: '120px',
    station: '100px',
    stationOem: '150px',
    incidentTicket: '180px',
    category: '180px',
    locoNo: '120px',
    locoOem: '120px',
    locoType: '120px',
    locoVersion: '150px',
    date: '120px',
    time: '100px',
    briefDescription: '400px'
  }
};

const NMMSIncidentTable = (props) => {

  // filters
  const [zone, setZone] = useState(null);
  const [zoneList, setZoneList] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [locoName, setLocoName] = useState('');
  const [divisionName, setDivisionName] = useState('');
  const [stationName, setStationName] = useState('');
  const [zoneName, setZoneName] = useState('');
  const [categoryName, setCategoryName] = useState('');
  // const [selectedRows, setSelectedRows] = useState([]);
  const [selectedRow, setSelectedRow] = useState([]);


  const [zones, setZones] = useState([]);
  const [zoneId, setZoneId] = useState(10);

  const [divisionList, setDivisionList] = useState([{ id: 0, code: "All" }]);
  const [division, setDivision] = useState({ id: 0, code: "All" });

  const [stationList, setStationList] = useState([{ id: 0, code: "All" }]);
  const [station, setStation] = useState({ id: 0, code: "All" });

  const [locoList, setLocoList] = useState([{ id: 0, locoNo: "All" }]);
  const [loco, setLoco] = useState({ id: 0, locoNo: "All" });

  const [categoryList, setCategoryList] = useState([{ id: 0, name: "All" }]);
  const [category, setCategory] = useState({ id: 0, name: "All" });
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);


  const handleCategoryChange = (event, newValue) => {
    var value = newValue;
    if (newValue != null) {
      setCategory(newValue);
    } else {
      setCategory({ id: 0, name: "All" });
    }
  };

  const handleLocoChange = (event, newValue) => {
    var value = newValue;
    if (newValue != null) {
      setLoco(newValue);
    } else {
      setLoco({ id: 0, locoNo: "All" });
    }
  };

  const handleStationChange = (event, newValue) => {
    var value = newValue;
    if (newValue != null) {
      setStation(newValue);
    } else {
      setStation({ id: 0, code: "All" });
    }
  };

  const handleDivisionChange = (event, newValue) => {
    var value = newValue
    if (newValue != null) {
      setDivision(newValue);
    } else {
      setDivision({ id: 0, code: "All" });
    }
  };

  // const handleCheckboxChange = (row) => {
  //   // If the same row is checked again, unselect it; otherwise, select the new row
  //   setSelectedRow((prev) => (prev?.id === row.id ? null : row));
  // };
  const handleRowSelect = (id, isChecked) => {
    
  };
  const handleSelectedAction = () => {
    console.log("Selected IDs:", selectedRow);
    // Your logic here (e.g., bulk assign, export, etc.)
  };
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const [fromDate, setFromDate] = useState(dayjs().startOf('day').add(1, 'second').format('YYYY-MM-DDTHH:mm:ss'));
  const [toDate, setToDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm:ss'));

  const handleFromDateChange = (newDateTime) => {
    if (newDateTime) {
      const formattedDateTime = dayjs(newDateTime).format('YYYY-MM-DDTHH:mm:ss');
      setFromDate(formattedDateTime);
      if (toDate && dayjs(newDateTime).isAfter(toDate)) {
        setToDate(null);  // Reset To Date if it's before From Date
      }
    }
  };

  const handleToDateChange = (newDateTime) => {
    if (newDateTime) {
      const formattedDateTime = dayjs(newDateTime).format('YYYY-MM-DDTHH:mm:ss');
      setToDate(formattedDateTime);
      if (fromDate && dayjs(newDateTime).isBefore(fromDate)) {
        setFromDate(null);  // Reset From Date if it's after To Date
      }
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
  const handleDialogClose = () => {
    setIsDialogOpen(false);
  };

  const handleConfirmationOpen = () => {
    setIsDialogOpen(true);
  };

  // const handleCheckboxChange = (id) => {
  //   setSelectedRows((prevSelectedRows) =>
  //     prevSelectedRows.includes(id)
  //       ? prevSelectedRows.filter((rowId) => rowId !== id) // Uncheck: Remove ID
  //       : [...prevSelectedRows, id] // Check: Add ID
  //   );
  // };

  const handleAssignClick = () => {
    setIsDialogOpen(true);
  };
  
// Export Data 
const exportToExcel = async () => {
  try {
    setExcelDownloadLoading(true);
    
    // Fetch all data without pagination
    const token = JSON.parse(localStorage.getItem('token')) || '';
    const response = await axios.get('/loco/getFilteredIncident', {
      params: {
        fromDate: fromDate,
        toDate: toDate,
        zoneId: zoneId,
        divisionId: division.id,
        stationId: station.id,
        locoId: loco.id,
        category: category.name,
        page: 0,  // First page
        size: totalElements,  // All records
        searchQuery: searchQuery
      },
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const allData = response?.data?.data?.content || [];
    
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const dataToExport = [
      // Include the table header data
      ['S.No.', 'Zone', 'Division', 'Station', 'Station OEM', 'Incident Ticket', 'Category', 'Loco No', 'Loco OEM', 'Loco Type', 'Loco Version', 'Date', 'Time', 'Brief Description'],
      // Include all data
      ...allData.map(({ id, incidentTicket, category, locoNo, locoOem, locoType, locoVersion, zoneCode, divisionCode, stnCode, stnOem, tripDate, incidentTime, briefDescription }, index) => [
        index + 1,
        zoneCode,
        divisionCode,
        stnCode,
        stnOem,
        incidentTicket,
        category,
        locoNo,
        locoOem,
        locoType,
        locoVersion,
        formatDate(tripDate),
        incidentTime,
        briefDescription
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'NMS Incidents ' + date + '.xlsx');
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    setExcelDownloadLoading(false);
  } finally {
    setExcelDownloadLoading(false);
  }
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

  // const handleFilterSubmit = async (event) => {

  //   setLoading(true);
  //   setTableLoading(true);
  //   setIncidentFilter(false);
  //   getNMMSIncidentList();

  // };



  // Handle filter submit
  const handleFilterSubmit = () => {
    getNMMSIncidentList();
    handleFilterClose(); // Close the dialog
    setPage(0);
  };

  const [incidentFilter, setIncidentFilter] = useState(false);

  const handleFilterClick = () => {
    setIncidentFilter(true);
  };

  const handleFilterClose = () => {
    setIncidentFilter(false);
  };


  //Pagination Variables

  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Call getFilteredIncidents only once after the page is loaded (on component mount)
  useEffect(() => {
    getNMMSIncidentList();
  }, [page, rowsPerPage, searchQuery]); // Empty array ensures the effect runs only once on mount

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

    // Set interval to call getNMMSIncidentList every 1 minute (60000ms)
    const interval = setInterval(() => {
      // getNMMSIncidentList();
    }, 60000);

    // Cleanup the interval when the component is unmounted
    return () => clearInterval(interval);
  }, [loadDataOnlyOnce]);
  const loadDataOnlyOnce = () => {
    getNMMSIncidentList();
  };

  const sessionData = JSON.parse(localStorage.getItem('sessionData'));

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  async function getNMMSIncidentList() {
    const token = JSON.parse(localStorage.getItem('token')) || '';


    var params = {
      fromDate: fromDate,
      toDate: toDate,
      zoneId: zoneId,
      divisionId: division.id,
      stationId: station.id,
      locoId: loco.id,
      category: category.name,
      page: page,
      size: rowsPerPage,
      searchQuery: searchQuery
    };

    try {
      const response = await axios.get('/loco/getFilteredIncident', {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const apiData = response?.data?.data?.content;
      if (Array.isArray(apiData)) {

        setData(apiData);
        setFilteredData(response?.data?.data?.content);
        var pageData = response?.data?.data?.page;
        setTotalElements(pageData.totalElements);
        setTotalPages(pageData.totalPages);
      } else {
        console.error('API did not return an array:', apiData);
        setFilteredData([]); // Ensure `data` is an array
        setTotalElements(0);
        setTotalPages(0);
      }
      setTableLoading(false);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setFilteredData([]); // Ensure `data` is an array
      setTotalElements(0);
      setTotalPages(0);
      setTableLoading(false);
      setLoading(false);
    }
  }

  // Helper function to format date as dd-mm-yyyy
  function formatDate(dateString) {
    const date = new Date(dateString); // Convert the string to a Date object
    const day = String(date.getDate()).padStart(2, '0'); // Add leading zero to day
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero to month (months are 0-based)
    const year = date.getFullYear(); // Get the year

    return `${day}-${month}-${year}`; // Return formatted date
  }

  const TextField_6 = styled(TextValidator)(() => ({
    width: '100%',
    marginBottom: '0px'
  }));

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
        setDivisionList([{ id: 0, code: "All" }, ...response.data.data]);
      } catch (error) {
        console.error('Error fetching sections:', error.message);
      }
    };

    fetchDivisions();

  }, []);

  useEffect(() => {

    const fetchStations = async () => {
      try {
        const response = await axios.get(`/station/getAllStationsByDivision/${division.id}`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });

        setStationList([{ id: 0, code: "All" }, ...response.data.data]);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchStations();

  }, [division.id]);

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchloco = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/loco/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        setLocoList([{ id: 0, locoNo: "All" }, ...response.data.data]);

      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchloco();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchIssueCategory = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/issueCategory/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        setCategoryList([
          { id: 0, name: "All" },
          ...response.data.data.filter(item =>
            !item.name.toLowerCase().includes('no issue') &&
            !item.name.toLowerCase().includes('trial')
          )
        ]);

      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchIssueCategory();
  }, []); // Empty dependency array to run effect only once when component mounts

  return (
    <>
      <Container>
        <SimpleCard>

          <Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', mb: 2 }}>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', mb: 2 }}>
                <h4 style={{ margin: 0 }}>NMS Generated Incidents</h4>
              </Box>

              {/* Right-aligned Box */}

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1 }}>
                <Tooltip title="Send to Report">
                  <Button
                    color="primary"
                    onClick={handleSelectedAction}
                    variant="outlined"
                    startIcon={<SendIcon />} // optional, see below
                    sx={{ textTransform: "none" }}
                  >
                    Send To Report
                  </Button>
                </Tooltip>

                <Tooltip title="Export to Excel">
                  <Button
                    color="primary"
                    onClick={exportToExcel}
                    variant="outlined"
                    startIcon={
                      excelDownloadLoading ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        <Icon>text_snippet</Icon>
                      )
                    }
                    sx={{ textTransform: "none" }}
                  >
                    Export
                  </Button>
                </Tooltip>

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

                <Tooltip title="Refresh">
                  <Button
                    color="primary"
                    type="submit"
                    sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
                    onClick={getNMMSIncidentList}
                  >
                    <Icon>refresh</Icon>
                  </Button>
                </Tooltip>

                <input
                  type="search"
                  className='form-control'
                  placeholder='Search'
                  value={searchQuery}
                  onChange={handleSearch}
                  style={{ width: '200px' }}
                />
              </Box>


            </Box>

          </Box>

          <Box width="100%">
            <Box width="100%" minHeight="50vh">
              <TableContainer component={Paper}
                sx={{
                  borderTop: '2px solid wheat',
                  minHeight: "50vh",
                  maxHeight: 500, // Set fixed height for the table
                  overflow: "auto", // Enable scrollbars
                  '& .MuiTable-root': {
                    tableLayout: 'fixed', // This ensures the columns respect their widths
                  }
                }}>
                <StyledTable>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: '50px',
                          minWidth: '50px'
                        }}
                      >
                        Select
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.sNo, sm: columnWidths.sm.sNo, md: columnWidths.md.sNo },
                          minWidth: columnWidths.xs.sNo
                        }}
                      >
                        S No.
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.zone, sm: columnWidths.sm.zone, md: columnWidths.md.zone },
                          minWidth: columnWidths.xs.zone
                        }}
                      >
                        Zone
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.division, sm: columnWidths.sm.division, md: columnWidths.md.division },
                          minWidth: columnWidths.xs.division
                        }}
                      >
                        Division
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.station, sm: columnWidths.sm.station, md: columnWidths.md.station },
                          minWidth: columnWidths.xs.station
                        }}
                      >
                        Station
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.stationOem, sm: columnWidths.sm.stationOem, md: columnWidths.md.stationOem },
                          minWidth: columnWidths.xs.stationOem
                        }}
                      >
                        Station OEM
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.incidentTicket, sm: columnWidths.sm.incidentTicket, md: columnWidths.md.incidentTicket },
                          minWidth: columnWidths.xs.incidentTicket
                        }}
                      >
                        Incident Ticket
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.category, sm: columnWidths.sm.category, md: columnWidths.md.category },
                          minWidth: columnWidths.xs.category
                        }}
                      >
                        Category
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.locoNo, sm: columnWidths.sm.locoNo, md: columnWidths.md.locoNo },
                          minWidth: columnWidths.xs.locoNo
                        }}
                      >
                        Loco No
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.locoOem, sm: columnWidths.sm.locoOem, md: columnWidths.md.locoOem },
                          minWidth: columnWidths.xs.locoOem
                        }}
                      >
                        Loco OEM
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.locoType, sm: columnWidths.sm.locoType, md: columnWidths.md.locoType },
                          minWidth: columnWidths.xs.locoType
                        }}
                      >
                        Loco Type
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.locoVersion, sm: columnWidths.sm.locoVersion, md: columnWidths.md.locoVersion },
                          minWidth: columnWidths.xs.locoVersion
                        }}
                      >
                        Loco Version
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.date, sm: columnWidths.sm.date, md: columnWidths.md.date },
                          minWidth: columnWidths.xs.date
                        }}
                      >
                        Date
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.time, sm: columnWidths.sm.time, md: columnWidths.md.time },
                          minWidth: columnWidths.xs.time
                        }}
                      >
                        Time
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          border: '1px solid black',
                          width: { xs: columnWidths.xs.briefDescription, sm: columnWidths.sm.briefDescription, md: columnWidths.md.briefDescription },
                          minWidth: columnWidths.xs.briefDescription
                        }}
                      >
                        Brief Description
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>

                    {tableLoading ? (

                      <TableRow>
                        <TableCell colSpan={14} align="center">
                          <CircularProgress />
                        </TableCell>
                      </TableRow>

                    ) : filteredData && filteredData.length > 0 ? (
                      filteredData.map(
                        ({ id, incidentTicket, category, locoNo, locoOem, locoType, locoVersion, zoneCode, divisionCode, stnCode, stnOem, tripDate, incidentTime, briefDescription }, index) => (
                          <TableRow key={id}>
                            {/* <TableCell align="center"> <Checkbox/></TableCell> */}
                            {/* <TableCell align="center">
                              <Checkbox
                              />
                            </TableCell> */}
                            <TableCell align="center" sx={{ border: '1px solid black' }}>
                              <Checkbox
                               onClick={(e) => handleRowSelect()}
                              />
                            </TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{page * rowsPerPage + index + 1}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{zoneCode}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{divisionCode}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{stnCode}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>

                              {stnOem ? (
                                <Small
                                  bgcolor="secondary.dark"
                                  sx={{ fontSize: '13px', padding: '3px 8px', borderRadius: '4px', color: 'white' }}
                                >
                                  {stnOem}
                                </Small>
                              ) : (
                                '' // Return nothing or a blank space when firm.name is empty
                              )}
                            </TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>
                              {incidentTicket ? (
                                <Small
                                  bgcolor="primary.main"
                                  sx={{ fontSize: '13px', padding: '3px 8px', borderRadius: '4px', color: 'white' }}
                                >{incidentTicket}
                                </Small>
                              ) : (
                                '' // Return nothing or a blank space when firm.name is empty
                              )}
                            </TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{category}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{locoNo}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>
                              {locoOem ? (
                                <Small
                                  bgcolor="error.main"
                                  sx={{ fontSize: '13px', padding: '3px 8px', borderRadius: '4px', color: 'white' }}
                                >
                                  {locoOem}
                                </Small>
                              ) : (
                                '' // Return nothing or a blank space when firm.name is empty
                              )}
                            </TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{locoType}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{locoVersion}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{formatDate(tripDate)}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{incidentTime}</TableCell>
                            <TableCell align="center" sx={{ border: '1px solid black' }}>{briefDescription}</TableCell>
                            {/* <TableCell align="center" style={{ position: 'sticky', right: 0, background: 'white', zIndex: 1 }}>
                          <IconButton>
                            <Tooltip title="View">
                              <RemoveRedEyeIcon sx={{ color: 'blue' }} />
                            </Tooltip>
                          </IconButton>
                        </TableCell> */}
                          </TableRow>
                        )
                      )
                    ) : (
                      <TableRow>
                        <TableCell align="center" colSpan={14}>
                          No data available
                        </TableCell>
                      </TableRow>
                    )}

                  </TableBody>
                </StyledTable>
              </TableContainer>
              {/* Dialog for NMMSIncidentForm */}
              <Dialog open={isDialogOpen} onClose={handleDialogClose} maxWidth="md" fullWidth>
                <DialogTitle>NMS Incidents Assignment</DialogTitle>
                <DialogContent>
                  <p>Incident Form</p>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleDialogClose} variant="contained" color="error">
                    Cancel
                  </Button>
                </DialogActions>
              </Dialog>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <CustomTablePagination
              rowsPerPageOptions={[10, 25, 50, 100]}
              colSpan={3}
              count={totalElements}
              rowsPerPage={rowsPerPage}
              page={page}
              slotProps={{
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

        <Dialog open={incidentFilter} aria-labelledby="form-dialog-title" maxWidth="md">

          <Box py="0px" />

          <DialogContent>
            <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
              <Card sx={{ mt: 2 }}>
                <CardContent>
                  <Grid container spacing={2}>
                    {/* <Grid item lg={4}>
                      <Autocomplete
                        id="zone-autocomplete"
                        options={zoneList}
                        getOptionLabel={(option) => option.code}
                        value={zone || null} // Ensure division is not undefined
                        onChange={handleZoneChange}
                        renderInput={(params) => (
                          <TextField_6
                            {...params}
                            label="Select Zone"
                            variant="outlined"
                            fullWidth
                          />
                        )}
                      />
                    </Grid>
                    <Grid item lg={4}>
                      <Autocomplete
                        id="division-autocomplete"
                        options={divisionList}
                        getOptionLabel={(option) => option.code}
                        value={division || null} // Ensure division is not undefined
                        onChange={handleDivisionChange}
                        renderInput={(params) => (
                          <TextField_6
                            {...params}
                            label="Select Division"
                            variant="outlined"
                            fullWidth
                          />
                        )}
                      />
                    </Grid> */}

                    <Grid item lg={6}>
                      <FormControl fullWidth>
                        <InputLabel>Zone</InputLabel>
                        <Select
                          value={zoneId}
                          onChange={(e) => {
                            const selectedZone = zones.find((zone) => zone.id === e.target.value);
                            setZoneId(selectedZone ? selectedZone.id : 0); // Store ID
                            setZoneName(selectedZone ? selectedZone.code : ''); // Store Name
                          }}
                          label="Zone"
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

                    <Grid item lg={6}>

                      <Autocomplete
                        options={divisionList}
                        getOptionLabel={(option) => option.code}
                        name="divisionId"
                        // value={division || null}
                        value={divisionList.find(option => option.id === division.id) || divisionList[0]}
                        isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                        onChange={handleDivisionChange}
                        // disabled={divisionDisable}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Division"
                            placeholder="Division"
                            variant="outlined"
                            fullWidth
                          />
                        )}
                      />
                    </Grid>

                    <Grid item lg={6} md={12} sm={12} xs={12}>
                      <Autocomplete
                        options={stationList}
                        getOptionLabel={(option) => option.code}
                        name="stationId"
                        value={stationList.find(option => option.id === station.id) || stationList[0]}
                        isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                        onChange={handleStationChange}
                        renderInput={(params) => (
                          <TextField {...params}
                            label="Station"
                            placeholder="Select Station"
                            variant="outlined"
                            fullWidth
                          />
                        )}
                      />
                    </Grid>

                    <Grid item lg={6}>
                      <Autocomplete
                        id="locoId"
                        options={locoList}
                        getOptionLabel={(option) => option.locoNo}
                        value={locoList.find(option => option.id === loco.id) || locoList[0]}
                        isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                        onChange={handleLocoChange}
                        renderInput={(params) => (
                          <TextField
                            label="Loco"
                            {...params}
                            fullWidth
                          />
                        )}
                      />
                    </Grid>

                    <Grid item lg={4}>
                      <Autocomplete
                        id="categoryId"
                        options={categoryList}
                        getOptionLabel={(option) => option.name}
                        value={categoryList.find(option => option.id === category.id) || categoryList[0]}
                        isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                        onChange={handleCategoryChange}
                        renderInput={(params) => (
                          <TextField
                            label="Category"
                            {...params}
                            fullWidth
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={4}>
                      <FormControl fullWidth>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DateTimePicker
                            label="From Date & Time"
                            value={fromDate ? dayjs(fromDate) : null}
                            onChange={handleFromDateChange}
                            format="DD-MM-YYYY HH:mm:ss"
                            maxDateTime={dayjs()}
                            slotProps={{
                              textField: {
                                required: true,
                                fullWidth: true
                              }
                            }}
                          />
                        </LocalizationProvider>
                      </FormControl>
                    </Grid>

                    <Grid item xs={4}>
                      <FormControl fullWidth>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DateTimePicker
                            label="To Date & Time"
                            value={toDate ? dayjs(toDate) : null}
                            onChange={handleToDateChange}
                            format="DD-MM-YYYY HH:mm:ss"
                            maxDateTime={dayjs()}
                            slotProps={{
                              textField: {
                                required: true,
                                fullWidth: true
                              }
                            }}
                          />
                        </LocalizationProvider>
                      </FormControl>
                    </Grid>

                    {/* <Grid item xs={4}>
                      <FormControl sx={{ minWidth: 170 }} fullWidth>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <MobileTimePicker
                            label="To"
                            renderInput={(props) => <TextField_6 {...props} required />}
                            value={toDate ? dayjs(toDate) : null}
                            onChange={handleToTimeChange}
                            format="HH:mm"
                            name="toTime"
                          />
                        </LocalizationProvider>
                      </FormControl>

                    </Grid> */}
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

export default NMMSIncidentTable;
