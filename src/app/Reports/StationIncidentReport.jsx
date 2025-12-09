import React, { useEffect, useState } from 'react';
import { SimpleCard } from 'app/components';
import {
  Box,
  CircularProgress,
  styled,
  TableCell,
  useTheme,
  TableRow,
  TableHead,
  Table,
  TableBody,
  Button,
  Icon,
  DialogActions,
  DialogTitle,
  Dialog,
  DialogContent,
  TableContainer, Paper,
  Stack,
  Tooltip,
  Card,
  CardContent,
  Grid,
  Autocomplete,
  FormControl
} from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import { ToastContainer, toast } from 'react-toastify';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for toast notifications
import { DataGrid } from '@mui/x-data-grid';
import XLSX from 'xlsx';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs from 'dayjs';
import { LoadingButton } from '@mui/lab';
import { Span } from 'app/components/Typography';
import { useNavigate } from 'react-router-dom';

const Container = styled('div')(({ theme }) => ({
  // margin: '30px',
  marginLeft: '30px',
  marginRight: '30px',
  marginTop: '20px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '5px',
    [theme.breakpoints.down('sm')]: { marginBottom: '10px' }
  }
}));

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
    // textAlign: 'center',
  },
  '& tbody tr:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '& tbody tr:hover': {
    backgroundColor: theme.palette.action.focus,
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

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));


const LocoRepeatedIncidents = () => {

  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openForm, setOpenForm] = useState(false); // Manage form visibility

  const [data, setData] = useState([]);

  const open = Boolean(anchorEl);
  const [filteredData, setFilteredData] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const sessionData = localStorage.getItem('token');
  const [totalRecords, setTotalRecords] = useState(0);
  const [tableLoading, setTableLoading] = useState(true);
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  //const [fromDate, setFromDate] = useState(dayjs().startOf('year').format('YYYY-MM-DD'));
  const [fromDate, setFromDate] = useState(() => {
    const currentDate = new Date();
    const firstDateOfMonth = new Date(Date.UTC(
      currentDate.getUTCFullYear(),
      (currentDate.getUTCMonth() - 2),
      1, // First day of the month
      0, 0, 0 // Set time to 00:00:00
    ));
    return firstDateOfMonth;
  });
  const [toDate, setToDate] = useState(dayjs().format('YYYY-MM-DD'));

  const [zone, setZone] = useState({ id: 0, code: "ALL" });
  const [zoneList, setZoneList] = useState({ id: 0, code: "ALL" });
  const [zoneId, setZoneId] = useState(null);

  const [division, setDivision] = useState({ id: 0, code: "ALL" });
  const [divisionList, setDivisionList] = useState({ id: 0, code: "ALL" });
  const [divisionId, setDivisionId] = useState(null);

  const [station, setStation] = useState({ id: 0, code: "ALL" });
  const [stationList, setStationList] = useState({ id: 0, code: "ALL" });
  const [stationId, setStationId] = useState(null);

  const [loco, setLoco] = useState({ id: 0, locoNo: "ALL" });
  const [locoList, setLocoList] = useState({ id: 0, locoNo: "ALL" });
  const [locoId, setLocoId] = useState(null);
