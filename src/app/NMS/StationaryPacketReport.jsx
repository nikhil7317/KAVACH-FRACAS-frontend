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
  Typography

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
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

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
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
  // overflow: 'hidden',
  borderRadius: '8px',
  '& thead th': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    position: 'sticky',
    top: 0,
    zIndex: 1,
    fontSize: '14px'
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


const StationaryPacketReport = () => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
  const [data, setData] = useState([]);
  const [tableLoading, setTableLoading] = useState(true);
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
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
        .get('/stationaryPacket/latest100', {
          params: {
            fromDate,
            toDate,
            page,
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
          fromDate,
          toDate,
          page,
          size: 1000, // Fetch 1000 rows per page
          searchQuery: searchQuery,
        },
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json',
        },
      });

      const data = response?.data?.data || [];
      allData.push(...data);

      // console.log('Total Content:', response?.data?.data);
      // console.log('Total Pages:', response?.data?.data?.page?.totalPages);
      // console.log('Total Elements:', response?.data?.data?.page?.totalElements);

      totalPages = response?.data?.data?.page?.totalPages || 1; // Update totalPages from the response
      currentPage += 1; // Move to the next page
    }

    return allData;
  };


  const exportToExcel = () => {
    let today = new Date();

    // Custom date format: YYYY/dd/mm HH:mm:ss
    let date = today.getFullYear() + '/' +
      ('0' + today.getDate()).slice(-2) + '/' +
      ('0' + (today.getMonth() + 1)).slice(-2) + ' ' +
      ('0' + today.getHours()).slice(-2) + ':' +
      ('0' + today.getMinutes()).slice(-2) + ':' +
      ('0' + today.getSeconds()).slice(-2);

    date = date.replace(/\//g, '-');

    const tableData = data.map((item, index) => [
      //  index + 1, // S.No.
      'Live',//Status
      item?.at_date,
      item?.station?.division?.zone?.code,
      item?.station?.division?.code,
      item?.station?.code,
      item?.srcIp,
      item?.srcPort,
      "3.2"//locoVersion
    ]);

    const dataToExport = [
      // Include the table header data
      [
        //  'S.No.',
        'Status',
        'Time',
        'Zone',
        'Division',
        'Station',
        'Kavach IP',
        'Port',
        'Kavach Version',
      ],
      ...tableData

    ];

    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    const customer_name = sessionData.name;

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, `${customer_name} - Stationary Packet Report ${date}.xlsx`);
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


  return (

    <Container>

      <SimpleCard>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0%' }}>
            <h4>Station Live Status</h4>

            <Box sx={{ display: 'flex', alignItems: 'center', gap:1 }}>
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

              {/* <Tooltip title="Filter">
                <IconButton className="button" aria-label="Filter" color="warning" onClick={handleFilterClick}>
                  <Icon>filter_list</Icon>
                </IconButton>
              </Tooltip> */}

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
                maxHeight: 600, // Set fixed height for the table
                overflow: "auto", // Enable scrollbars
              }}>
              <StyledTable>
                <TableHead>
                  <TableRow>
                    <TableCell align="center" >S.No</TableCell>
                    <TableCell align="center" >Status</TableCell>
                    <TableCell align="center" >Time</TableCell>
                    <TableCell align="center" >Zone</TableCell>
                    <TableCell align="center" >Division</TableCell>
                    <TableCell align="center" >Station</TableCell>
                    <TableCell align="center" >Kavach IP</TableCell>
                    <TableCell align="center" >Port</TableCell>
                    <TableCell align="center" >Kavach Version</TableCell>
                  </TableRow>
                </TableHead>
                
                <TableBody>
                  {tableLoading ? (
                    <TableRow>
                      <TableCell colSpan={12} align="center">
                        <CircularProgress />
                      </TableCell>
                    </TableRow>
                  ) : filteredData && filteredData.length > 0 ? (
                    filteredData
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) // Apply pagination
                      .map((row, index) => (
                        <TableRow key={index}>
                          <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                          <TableCell align="center">
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                              <FiberManualRecordIcon
                                sx={{
                                  color: '#4CAF50',
                                  fontSize: 12,
                                  animation: 'pulse 1.5s infinite'
                                }}
                              />
                              <Typography>Live</Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="center">{row.at_date}</TableCell>
                          <TableCell align="center">{row.station?.division?.zone?.code}</TableCell>
                          <TableCell align="center">{row.station?.division?.code}</TableCell>
                          <TableCell align="center">{row.station?.code}</TableCell>
                          <TableCell align="center">{row.srcIp}</TableCell>
                          <TableCell align="center">{row.srcPort}</TableCell>
                          <TableCell align="center">{"3.2"}</TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell align="center" colSpan={10}>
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
              count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
              // count={totalRecords}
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

export default StationaryPacketReport;
