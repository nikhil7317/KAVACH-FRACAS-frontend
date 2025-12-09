import * as React from 'react';
import {
  Button,
  Grid,
  Icon,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Typography,
  Input,
  TextField,
  InputAdornment
} from '@mui/material';
import { Autocomplete } from '@mui/material';
import { Span } from 'app/components/Typography';
import { useEffect, useState, memo } from 'react';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import { LoadingButton } from '@mui/lab';
import { MobileDateTimePicker } from '@mui/x-date-pickers';
import Swal from 'sweetalert2';



const CMSABNForm = (props) => {

  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    abnId: '',
    abnType: '',
    subHead: '',
    fromStation: null,
    toStation: null,
    // zone: null,
    division: null,
    faultyStation: null,
    abnDateTime: null,
    fromKm: '',
    toKm: '',
    loco: null,
    train: '',
    description: '',
    initialClosingRemark: '',
    initialClosingDateTime: null,
    finalClosingRemark: '',
    finalClosingDateTime: null,
    ticketNo: '',
    oemRemark: '',
    analysis: '',
    tcas: null,
    ltcasStcas: '',
    possibleRootCause: null,
    assignTo: '',
    assignedFirms: [],
    status: '',
    closureDateTime: null,
  });

  const [open, setOpen] = useState(false);

  const handleDialogClose = (event, reason) => {
    setOpen(false);
    props.func({ form: false, table: false });

  };

  useEffect(() => {

    if (props.incident) {
      setData(props.incident);
    }


  }, [props.incident]);

  useEffect(() => {

    setOpen(props.buttonFormState);

  }, [props.buttonFormState]);

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const [zones, setZones] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [firms, setFirms] = useState([]);
  const [stations, setStations] = useState([]);
  const [locos, setLocos] = useState([]);
  const [tcasList, setTcasList] = useState([]);
  const [possibleRootCauses, setPossibleRootCauses] = useState([]);

  const fetchPossibleRootCause = async () => {
    try {

      const token = serviceToken;
      const response = await axios.get('/possibleRootCause/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
      );

      setPossibleRootCauses(response.data.data);

    } catch (error) {
      console.error('Error:', error.message);
    }
  }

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
      setDivisions(response.data.data);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  // for fetching stations with divisions
  const fetchStation = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/station/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setStations(response.data.data);
    } catch (error) {
      console.error('Error fetching stations:', error.message);
    }
  }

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

      setLocos(response.data.data);

    } catch (error) {
      console.error('Error:', error.message);
    }
  }

  // for fetching stations with divisions
  const fetchFirms = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/firm/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setFirms(response.data.data);
    } catch (error) {
      console.error('Error fetching stations:', error.message);
    }
  }

  const fetchDivisionByZone = async (zoneId) => {
    try {

      const response = await axios.get(`/division/getAllDivisionByZone/${zoneId}`, {
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json',
        },
      });

      setDivisions(response.data.data);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };

  const fetchTcas = async () => {
    try {

      const token = serviceToken;
      const response = await axios.get('/tcas/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
      );

      setTcasList(response.data.data);

    } catch (error) {
      console.error('Error:', error.message);
    }
  }

  useEffect(() => {

    fetchZone();
    fetchDivision();
    fetchStation();
    fetchLoco();
    fetchFirms();
    fetchTcas();
    fetchPossibleRootCause();

  }, [props.buttonFormState]);

  const updateDataField = (key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleZoneChange = async (event, newValue) => {

    // var newData = newValue;
    var newData = {"zone": newValue};
    updateDataField('division', newData);
    fetchDivisionByZone(newValue.id);
    updateDataField('division', null);
    updateDataField('faultyStation', null);
    updateDataField('fromStation', null);
    updateDataField('toStation', null);

  };

  const handleDivisionChange = async (event, newValue) => {

    var newData = newValue;
    fetchStation();
    updateDataField('division', newValue);
    updateDataField('faultyStation', null);
    updateDataField('fromStation', null);
    updateDataField('toStation', null);
    if (newValue.zone.code != data?.zone?.code) {
      updateDataField('zone', newValue.zone);
    }

  };

  const handleFaultyStnChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('faultyStation', newValue);

  };

  const handleFromStnChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('fromStation', newValue);

  };

  const handleToStnChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('toStation', newValue);

  };

  const handleLocoChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('loco', newValue);

  };

  const handleTcasChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('tcas', newValue);

  };

  const handleRootCauseCatChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('possibleRootCause', newValue);

  };

  const handleAssignmentChange = async (event, newValue) => {

    var newData = newValue;
    updateDataField('assignTo', newValue);

  };

  const handleAssignedFirmsChange = (event, newValue) => {
    var value = newValue;

    if (newValue != null) {

      // const updatedData = { ...incidentTicket, ["assignedFirms"]: newValue };
      // setIncidentTicket(updatedData);
      // handleInputChange('incidentTicket', updatedData);
      updateDataField('assignedFirms', newValue);
    }

  };

  const handleAbnIdChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('abnId', value);
  };

  const handleAbnTypeChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('abnType', value);
  };

  const handleSubHeadChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('subHead', value);
  };

  const handleFromKmChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('fromKm', value);
  };

  const handleToKmChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('toKm', value);
  };

  const handleTrainChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('train', value);
  };

  const handleDescriptionChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('description', value);
  };

  const handleInitialClosingRemarkChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('initialClosingRemark', value);
  };

  const handleFinalClosingRemarkChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('finalClosingRemark', value);
  };

  const handleTicketNoChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('ticketNo', value);
  };

  const handleOemRemarkChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event
    updateDataField('oemRemark', value);
  };

  const handleAnalysisChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('analysis', value);
  };

  const handleLtcasStcasChange = (event, newValue) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = newValue;  // Get value from the event

    updateDataField('ltcasStcas', newValue);
  };

  const handleStatusChange = (event) => {

    event.preventDefault(); // Prevent form submission or default behavior
    const value = event.target.value;  // Get value from the event

    updateDataField('status', value);
  };

  const handleAbnDateTimeChange = (newDate) => {

    const epochTime = dayjs(newDate).valueOf();
    updateDataField('abnDateTime', epochTime);

  };

  const handleInitialClosingDateTimeChange = (newDate) => {

    const epochTime = dayjs(newDate).valueOf();
    updateDataField('initialClosingDateTime', epochTime);

  };

  const handleFinalClosingDateTimeChange = (newDate) => {

    const epochTime = dayjs(newDate).valueOf();
    updateDataField('finalClosingDateTime', epochTime);

  };

  const handleClosureDateTimeChange = (newDate) => {

    const epochTime = dayjs(newDate).valueOf();
    updateDataField('closureDateTime', epochTime);

  };

  const handleSubmit = async () => {

    var finalData = data;
    try {
      const token = serviceToken;
      if (finalData.id) {
        const response = await axios.put('/cmsAbn/', finalData, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        var res = response;
      } else {
        const response = await axios.post('/cmsAbn/', finalData, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        var res = response;
      }
      

      var successCount = 0;
      if (res.data.status == 200) {
        successCount++;
      }

      Swal.fire({
        title: 'Submission Completed!',
        html: `<p><strong>Success Count:</strong> ${successCount}</p>`,
        icon: 'success',
        confirmButtonText: 'OK',
        willOpen: () => {
          // Directly style SweetAlert popup during rendering
          const swalContainer = Swal.getPopup().parentNode;
          swalContainer.style.zIndex = '2000'; // Higher than your dialog's z-index
        },
      }).then((result) => {

        if (result.isConfirmed || result.dismiss) {

          setData({
            abnId: '',
            abnType: '',
            subHead: '',
            fromStation: null,
            toStation: null,
            cliId: null,
            cliName: null,
            cliDesig: null,
            abnDateTime: null,
            fromKm: '',
            toKm: '',
            status: '',
            filledBy: null,
            loco: null,
            train: '',
            smsToLp: false,
            frwdByLoc: null,
            frwdByUser: null,
            frwdDateTime: null,
            zone: null,
            division: null,
            faultyStation: null,
            remStts: '',
            description: '',
            initialClosingRemark: '',
            fwrRemarks:'',
            appRemarks:'',
            appRmrkDateTime: null,
            rprtDateTime: null
          });

          setOpen(false);

          props.func({ form: false, table: true });

        }
      });
    }
    catch (error) {
      console.log(error);
    }

  };



  var assignmentOptions = ['OEM', 'DIV'];
  const ltcasStcasList = [
    "LTCAS",
    "STCAS",
  ];

  return (
    <div>
      <Dialog
        open={open}
        onClose={handleDialogClose}
        aria-labelledby="form-dialog-title"
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            minWidth: '50%',             // Set minimum width to 50% of the viewport width
            maxWidth: '90%',             // Set maximum width to 90% of the viewport width
            display: 'flex',
            flexDirection: 'column',     // Make dialog content flexible
          },
        }}
        BackdropProps={{
          style: {
            backgroundColor: 'rgba(0, 0, 0, 0.3)', // Dark semi-transparent background
            backdropFilter: 'blur(5px)',           // Apply the blur effect
          },
        }}
      >
        <DialogTitle id="form-dialog-title" sx={{ color: 'black' }}>
          {props.title}
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <div style={{ overflowY: 'auto', flex: 1, padding: '32px' }}>

            <Grid
              container
              spacing={0}
              direction="row" // Ensures items are arranged horizontally
              wrap="nowrap" // Prevents items from wrapping to the next line
              sx={{ minWidth: '800px' }}
            >
              <Grid item >
                <TextField
                  fullWidth
                  label="Abn ID"
                  value={data.abnId}
                  onChange={handleAbnIdChange}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Abn Type"
                  value={data.abnType}
                  onChange={handleAbnTypeChange}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Sub Head"
                  value={data.subHead}
                  onChange={handleSubHeadChange}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item>
                <Autocomplete
                  options={zones}
                  getOptionLabel={(option) => option.code}
                  name="zoneId"
                  value={data.division?.zone || null}
                  isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                  // disabled={divisionDisable}
                  onChange={handleZoneChange}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Zone"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item>
                <Autocomplete
                  options={divisions}
                  getOptionLabel={(option) => option.code}
                  name="divisionId"
                  value={data.division || null}
                  isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                  onChange={handleDivisionChange}
                  // disabled={divisionDisable}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Division"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Autocomplete for Faulty Station */}
              <Grid item >
                <Autocomplete
                  value={data.faultyStation}
                  onChange={handleFaultyStnChange}
                  options={stations}
                  getOptionLabel={(option) => option.code}
                  renderInput={(params) => <TextField {...params} label="Faulty Station" />}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Autocomplete for From Station */}
              <Grid item >
                <Autocomplete
                  value={data.fromStation}
                  onChange={handleFromStnChange}
                  options={stations}
                  getOptionLabel={(option) => option.code}
                  renderInput={(params) => <TextField {...params} label="From Station" />}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Autocomplete for To Station */}
              <Grid item >
                <Autocomplete
                  value={data.toStation}
                  onChange={handleToStnChange}
                  options={stations}
                  getOptionLabel={(option) => option.code}
                  renderInput={(params) => <TextField {...params} label="To Station" />}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Text Field for DateTime Input */}
              {/* <Grid item >
                <TextField
                  fullWidth
                  label="ABN DateTime"
                  type="datetime-local"
                  value={data.abnDateTime}
                  onChange={handleDivisionChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  sx={{
                    width: '200px', // Set a fixed width in pixels
                  }}
                />r

              </Grid> */}
              <Grid >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <MobileDateTimePicker
                    placeholder="Abn Date Time"
                    renderInput={(props) => <TextField {...props} />}
                    value={data?.abnDateTime ? dayjs(data?.abnDateTime) : null}
                    onChange={handleAbnDateTimeChange}
                    name="closureDateTime"
                    label="Abn Date Time"
                    // Format date as DD-MM-YYYY for frontend display
                    format="DD-MM-YYYY HH:mm"
                    maxDate={dayjs()}
                    sx={{
                      width: '200px', // Set a fixed width in pixels
                      marginRight: '1px',
                    }}
                  />
                </LocalizationProvider>
              </Grid>


              {/* Text Field for Km Inputs */}
              <Grid item >
                <TextField
                  fullWidth
                  label="From"
                  value={data.fromKm}
                  onChange={handleFromKmChange}
                  InputProps={{
                    endAdornment: <InputAdornment position="start">Km</InputAdornment>,
                  }}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="To"
                  value={data.toKm}
                  onChange={handleToKmChange}
                  InputProps={{
                    endAdornment: <InputAdornment position="start">Km</InputAdornment>,
                  }}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Other Text Fields */}
              <Grid item >
                <Autocomplete
                  options={locos}
                  getOptionLabel={(option) => option.locoNo}
                  value={data.loco || null} // Ensure loco is not undefined
                  onChange={handleLocoChange}
                  // disabled={locoNoDisable}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Loco No"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Train"
                  value={data.train}
                  onChange={handleTrainChange}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Description"
                  value={data.description}
                  onChange={handleDescriptionChange}
                  sx={{
                    width: '400px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Initial Closing Remark"
                  value={data.initialClosingRemark}
                  onChange={handleInitialClosingRemarkChange}
                  sx={{
                    width: '400px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <MobileDateTimePicker
                    placeholder="Initial Closing Date Time"
                    renderInput={(props) => <TextField {...props} />}
                    value={data?.initialClosingDateTime ? dayjs(data?.initialClosingDateTime) : null}
                    onChange={handleInitialClosingDateTimeChange}
                    label="Initial Closing Date Time"
                    // Format date as DD-MM-YYYY for frontend display
                    format="DD-MM-YYYY HH:mm"
                    maxDate={dayjs()}
                    sx={{
                      width: '200px', // Set a fixed width in pixels
                      marginRight: '1px',
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Final Closing Remark"
                  value={data.finalClosingRemark}
                  onChange={handleFinalClosingRemarkChange}
                  sx={{
                    width: '400px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <MobileDateTimePicker
                    placeholder="Final Closing Date Time"
                    renderInput={(props) => <TextField {...props} />}
                    value={data?.finalClosingDateTime ? dayjs(data?.finalClosingDateTime) : null}
                    onChange={handleFinalClosingDateTimeChange}
                    label="Final Closing Date Time"
                    // Format date as DD-MM-YYYY for frontend display
                    format="DD-MM-YYYY HH:mm"
                    maxDate={dayjs()}
                    sx={{
                      width: '200px', // Set a fixed width in pixels
                      marginRight: '1px',
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Ticket No"
                  value={data.ticketNo}
                  onChange={handleTicketNoChange}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="OEM Remark"
                  value={data.oemRemark}
                  onChange={handleOemRemarkChange}
                  sx={{
                    width: '400px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item >
                <TextField
                  fullWidth
                  label="Analysis"
                  value={data.analysis}
                  onChange={handleAnalysisChange}
                  sx={{
                    width: '400px', // Set a fixed width in pixels
                  }}
                />
              </Grid>
              {/* Autocomplete for TCAS */}
              <Grid item >
                <Autocomplete
                  value={data.tcas}
                  onChange={handleTcasChange}
                  options={tcasList}
                  getOptionLabel={(option) => option.name}
                  renderInput={(params) => <TextField {...params} label="KAVACH" />}
                  sx={{
                    width: '180px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Autocomplete for LTCAS / STCAS */}
              <Grid item >
                <Autocomplete
                  value={data.ltcasStcas}
                  onChange={handleLtcasStcasChange}
                  options={ltcasStcasList}
                  getOptionLabel={(option) => option}
                  renderInput={(params) => <TextField {...params} label="LTCAS / STCAS" />}
                  sx={{
                    width: '180px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              {/* Autocomplete for Root Cause Category */}
              <Grid item >
                <Autocomplete
                  value={data.possibleRootCause}
                  onChange={handleRootCauseCatChange}
                  options={possibleRootCauses}
                  getOptionLabel={(option) => option.name}
                  renderInput={(params) => <TextField {...params} label="Root Cause Category" />}
                  sx={{
                    width: '210px', // Set a fixed width in pixels
                  }}
                />
              </Grid>

              <Grid item>
                <Autocomplete
                  options={assignmentOptions}
                  freeSolo // allows entering values not listed in the options
                  onChange={handleAssignmentChange}
                  value={data?.assignTo || ''}
                  renderInput={(params) => (
                    <TextField {...params}
                      placeholder="Select Assignment"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                  sx={{
                    width: '200px', // Set a fixed width in pixels
                  }}
                // disabled={ticketItemDisable}
                />
              </Grid>
              <Grid item>
                <Autocomplete
                  options={firms}
                  getOptionLabel={(option) => option.name}
                  multiple // Enables multiple selection
                  value={data?.assignedFirms || []}
                  onChange={handleAssignedFirmsChange}
                  renderInput={(params) => (
                    <TextField {...params}
                      placeholder="Select OEM"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                  sx={{
                    width: '300px', // Set a fixed width in pixels
                  }}
                // disabled={ticketItemDisable}
                />
              </Grid>

              {/* Status Dropdown */}
              <Grid item >
                <TextField
                  select
                  fullWidth
                  label="Status"
                  value={data.status}
                  onChange={handleStatusChange}
                  sx={{
                    width: '150px', // Set a fixed width in pixels
                  }}
                >
                  <MenuItem value="Open">Open</MenuItem>
                  <MenuItem value="Close">Close</MenuItem>
                </TextField>
              </Grid>


              <Grid item >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <MobileDateTimePicker
                    placeholder="Closure Date Time"
                    renderInput={(props) => <TextField {...props} />}
                    value={data?.closureDateTime ? dayjs(data?.closureDateTime) : null}
                    onChange={handleClosureDateTimeChange}
                    label="Closure Date Time"
                    // Format date as DD-MM-YYYY for frontend display
                    format="DD-MM-YYYY HH:mm"
                    maxDate={dayjs()}
                    sx={{
                      width: '200px', // Set a fixed width in pixels
                      marginRight: '1px',
                    }}
                  />
                </LocalizationProvider>
              </Grid>
            </Grid>

          </div>
          <div>
            {/* Static Buttons */}
            <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between' }}>
              <div></div>
              {/* Right Section - Buttons aligned to the right */}
              <div>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleDialogClose}
                  sx={{ mx: 0.5 }}
                >
                  Cancel
                </Button>

                <LoadingButton color="primary" variant="contained" onClick={handleSubmit} loading={loading}>
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                </LoadingButton>
              </div>
            </div>
          </div>

        </DialogContent>
      </Dialog>
    </div >
  );
};

export default memo(CMSABNForm);