const navigate = useNavigate();

  

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getLocoRepeatedData();
    fetchDivision();
    fetchStation();
    fetchLoco();
    fetchZone();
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


  async function getLocoRepeatedData() {
    try {
      axios
        .get('/report/getStationBasedRepeatedIncidentsReport', {
          params: {
            fromDate,
            toDate,
            zoneId,
            divisionId,
            stationId,
            locoId,
            page: page,
            size: rowsPerPage,
          },
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          }
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            console.log('LocoRepeated API call successful:', response_data);
            setData(response_data.content);
            setFilteredData(response_data.content);
            setTableLoading(false);
            setLoading(false);
            setTotalRecords(response_data.page.totalElements);
          }
        })
        .catch((error) => {
          setTableLoading(false);
          setLoading(false);
          // Handle error
          console.error('LocoRepeated API call failed:', error);
          if (error.response) {
            console.error('LocoRepeated Error data:', error.response.data);
            console.error('LocoRepeated Error status:', error.response.status);
            console.error('LocoRepeated Error headers:', error.response.headers);
          } else if (error.request) {
            console.error('LocoRepeated No response received:', error.request);
          } else {
            console.error('LocoRepeated Error message:', error.message);
          }
        });

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getLocoRepeatedData();
  }, [page, rowsPerPage]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    // setPage(0);
  };

  const handleFilterClick = () => {
    setIncidentFilter(true);
  };

  const handleDateFrom = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFromDate(formattedDate);
  };

  const handleDateTo = (newDate) => {
    // Formatting the date to DD-MM-YYYY
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setToDate(formattedDate);
  };

  useEffect(() => {

    const lowercasedSearchTerm = searchQuery.toLowerCase();
    const filteredData = data.filter(item => {
      // Adjust this logic to match all searchable columns
      return Object.values(item).some(
        value => value && value.toString().toLowerCase().includes(lowercasedSearchTerm)
      );
    });
    setFilteredData(filteredData);
    //setPage(0);
  }, [searchQuery, data]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const fetchAllPages = async () => {
    const allData = [];
    let currentPage = 0;
    let totalPages = 1;

    const url = `/report/getStationBasedRepeatedIncidentsReport`;

    while (currentPage < totalPages) {
      const response = await axios.get(url, {
        params: {
          fromDate,
          toDate,
          zoneId,
          divisionId,
          stationId,
          locoId,
          size: 1000, // Fetch 1000 rows per page
          searchQuery: searchQuery,
        },
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json',
        },
      });

      const data = response?.data?.data?.content || [];
      allData.push(...data);

      // console.log('Total Content:', response?.data?.data);
      // console.log('Total Pages:', response?.data?.data?.page?.totalPages);
      // console.log('Total Elements:', response?.data?.data?.page?.totalElements);

      totalPages = response?.data?.data?.page?.totalPages || 1; // Update totalPages from the response
      currentPage += 1; // Move to the next page
    }

    return allData;
  };

  const exportToExcel = async () => {
    setExcelDownloadLoading(true);
    try{

  
    let today = new Date();

    // Custom date format: YYYY/dd/mm HH:mm:ss
    let date = today.getFullYear() + '/' +
      ('0' + today.getDate()).slice(-2) + '/' +
      ('0' + (today.getMonth() + 1)).slice(-2) + ' ' +
      ('0' + today.getHours()).slice(-2) + ':' +
      ('0' + today.getMinutes()).slice(-2) + ':' +
      ('0' + today.getSeconds()).slice(-2);

    date = date.replace(/\//g, '-');
    const allData = await fetchAllPages();

    const tableData = allData.map((item, index) => [
      index + 1, // S.No.
      item.zoneCode,
      item.divisionCode,
      item.stnCode,
      item.stcasOem,
      // item.locoNo,
      // item.ltcasOem,
      item.issueCategory,
      item.rootCause,
      item.subCategory,
      item.cases,
    ]);

    const dataToExport = [
      // Include the table header data
      [
        'SNo',
        'Zone',
        'Division',
        'Station',
        'Kavach Station OEM',
        // 'Loco',
        // 'Kavach Loco OEM',
        'Issue',
        'Failure Category',
        'Sub Category',
        'No. of cases'
      ],
      ...tableData
    ];

    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    const customer_name = sessionData.name;

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);

    //Styling

    // Calculate maximum column width for all columns
    const columnWidths = dataToExport[0].map((_, colIndex) => {
      if (colIndex === 12 || colIndex === 17 || colIndex === 22 || colIndex === 23) {
        // Fix column index 12 to a specific width
        return 50; // Width in characters (wch units; approximately maps to pixel width)
      }
      // Dynamically calculate widths for other columns
      return Math.max(
        ...dataToExport.map(row => (row[colIndex] ? row[colIndex].toString().length : 0))
      );
    });

    // Set the column widths
    ws['!cols'] = columnWidths.map(width => ({ wch: width + 2 })); // Add padding to calculated widths

    // Enable wrapping for column 12
    const range = XLSX.utils.decode_range(ws['!ref']); // Get worksheet range
    for (let row = range.s.r; row <= range.e.r; row++) {
      var cellAddress = XLSX.utils.encode_cell({ r: row, c: 12 }); // Column 12
      if (ws[cellAddress]) {
        ws[cellAddress].s = {
          alignment: { wrapText: true }, // Enable wrapping
        };
      }
      var cellAddress = XLSX.utils.encode_cell({ r: row, c: 17 }); // Column 12
      if (ws[cellAddress]) {
        ws[cellAddress].s = {
          alignment: { wrapText: true }, // Enable wrapping
        };
      }
      var cellAddress = XLSX.utils.encode_cell({ r: row, c: 22 }); // Column 12
      if (ws[cellAddress]) {
        ws[cellAddress].s = {
          alignment: { wrapText: true }, // Enable wrapping
        };
      }
      var cellAddress = XLSX.utils.encode_cell({ r: row, c: 23 }); // Column 12
      if (ws[cellAddress]) {
        ws[cellAddress].s = {
          alignment: { wrapText: true }, // Enable wrapping
        };
      }
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, `Station Based Incident List ${date}.xlsx`);

  } catch (error) {
    setExcelDownloadLoading(false);
    console.error('Error exporting data:', error);
  } finally {
    setExcelDownloadLoading(false);
  }
};

