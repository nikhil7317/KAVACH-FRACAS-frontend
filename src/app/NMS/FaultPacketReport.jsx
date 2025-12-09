import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import {
  styled,
  Icon,
  Box,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  CircularProgress,
  Dialog,
  DialogContent,
  TableContainer,
  Paper,
  Card,
  CardContent,
  Grid,
  FormControl,
  Button,
  MenuItem, InputLabel, Select,
  Autocomplete,
  TextField
} from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { SimpleCard } from 'app/components';
import XLSX from 'xlsx';
import axios from 'axios.js';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import FilterListIcon from "@mui/icons-material/FilterList";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const StyledTable = styled(Table)(({ theme }) => ({
  whiteSpace: 'pre',
  borderRadius: '8px',
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  '& thead': {
    backgroundColor: theme.palette.primary.main,
    '& tr': {
      '& th': {
        paddingLeft: 8,
        paddingRight: 8,
        color: theme.palette.common.white,
        fontWeight: 'bold',
      },
    },
  },
  '& tbody': {
    '& tr': {
      transition: 'background-color 0.3s',
      '&:nth-of-type(even)': {
        backgroundColor: theme.palette.action.hover,
      },
      '&:hover': {
        backgroundColor: theme.palette.action.selected,
      },
      '& td': {
        paddingLeft: 8,
        paddingRight: 8,
      },
    },
  },
}));

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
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


