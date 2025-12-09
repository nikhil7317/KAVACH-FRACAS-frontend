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
  TablePagination,
  TableRow,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Stack,
  Fab,
  CircularProgress,
  Autocomplete,
  Paper
} from '@mui/material';
import dayjs from 'dayjs';

import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import CloseIcon from '@mui/icons-material/Close';
import TimelineIcon from '@mui/icons-material/Timeline';
import FilterListIcon from '@mui/icons-material/FilterList';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import NextPlanIcon from '@mui/icons-material/NextPlan';
import RedoIcon from '@mui/icons-material/Redo';
import { Span } from 'app/components/Typography';
import { useState, useEffect, useCallback } from 'react';
// import CustomerForm from './CustomerForm';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import { format } from 'date-fns'; // Import date-fns for date formatting
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
// import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import * as React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import './style.css';
import IncidentForm from './StationMaintenanceForm';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const StyledTable = styled(Table)(() => ({
  whiteSpace: 'pre',
  '& thead': {
    '& tr': { 
      '& th': { 
        paddingLeft: 10, 
        paddingRight: 10,
        border: '1px solid black', // Adds border to header cells
      } 
    },
  },
  '& tbody': {
    '& tr': { 
      '& td': { 
        paddingLeft: 10, 
        textTransform: 'none',
        border: '1px solid black', // Adds border to body cells
      } 
    },
    '& tr': {
      border: '1px solid black', // Adds border to each row
    }
  }
}));

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '80%',
  bgcolor: 'background.paper',
  borderRadius: '8px',
  boxShadow: 24,
  p: 4,
};

const StationMaintenanceTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [fromDate, setFromDate] = useState('2023-01-01');
  const [toDate, setToDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const exportToExcel = () => {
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

    const dataToExport = [
      // Include the table header data
      [
        'S.No.',
        'Check the 110V DC (Electric)/72V DC (Diesel) output from the MCB for the LOCO TCAS equipment with DMM. It should measure 110VDC (+20% to – 30% comes to 77V ~ 132V for Electric and 60V-86V for Diesel).',
        'Check the 110V DC for Electric/72V DC for Diesel output from the MCB for the TCAS Brake unit with DMM. It should measure 110V DC (+20% to – 30% comes to 77V ~ 132V for Electric and 60V-86V for Diesel).',
        'Check the 110V DC for Electric/72V DC for Diesel output from the MCB output in the MCB box.',
        'Switch-ON the MCB and check that MCB is not tripping.',
        'Check whether PWR LED on PPC1 & PPC2 is ON continuously indicating 24V DC supply is available',
        'Check whether all the Health LEDs (HLT) on both the PPC cards are blinking continuously indicating cards are healthy.',
        'Check whether RDAC LED on PPC1 (or) PPC2 cards is ON continuously indicating Radios are active.',
        'Check whether RDRT LED on PPC1 (or) PPC2 cards are blinking indicating radio packets are being transmitted and received.',
        'Check whether OBRT LED on PPC1 (or) PPC2 cards in ON indicating SM-OCIP is healthy.',
        'Check whether RGS LED is blinking continuously indicating GNSS fix is available.',
        'Check whether PWR LED on VC1, VC2 and VC3 cards are ON continuously indicating 24V DC supply is available.',
        'Check whether HLT1 LED & HLT2 LED LEDs on all three VC cards are blinking continuously indicating cards are healthy.',
        'Check whether PWR LED on VOTER1 and VOTER2 cards are ON continuously indicating 24V DC supply is available',
        'Check whether HLT1 LED & HLT2 LED LEDs on both Voter cards are blinking continuously indicating cards are healthy.',
        'Check whether BMS LED for VOTER1 or VOTER2 cards are ON continuously indicating which Voter card is active.',
        'Check whether ACC LED is blinking indicating CAN1 or CAN2 is active.',
        'Check whether PWR LED on IDL is ON continuously indicating 24VDC supply is available.',
        'Check whether HLT1 LED & HLT2 LED LEDs on IDL card are blinking continuously indicating the card is healthy.',
        'Check whether PWR LED LED on GSM card is ON continuously indicating 24V DC supply is available.',
        'Check whether HLT1 LED & HLT2 LED LEDs on GSM card are blinking continuously indicating the card is healthy.',
        'Check whether PWR LED LED on both CAB-INPUT cards are ON continuously indicating 24V DC supply is available.',
        'Check whether HLT LED on both CAB-INPUT cards are blinking continuously indicating cards are healthy.',
        'Check whether LED with label HEALTH-OK is blinking continuously indicating LP-OCIP is healthy.',
        'Check the message on the LCD display of the LP-OCIP indicating LCD is working.',
        'Check whether POWER LED on the two Radios are ON indicating power to the Radios is available.',
        'Check whether Rx & Tx LEDs on the Radio are blinking indicating the radio is receiving and transmitting data.',
        'Open the Speedometer Interface module lid and check whether D16 LED is ON continuously indicating 24V DC supply is available.',
        'Open the RFID Power supply module lid and check whether D17 LED is ON continuously indicating 12V DC supply is available for Reader to work.',
        'Swipe a tag on the RFID Reader and check whether LED on the Reader is blinking with Buzzer sound indicating Reader is working.',
        'Measure the reflected power of both the radio Tx and Rx antenna with the help of radio diagnostics software supplied by OEM. (For this the tool shall be connected to radio diagnostics port. The reflected power shall be less than 1.0.',
        'Check for cleanliness of RF connectors on LMR 400 and LMR 200 cables',
        'Maintenance Date',
        'Maintenance Type',
        'Done By',
        'Verified By'
      ],
      
    ];

    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    const customer_name = sessionData.name;

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, `${customer_name} - Kavach Station Maintenance Report ${date}.xlsx`);
  } catch (error){
    setExcelDownloadLoading(false);
  } finally {
    setExcelDownloadLoading(false);
  }
  };

 

  const handleFilterClick = () => {

    // setShowFilterCard(!showFilterCard);
    setIncidentFilter(true);
  };

  const handleFilterClose = () => {

    // setShowFilterCard(!showFilterCard);
    setIncidentFilter(false);
  };
 
  const handleFilterSubmit = async (event) => {

  }

  const handleFromDateChange = (newDate) => {
    // Formatting the date to YYYY-MM-DD
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFromDate(formattedDate);
    if (toDate && dayjs(newDate).isAfter(toDate)) {
      setToDate(null);  // Reset To Date if it's before From Date
    }
  };

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setToDate(formattedDate);
  };


  return (
    <>

      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: '0%', gap:1 }}>
         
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

          {/* <Button color="primary" variant="contained" type="submit" onClick={exportToPDF}>
            <Icon>picture_as_pdf</Icon>
            <Span sx={{ pl: 1, textTransform: 'capitalize' }}>PDF</Span>
          </Button> */}

          <Button color="primary" variant="contained" type="submit" sx={{ mx: 0.5 }} onClick={handleFilterClick}>
            <FilterListIcon />
            <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Filter</Span>
          </Button>

        </Box>
        <br />
      </Box>
      
      <Box width="100%">
        <Box width="100%" overflow="auto">
          <StyledTable>
            <TableHead>
              <TableRow>

                <TableCell align="left" width="60">S.No.</TableCell>
                <TableCell align="left"  width="150" sx={{wordBreak: 'break-word'}}>Maintenance Month</TableCell>
                <TableCell align="left"  width="150" sx={{wordBreak: 'break-word'}}>Maintenance Date</TableCell>
                <TableCell align="left"  width="150" sx={{wordBreak: 'break-word'}}>Maintenance Type</TableCell>
                <TableCell align="left"  width="150" sx={{wordBreak: 'break-word'}}>Done By</TableCell>
                <TableCell align="left"  width="150" sx={{wordBreak: 'break-word'}}>Verified By</TableCell>
                <TableCell align="left"  width="150" sx={{wordBreak: 'break-word'}}>Action</TableCell>

                {/* <TableCell align="left" width="60">S.No.</TableCell>
                <TableCell align="left" width="400" sx={{wordBreak: 'break-word'}}>Check the 110V DC (Electric)/72V DC (Diesel) output from the MCB for the LOCO TCAS equipment with DMM. It should measure 110VDC (+20% to – 30% comes to 77V ~ 132V for Electric and 60V-86V for Diesel).</TableCell>
                <TableCell align="left" width="400" sx={{wordBreak: 'break-word'}}>Check the 110V DC for Electric/72V DC for Diesel output from the MCB for the TCAS Brake unit with DMM. It should measure 110V DC (+20% to – 30% comes to 77V ~ 132V for Electric and 60V-86V for Diesel).</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check the 110V DC for Electric/72V DC for Diesel output from the MCB output in the MCB box.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Switch-ON the MCB and check that MCB is not tripping.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether PWR LED on PPC1 & PPC2 is ON continuously indicating 24V DC supply is available</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether all the Health LEDs (HLT) on both the PPC cards are blinking continuously indicating cards are healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether RDAC LED on PPC1 (or) PPC2 cards is ON continuously indicating Radios are active.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether RDRT LED on PPC1 (or) PPC2 cards are blinking indicating radio packets are being transmitted and received.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether OBRT LED on PPC1 (or) PPC2 cards in ON indicating SM-OCIP is healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether RGS LED is blinking continuously indicating GNSS fix is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether PWR LED on VC1, VC2 and VC3 cards are ON continuously indicating 24V DC supply is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether HLT1 LED & HLT2 LED LEDs on all three VC cards are blinking continuously indicating cards are healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether PWR LED on VOTER1 and VOTER2 cards are ON continuously indicating 24V DC supply is available</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether HLT1 LED & HLT2 LED LEDs on both Voter cards are blinking continuously indicating cards are healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether BMS LED for VOTER1 or VOTER2 cards are ON continuously indicating which Voter card is active.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether ACC LED is blinking indicating CAN1 or CAN2 is active.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether PWR LED on IDL is ON continuously indicating 24VDC supply is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether HLT1 LED & HLT2 LED LEDs on IDL card are blinking continuously indicating the card is healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether PWR LED LED on GSM card is ON continuously indicating 24V DC supply is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether HLT1 LED & HLT2 LED LEDs on GSM card are blinking continuously indicating the card is healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether PWR LED LED on both CAB-INPUT cards are ON continuously indicating 24V DC supply is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether HLT LED on both CAB-INPUT cards are blinking continuously indicating cards are healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether LED with label HEALTH-OK is blinking continuously indicating LP-OCIP is healthy.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check the message on the LCD display of the LP-OCIP indicating LCD is working.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether POWER LED on the two Radios are ON indicating power to the Radios is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Check whether Rx & Tx LEDs on the Radio are blinking indicating the radio is receiving and transmitting data.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Open the Speedometer Interface module lid and check whether D16 LED is ON continuously indicating 24V DC supply is available.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Open the RFID Power supply module lid and check whether D17 LED is ON continuously indicating 12V DC supply is available for Reader to work.</TableCell>
                <TableCell align="left" width="250" sx={{wordBreak: 'break-word'}}>Swipe a tag on the RFID Reader and check whether LED on the Reader is blinking with Buzzer sound indicating Reader is working.</TableCell>
                <TableCell align="left" width="400" sx={{wordBreak: 'break-word'}}>Measure the reflected power of both the radio Tx and Rx antenna with the help of radio diagnostics software supplied by OEM. (For this the tool shall be connected to radio diagnostics port. The reflected power shall be less than 1.0.</TableCell>
                <TableCell align="left" width="200" sx={{wordBreak: 'break-word'}}>Check for cleanliness of RF connectors on LMR 400 and LMR 200 cables</TableCell>
                <TableCell align="left" width="150" sx={{wordBreak: 'break-word'}}>Maintenance Date</TableCell>
                <TableCell align="left" width="150" sx={{wordBreak: 'break-word'}}>Maintenance Type</TableCell>
                <TableCell align="left" width="150" sx={{wordBreak: 'break-word'}}>Done By</TableCell>
                <TableCell align="left" width="150" sx={{wordBreak: 'break-word'}}>Verified By</TableCell> */}
              </TableRow>
            </TableHead>
            <TableBody height="200">
              {filteredData && filteredData.length > 0 ? (
                filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>{index + 1 + page * rowsPerPage}</TableCell>
                    <TableCell>{row.incidentTagNo}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell align="center" colSpan={7}>
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </StyledTable>
        </Box>
        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ 'aria-label': 'Next Page' }}
          backIconButtonProps={{ 'aria-label': 'Previous Page' }}
        />
      </Box>

      <Dialog open={incidentFilter} aria-labelledby="form-dialog-title" maxWidth="md">

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>
                  {/* <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="division-label">Select Division</InputLabel>
                      <Select
                        labelId="division-label"
                        id="divisionId"
                        //value={divisionId}
                        //onChange={(e) => setDivisionId(e.target.value)}
                        label="Select Division"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid> */}
          
                  <Grid item xs={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="From Date"
                          renderInput={(props) => <TextField_6 {...props} required />}
                          value={fromDate ? dayjs(fromDate) : null}
                          onChange={handleFromDateChange}
                          name="fromDate"
                          format="DD-MM-YYYY"
                          maxDate={dayjs()}  // Prevents selecting future dates
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  <Grid item xs={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="To Date"
                          renderInput={(props) => <TextField_6 {...props} required />}
                          value={toDate ? dayjs(toDate) : null}
                          onChange={handleToDateChange}
                          name="toDate"
                          format="DD-MM-YYYY"
                          minDate={fromDate ? dayjs(fromDate) : null}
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

    </>
  );
};

export default StationMaintenanceTable;