const handleFilterSubmit = async (event) => {
  setLoading(true);
  setTableLoading(true);
  setIncidentFilter(false);
  getLocoRepeatedData();
  setPage(0);
  
};

const handleFilterClose = () => {
  setIncidentFilter(false);
};

const handleFromDateChange = (newDate) => {
  const formattedDate = dayjs(newDate).format('YYYY-MM-DDTHH:mm');
  setFromDate(formattedDate);
  if (toDate && dayjs(newDate).isAfter(toDate)) {
    setToDate(null);  // Reset To Date if it's before From Date
  }
};

const handleToDateChange = (newDate) => {
  const formattedDate = dayjs(newDate).format('YYYY-MM-DDTHH:mm');
  setToDate(formattedDate);
};

const handleDivisionChange = async (event, newValue) => {

  // console.log(newValue)
  if (newValue === null) {
    // Clear the selected value
    setDivision(null);
    setDivisionId(null)
  } else {
    setDivision(newValue);
    setDivisionId(newValue.id)
  }
};

const handleAnalysisOpen = (row) => {
  const payload = {
    issueCategory: row.issueCategory,
    possibleRootCause: row.rootCause,
    rootCauseSubCategory: row.subCategory,
    divisionId: row.divisionId,
    stationId: row.stnId,
  };
   navigate("/analysisreport", {
    state: payload,
  });
};

