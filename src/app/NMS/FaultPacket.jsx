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
  // TablePagination,
  TableContainer,
  Paper,
  TableRow,
  IconButton,
  CircularProgress,
  Grid,
  Card,
  useTheme,
  Button

} from '@mui/material';
import { SimpleCard } from 'app/components';

import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import XLSX from 'xlsx';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import axios from 'axios.js';
import * as echarts from 'echarts';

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
    zIndex: 2,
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

const CardWrapper = styled(Card)(({ color }) => ({
  background: color,
  position: 'relative',
  color: '#fff',
  padding: '16px',
  '&:hover img': {
    opacity: 1,
    transform: 'scale(1.4)',
  },
}));

const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center'
}));

const H3 = styled('h7')(({ textcolor }) => ({
  margin: 0,
  color: textcolor,
  fontWeight: '500',
  marginLeft: '12px'
}));

const H1 = styled('h7')(({ theme }) => ({
  margin: 0,
  flexGrow: 1,
  fontWeight: '400',
  color: theme.palette.text.secondary
}));

const Span = styled('span')(({ textcolor }) => ({
  fontSize: '15px',
  color: textcolor,
  marginLeft: '4px',
  // fontWeight: '500'
}));

const Small = styled('small')(({ bgcolor }) => ({
  width: 50,
  height: 15,
  fontSize: 14,
  color: '#fff',
  padding: '1px 5px',
  borderRadius: '4px',
  overflow: 'hidden',
  background: bgcolor,
  boxShadow: '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)',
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


const FaultPacket = () => {

  const getFormattedDateTime = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0'); // Ensure two digits
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0'); // Ensure two digits
    const minutes = String(now.getMinutes()).padStart(2, '0'); // Ensure two digits
    const seconds = String(now.getSeconds()).padStart(2, '0'); // Ensure two digits

    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
  };

  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
  const [data, setData] = useState([]);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const [cardData, setCardData] = useState([]);
  const [currentDateTime, setCurrentDateTime] = useState(getFormattedDateTime());


  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const exportToExcel = () => {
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

      const tableData = data.map((item, index) => [
        index + 1, // S.No.
        item.date,
        item.time,
        'SCR',
        'HYB',
        item.station_name||item.tcas_subsys_id,
        '1',
        '3.2',
        item?.firm,
        item.tcas_subsys_type===17 ? 'Stationary TCAS':item.tcas_subsys_type===34 ? 'Loco TCAS':item.tcas_subsys_type==='-',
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

      XLSX.writeFile(wb, `Fault Packet Live ${date}.xlsx`);

    } catch (error) {
      setExcelDownloadLoading(false);
      console.error('Error exporting data:', error);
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

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getFaultPacket();
    getFaultCounts();
  };

  async function getFaultPacket() {
    try {
      axios
        .get('/faultPacket/view/', {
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
            setTableLoading(false);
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
    const intervalId = setInterval(() => {

      setCurrentDateTime(getFormattedDateTime());

      getFaultPacket();
      getFaultCounts();
    }, 10000); // 10,000 ms = 10 seconds

    // Cleanup the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);

 async function getFaultCounts() {
  try {
    const response = await axios.get('/faultPacket/getFaultCodeCountsByTime', {
      headers: {
        'Authorization': `Bearer ${serviceToken}`,
        'Content-Type': 'application/json',
      },
    });

    console.log('fault data', response.data.data)
    if (response.status === 200) {
      const response_data = response?.data?.data;
      setCardData(response_data);
    }
  } catch (error) {
    console.error('FaultPacketData API call failed:', error);
    if (error.response) {
      console.error('FaultPacketData Error data:', error.response.data);
      console.error('FaultPacketData Error status:', error.response.status);
      console.error('FaultPacketData Error headers:', error.response.headers);
    } else if (error.request) {
      console.error('FaultPacketData No response received:', error.request);
    } else {
      console.error('FaultPacketData Error message:', error.message);
    }
  }
}




  return (

    <Container>

      <Grid container spacing={2}>

        <Grid item container lg={12} md={12} sm={12} xs={12} justifyContent="space-between" alignItems="center">
          <Grid item>
            <Title>Major Fault</Title>
            <SubTitle>Last 30 min</SubTitle>
          </Grid>

          <Grid item>
            <SubTitle>Last fetched at: <Span sx={{ color: "black" }}>{currentDateTime}</Span></SubTitle>
          </Grid>
        </Grid>


        {cardData.map((item) => (
          <Grid item xs={12} md={4} key={item.code}>
            <CardWrapper elevation={3} sx={{ backgroundColor: '#fff' }}>
              <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <H1 sx={{ marginLeft: 0, color: "black" }}><Span>Fault Message:</Span> <Small bgcolor={bgSecondaryDark}>{item.msg}</Small></H1>
              </ContentBox>
              <ContentBox sx={{ pt: 2 }} style={{ paddingTop: 0 }}>
                <H1 style={{ color: 'black' }}><Span>Fault Code:</Span> {item.code}</H1>
                <H1 style={{ color: 'black' }}><Span>Fault Count:</Span> <Small bgcolor={item.count > 100 ? bgError : bgSecondary}>{item.count}</Small></H1>
              </ContentBox>
            </CardWrapper>
          </Grid>
        ))}

      </Grid>

      <br />

      <SimpleCard>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0%' }}>
            <h4>NMS Fault Packet</h4>

            <Box sx={{ display: 'flex', alignItems: 'center' }}>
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
                      <TableCell colSpan={19} align="center">
                        <CircularProgress />
                      </TableCell>
                    </TableRow>

                  ) : filteredData && filteredData.length > 0 ? (
                    filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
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
                        {/* <TableCell align="center">{row.total_fault_code || "-"}</TableCell>
                        <TableCell align="center">{row.crc || "-"}</TableCell>
                        <TableCell align="center">{row.start_frame || "-"}</TableCell>
                        <TableCell align="center">{row.msg_length || "-"}</TableCell>
                        <TableCell align="center">{row.msg_type || "-"}</TableCell> */}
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
          {/* <TablePagination
            sx={{ px: 2 }}
            page={page}
            component="div"
            rowsPerPage={rowsPerPage}
            count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
            onPageChange={handleChangePage}
            rowsPerPageOptions={[7, 25, 50, 100]}
            onRowsPerPageChange={handleChangeRowsPerPage}
            nextIconButtonProps={{ 'aria-label': 'Next Page' }}
            backIconButtonProps={{ 'aria-label': 'Previous Page' }}
          /> */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
            <CustomTablePagination
              rowsPerPageOptions={[10, 25, 50, 100]}
              colSpan={3}
              count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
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

    </Container>
  );
}

export default FaultPacket;