const FaultPacketReport = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
  const [data, setData] = useState([]);
  const [divisionId, setDivisionId] = useState(0);
  const [zoneId, setZoneId] = useState(0);
  const [tableLoading, setTableLoading] = useState(true);
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [loading, setLoading] = useState(false);
  const [divisions, setDivisions] = useState([]);
  const [zones, setZones] = useState([]);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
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

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getFaultPacket();
  };

  async function getFaultPacket() {

    try {
      axios
        .get('/faultPacket/view/', {
          params: {
            zoneId,
            divisionId,
            fromDate,
            toDate,
            page: page,
            size: rowsPerPage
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
            // console.log('FaultPacket API call successful:', response_data);
            setData(response_data);
            setFilteredData(response_data);
            setTotalRecords(response.data.totalRecords);
            setTableLoading(false);
            setLoading(false);
          }
        })
        .catch((error) => {
          // Handle error
          console.error('FaultPacket API call failed:', error);
          if (error.response) {
            console.error('FaultPacket Error data:', error.response.data);
            console.error('FaultPacket Error status:', error.response.status);
            console.error('FaultPacket Error headers:', error.response.headers);
          } else if (error.request) {
            console.error('FaultPacket No response received:', error.request);
          } else {
            console.error('FaultPacket Error message:', error.message);
          }
        });

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getFaultPacket();
  }, [page, rowsPerPage]);

 const fetchAllPages = async () => {
  const allData = [];
  let currentPage = 0;
  let totalPages = 1;

  const url = `/faultPacket/view/`;

  while (currentPage < totalPages) {
    const response = await axios.get(url, {
      params: {
        zoneId,
        divisionId,
        fromDate,
        toDate,
        page: currentPage,
        size: 10000,
        searchQuery: searchQuery,
      },
      headers: {
        'Authorization': `Bearer ${serviceToken}`,
        'Content-Type': 'application/json',
      },
    });

    const data = response?.data?.data || [];
    allData.push(...data);

    totalPages = response?.data?.totalPages || 1; // Update totalPages from the response
    currentPage += 1; // Move to the next page
  }

  return allData;
};


 const exportToExcel = async () => {
  setExcelDownloadLoading(true);
  try {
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
      item.date,
      item.time,
      'SCR',
      'HYB',
      item.station_name || item.tcas_subsys_id,
      '1',
      '3.2',
      item?.firm,
      item.tcas_subsys_type === 17 ? 'Stationary TCAS' : item.tcas_subsys_type === 34 ? 'Loco TCAS' : item.tcas_subsys_type === '-',
      item.fault_code,
      item.fault_name,
      item.firm,
      item.total_fault_code,
      item.crc,
      item.start_frame,
      item.msg_length,
      item.msg_type,
    ]);

    const dataToExport = [
      // Include the table header data
      [
        'S.No.',
        'Date',
        'Time',
        'Zone',
        'Division',
        'Station',
        'NMS Id',
        'NMS Version',
        'NMS OEM',
        'Kavach Sub-System type',
        'Fault Code',
        'Fault Message',
        'Firm',
        'Total Fault Code',
        'CRC',
        'Start Frame',
        'Message Length',
        'Message Type',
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

    XLSX.writeFile(wb, `Fault Packet Report ${date}.xlsx`);

  } catch (error) {
    setExcelDownloadLoading(false);
    console.error('Error exporting data:', error);
  } finally {
    setExcelDownloadLoading(false);
  }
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
  }, [searchQuery, data]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };



  const handleFilterClick = () => {

    setIncidentFilter(true);
  };

  const handleFilterClose = () => {

    setIncidentFilter(false);
  };

  const handleFilterSubmit = async (event) => {

    setLoading(true);
    setTableLoading(true);
    setIncidentFilter(false);
    getFaultPacket();
  };

  const handleFromDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DDTHH:mm');
    setFromDate(formattedDate);

    if (newDate && dayjs(toDate).isBefore(newDate)) {
      setToDate(null);
    }
  };

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DDTHH:mm');
    setToDate(formattedDate);
  };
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

    const fetchDivisionByZone = async () => {
      try {

        const response = await axios.get(`/division/getAllDivisionByZone/${zoneId}`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });
        setDivisions(response.data.data);

        // setDivisionId(0); // Reset divisionId when zoneId changes

      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchDivisionByZone();
  }, [zoneId]);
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

    const fetchDivisionByZone = async () => {
      try {

        const response = await axios.get(`/division/getAllDivisionByZone/${zoneId}`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });
        setDivisions(response.data.data);

        // setDivisionId(0); // Reset divisionId when zoneId changes
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchDivisionByZone();
  }, [zoneId]);

  return (

    <Container>
      <SimpleCard>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0%' }}>
            <h4>NMS Fault Packet Report</h4>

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

          <br />
        </Box>

        <Box width="100%">
          <Box width="100%" minHeight="50vh">
            <TableContainer component={Paper}
              sx={{
                borderTop: '2px solid wheat',
                minHeight: '50vh',
                maxHeight: 600, 
                overflow: "auto", 
              }}>
              <StyledTable>
                <TableHead>
                  <TableRow>
                    <TableCell align="center" width="50">S.No</TableCell>
                    <TableCell align="center" width="100">Date</TableCell>
                    <TableCell align="center" width="80">Time</TableCell>
                    <TableCell align="center" width="70">Zone</TableCell>
                    <TableCell align="center" width="70">Division</TableCell>
                    <TableCell align="center" width="140">Station</TableCell>
                    <TableCell align="center" width="50">NMS Id</TableCell>
                    <TableCell align="center" width="70">NMS Version</TableCell>
                    <TableCell align="center" width="70">NMS OEM</TableCell>
                    <TableCell align="center" width="140">KAVACH Sub-System Type</TableCell>
                    <TableCell align="center" width="80">Fault Code</TableCell>
                    <TableCell align="center" width="200">Fault Message</TableCell>
                    <TableCell align="center" width="60">Firm</TableCell>
          
                  </TableRow>
                </TableHead>
                <TableBody height="auto">
                  {tableLoading ? (

                    <TableRow>
                      <TableCell colSpan={12} align="center">
                        <CircularProgress />
                      </TableCell>
                    </TableRow>

                  ) : filteredData && filteredData.length > 0 ? (
                    filteredData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                        <TableCell align="center">{row.date ? new Date(row.date).toLocaleDateString('en-GB') : "-"}</TableCell>
                        <TableCell align="center">{row.time || "-"}</TableCell>
                        <TableCell align="center">{"SCR"}</TableCell>
                        <TableCell align="center">{"HYB"}</TableCell>
                        <TableCell align="center">{row.station_name || row.tcas_subsys_id}</TableCell>
                        <TableCell align="center">{"1"}</TableCell>
                        <TableCell align="center">{"3.2"}</TableCell>
                        <TableCell align="center">{row.firm || "-"}</TableCell>
                        <TableCell align="center">
                          {row.tcas_subsys_type === 17
                            ? "Stationary TCAS"
                            : row.tcas_subsys_type === 34
                              ? "Loco TCAS"
                              : row.tcas_subsys_type || "-"}
                        </TableCell>
                        <TableCell align="center">{row.fault_code || "-"}</TableCell>
                        <TableCell align="center">{row.fault_name || "-"}</TableCell>
                        <TableCell align="center">{row.firm || "-"}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell align="center" colSpan={13}>
                        No data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </StyledTable>
            </TableContainer>
          </Box>
        
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <CustomTablePagination
              rowsPerPageOptions={[10, 25, 50, 100]}
              colSpan={3}
              // count={data && data.length > 0 ? data.length : 0}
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
        </Box>

      </SimpleCard>

      <Dialog open={incidentFilter} aria-labelledby="form-dialog-title" maxWidth="md">

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>
                  
                  <Grid item lg={6}>
                    <Autocomplete
                      options={[{ id: 0, code: "All" }, ...zones]} // Adding "All" option dynamically
                      getOptionLabel={(option) => option.code || ""}
                      value={zones.find((item) => item.id === zoneId) || { id: 0, code: "All" }}
                      onChange={(event, newValue) => {
                        setZoneId(newValue ? newValue.id : 0);
                      }}
                      disabled={zoneDisable}
                      renderInput={(params) => <TextField {...params} label="Select Zone" fullWidth />}
                    />
                  </Grid>
                  
                  <Grid item lg={6}>
                    <Autocomplete
                      options={[{ id: 0, code: "All" }, ...divisions]} // Adding "All" option dynamically
                      getOptionLabel={(option) => option.code || ""}
                      value={divisions.find((item) => item.id === divisionId) || { id: 0, code: "All" }}
                      onChange={(event, newValue) => {
                        setDivisionId(newValue ? newValue.id : 0);
                      }}
                      disabled={divisionDisable}
                      renderInput={(params) => <TextField {...params} label="Select Division" fullWidth />}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                          label="From Date"
                          renderInput={(props) => <TextField_6 {...props} required />}
                          value={fromDate ? dayjs(fromDate) : null}
                          onChange={handleFromDateChange}
                          name="fromDate"
                          format="DD-MM-YYYY HH:mm"
                          maxDate={dayjs()}
                          disableFuture
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  <Grid item xs={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                          label="To Date"
                          renderInput={(props) => <TextField_6 {...props} required />}
                          value={toDate ? dayjs(toDate) : null}
                          onChange={handleToDateChange}
                          name="toDate"
                          format="DD-MM-YYYY HH:mm"
                          minDate={fromDate ? dayjs(fromDate) : null}
                          maxDate={dayjs()}
                          disableFuture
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
                      <Button variant="contained" className="btn btn-primary" type="submit">
                        Submit
                      </Button>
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
}

export default FaultPacketReport;