const fetchDivision = async () => {
  try {

    const token = serviceToken;
    const response = await axios.get('/division/', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
    );

    setDivisionList(response.data.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

const handleStationChange = async (event, newValue) => {

  // console.log(newValue)
  if (newValue === null) {
    // Clear the selected value
    setStation(null);
    setStationId(null)
  } else {
    setStation(newValue);
    setStationId(newValue.id)
  }
};

const fetchStation = async () => {
  try {

    const token = serviceToken;
    const response = await axios.get('/station/', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
    );

    setStationList(response.data.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

const handleLocoChange = async (event, newValue) => {

  // console.log(newValue)
  if (newValue === null) {
    // Clear the selected value
    setLoco(null);
    setLocoId(null)
  } else {
    setLoco(newValue);
    setLocoId(newValue.id)
  }
};

const fetchLoco = async () => {
  try {

    const token = serviceToken;
    const response = await axios.get('/loco/', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
    );

    setLocoList(response.data.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

const handleZoneChange = async (event, newValue) => {

  // console.log(newValue)
  if (newValue === null) {
    // Clear the selected value
    setZone(null);
    setZoneId(null)
  } else {
    setZone(newValue);
    setZoneId(newValue.id)
  }
};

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

    setZoneList(response.data.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}


return (
  <Container>

    <SimpleCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h4>Station Based Repeated Incident Report</h4>

        <Box sx={{ display: 'flex', alignItems: 'center' , gap: 1}}>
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

          <input type="search" className='form-control' placeholder='Search' value={searchQuery} onChange={handleSearch} style={{ width: '200px', marginLeft: '10px' }} />
        </Box>
      </Box>

      <Box width="100%">
        <Box width="100%" minHeight="50vh" >
          <TableContainer component={Paper}
            sx={{
              borderTop: '2px solid wheat',
              maxHeight: 600, // Set fixed height for the table
              minHeight: '50vh',
              overflow: "auto", // Enable scrollbars
            }}>
            <StyledTable>
              <TableHead>
                <TableRow>
                  <TableCell align="center" width="30">SNo</TableCell>
                  <TableCell align="center" width="80">Zone</TableCell>
                  <TableCell align="center" width="80">Division</TableCell>
                  <TableCell align="center" width="100">Station</TableCell>
                  <TableCell align="center" width="200">Kavach Station OEM</TableCell>
                  {/* <TableCell align="center" width="50">Loco</TableCell>
                  <TableCell align="center" width="80">Kavach Loco OEM</TableCell> */}
                  <TableCell align="center" width="150">Issue</TableCell>
                  <TableCell align="center" width="150">Failure Category</TableCell>
                  <TableCell align="center" width="150">Sub Category</TableCell>
                  <TableCell align="center" width="100">No. of cases</TableCell>
                </TableRow>
              </TableHead>
              <TableBody height="auto">
                {tableLoading ? (

                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>

                ) : filteredData && filteredData.length > 0 ? (
                  filteredData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                      <TableCell align="center">{row.zoneCode}</TableCell>
                      <TableCell align="center">{row.divisionCode}</TableCell>
                      <TableCell align="center">{row.stnCode}</TableCell>
                      <TableCell align="center">{row.stcasOem}</TableCell>
                      {/* <TableCell align="center">{row.locoNo}</TableCell>
                      <TableCell align="center">{row.ltcasOem}</TableCell> */}
                      <TableCell align="center">{row.issueCategory}</TableCell>
                      <TableCell align="center">{row.rootCause}</TableCell>
                      <TableCell align="center">{row.subCategory}</TableCell>
                      <TableCell align="center" sx={{cursor: "pointer" }}><Small bgcolor={bgPrimary}  onClick={() => handleAnalysisOpen(row)}>{row.cases}</Small></TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell align="center" colSpan={9}>
                      No data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </StyledTable>
          </TableContainer>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
        <CustomTablePagination
          rowsPerPageOptions={[10, 25, 50, 100]}
          colSpan={3}
          count={totalRecords}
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
                <Grid item lg={4}>
                  <Autocomplete
                    id="zone-autocomplete"
                     options={Array.isArray(zoneList) ? zoneList : []}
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
                    options={Array.isArray(divisionList) ? divisionList : []}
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
                </Grid>
                <Grid item lg={4}>
                  <Autocomplete
                    id="station-autocomplete"
                     options={Array.isArray(stationList) ? stationList : []}
                    getOptionLabel={(option) => option.code}
                    value={station || null} // Ensure station is not undefined
                    onChange={handleStationChange}
                    renderInput={(params) => (
                      <TextField_6
                        {...params}
                        label="Select Station"
                        variant="outlined"
                        fullWidth
                      />
                    )}
                  />
                </Grid>
                <Grid item lg={4}>
                  <Autocomplete
                    id="loco-autocomplete"
                     options={Array.isArray(locoList) ? locoList : []}
                    getOptionLabel={(option) => option.locoNo}
                    value={loco || null} // Ensure loco is not undefined
                    onChange={handleLocoChange}
                    renderInput={(params) => (
                      <TextField_6
                        {...params}
                        label="Select Loco"
                        variant="outlined"
                        fullWidth
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={4}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        label="Start Date"
                        renderInput={(props) => <TextField_6 {...props} required />}
                        value={fromDate ? dayjs(fromDate) : null}
                        onChange={handleDateFrom}
                        name="fromDate"
                        format="DD-MM-YYYY"
                      />
                    </LocalizationProvider>
                  </FormControl>
                </Grid>
                <Grid item xs={4}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        label="End Date"
                        renderInput={(props) => <TextField_6 {...props} required />}
                        value={toDate ? dayjs(toDate) : null}
                        onChange={handleDateTo}
                        name="toDate"
                        format="DD-MM-YYYY"
                      // inputFormat="DD-MM-YYYY" // Ensures the DatePicker displays the date in DD-MM-YYYY format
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
)
}


export default LocoRepeatedIncidents;
