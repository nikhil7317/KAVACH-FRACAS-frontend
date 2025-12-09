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
import LocoMaintenanceTripForm from './LocoMaintenanceTripForm';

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

const LocoMaintenanceTripTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [fromDate, setFromDate] = useState('2023-01-01');
  const [toDate, setToDate] = useState(dayjs().format('YYYY-MM-DD'));

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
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

    const dataToExport = [
      // Include the table header data
      [
        'S.No.',
        'Check the 110V DC output from the fuse for the TCAS equipment with DMM in the IPS Room. It should measure nominal 110V DC (+20% to – 30% comes to 77V ~ 132V).',
        'Check the 110V DC output from the fuse for the Location Box with DMM in the IPS Room. It should measure nominal 110V DC (+20% to – 30% comes to 77V ~ 132V).',
        'Check 110V DC output from the MCB output on the Relay Panel in the RRI room.',
        'Check whether PWR LED on PPC1 & PPC2 is ON continuously indicating 24V DC supply is available.',
        'Check whether all the Health LEDs (HLT) on all cards are blinking continuously.',
        'Check whether RDAC LED on PPC1 (or) PPC2 cards is ON continuously indicating Radios are active.',
        'Check whether RDRT LED on PPC1 (or) PPC2 cards are blinking indicating radio packets are being transmitted and received.',
        'Check whether OBRT LED on PPC1 (or) PPC2 cards in ON indicating SM-OCIP is healthy.',
        'Check whether RGS LED is blinking continuously indicating GNSS fix is available.',
        'Check whether PWR LED on VC1, VC2 and VC3 cards are ON continuously indicating 24V DC supply is available.',
        'Check whether HLT1 LED & HLT2 LED are blinking continuously indicating card is healthy.',
        'Check whether PWR LED on VOTER1 and VOTER2 cards are ON continuously indicating 24V DC supply is available',
        'Check whether HLT1 LED & HLT2 LEDs are blinking continuously indicating card is healthy.',
        'Check whether BMS LED for VOTER1 or VOTER2 cards are ON continuously indicating which Voter card is active.',
        'Check whether ACC LED is blinking indicating CAN1 or CAN2 is active.',
        'Check whether PWR LED on IDL is ON continuously indicating 24V DC supply is available.',
        'Check whether HLT1 LED & HLT2 LEDs are blinking continuously indicating card is healthy.',
        'Check whether PWR LED on GSM card is ON continuously indicating 24V DC supply is available.',
        'Check whether HLT1 LED & HLT2 LEDs are blinking continuously indicating card is healthy.',
        'Check whether PWR LED on all FSC cards are ON continuously indicating 24V DC supply is available.',
        'Check whether HLT LED on all FSC cards are blinking continuously indicating cards are healthy.',
        'Check whether LED with label HEALTH-OK is blinking continuously indicating SM-OCIP is healthy.',
        'Check the message on the LCD display of the SM-OCIP indicating LCD is working.',
        'Check the 110V DC output from the terminal blocks TB1 and TB2 for SRPS units in the Location Box.',
        'Check whether POWER LED on the two Radios are ON indicating power to the Radios is available.',
        'Check whether Rx & Tx LEDs on the Radio are blinking indicating the radio is receive and transmitting data.',
        'Check whether the POWER LEDs on the two modems are ON indicating modems are powered.',
        'Check the 110V DC output from the terminal blocks TB7 and TB8 for Aviation Warning Lamp in the Location Box.',
        'Check whether POWER LED on the E1 modems in OFC Hut are ON indicating E1 modems are healthy.',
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

    XLSX.writeFile(wb, `${customer_name} - Kavach Loco Maintenance Report ${date}.xlsx`);
  };

  const exportToPDF = async () => {
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    //const rows = await preparePDFData(data);

    const doc = new jsPDF({ orientation: 'l' });

    var width = doc.internal.pageSize.getWidth();
    doc.text('Incident Lists', width / 2, 20, { align: 'center' });

    doc.autoTable({
      head: [
        ['S.No.', 'Incident Tag No', 'Incident Reported At', 'Section', 'Station', 'Section Firm', 'Loco No', 'Loco Firm', 'TripDate', 'Issue Category', 'Possible Issue', 'Root Cause', 'Status', 'Criticality Level']
      ],
      //body: rows,
      startY: 30
    });
    doc.save('Loco Maintenance List ' + date + '.pdf');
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
        <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: '0%' }}>
         
          <Tooltip title="Export to Excel">
            <Button
              color="primary"
              //variant="contained"
              type="submit"
              onClick={exportToExcel}
              sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
            >
              <Icon>text_snippet</Icon>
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

                <TableCell align="center" width="60">S.No.</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Shed/Zone</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Loco Number</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Maintenance Month</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Maintenance Date</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Maintenance Type</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Done By</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Verified By</TableCell>
                <TableCell align="center"  width="150" sx={{wordBreak: 'break-word'}}>Action</TableCell>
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
                  <Grid item lg={4}>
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
                  </Grid>
          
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

export default LocoMaintenanceTripTable;
