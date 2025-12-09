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
  Input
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


const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px',
}));

const TextField_12 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const CustomerForm = (props, userId) => {

  const [state, setState] = useState({
    tripDate: '',
    tripNo: '',
    trainNo: '',
    loco: null,
    tcasStationFrom: null,
    tcasStationTo: null,
    station: '',
    locoTcasPowerStatus: '',
    signalCorrespondence: '',
    issueCategory: null,
    briefDescription: '',
    possibleIssue: null,
    possibleRootCause: null,
    rootCauseDescription: '',
    previews: [],
  });

  const [firm, setFirm] = useState('');
  const [tripDate, setTripDate] = useState('');
  const [loco1, setloco1] = useState([]);
  const [tripNo, setTripNo] = useState('');
  const [trainNo, setTrainNo] = useState('');
  const [loco, setloco] = useState(null);
  const [locoTcasPowerStatus, setlocoTCASPowerStatus] = useState('');
  const [selectedStation, setSelectedStation] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('');
  const [divisionFirm, setDivisionFirm] = useState('');
  const [tcas, setTCAS] = useState('');
  const [faultyStation, setFaultyStation] = useState('');
  const [signalCorrespondence, setsignalCorrespondence] = useState('');
  const [criticalityLevel, setcriticalityLevel] = useState('0');
  const [issueCategory, setIssueCategory] = useState('');
  const [briefDescription, setBriefDescription] = useState('');
  const [possibleIssue, setpossibleIssue] = useState('');
  const [possibleRootCause, settpossibleRootCause] = useState('');
  const [stations, setStations] = useState([]);
  const [firm1, setfirm1] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errorStatus, setErrorStatus] = useState('');
  const [rootCauseDescription, setRootCauseDescription] = useState('');
  const [tcas1, settcas1] = useState([]);
  const [fileList, setfileList] = useState([]);
  const [issueCategory1, setIssueCategory1] = useState([]);
  const [possibleIssue1, setpossibleIssue1] = useState([]);
  const [possibleRootCause1, settpossibleRootCause1] = useState([]);
  const [tcasStationto, settcasStationto] = useState([]);
  const [tcasStationfrom, settcasStationfrom] = useState([]);
  const [tcasStationFrom, settcasStationFrom] = useState('');
  const [tcasStationTo, settcasStationTo] = useState('');
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [existingText, setExistingText] = useState();
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [division1, setDivision1] = useState([]);
  const [divisionId, setDivisionId] = useState(0);


  useEffect(() => {
    ValidatorForm.addValidationRule('isPasswordMatch', (value) => {
      if (value !== state.customer_password) return false;

      return true;
    });
    return () => ValidatorForm.removeValidationRule('isPasswordMatch');
  }, [state.customer_password]);

  useEffect(() => {
    ValidatorForm.addValidationRule('matchLength', (value) => {
      if (value.length != 10) return false;

      return true;
    });
    return () => ValidatorForm.removeValidationRule('matchLength');
  }, [state.customer_mobile]);

  const handleSubmit = async () => {

    const token = JSON.parse(localStorage.getItem('token'));
    let response;
    try {


      if (fileList.length > 5) {
        setErrorStatus('You can only upload up to 5 files.');
        setOpenErrorAlert(true);
        return;
      }

      for (let i = 0; i < fileList.length; i += 1) {
        if (fileList[i].size > 5 * 1024 * 1024) { // 5MB in bytes
          setErrorStatus(`File ${fileList[i].name} exceeds the 5MB size limit.`);
          setOpenErrorAlert(true);
          return;
        }
      }

      //console.log("user_id-", user_id);

      // Check if user_id is a valid number and not '0' or undefined
      if (!user_id || user_id === '0') {

        const inspectionData = {
          tripDate: tripDate, // Assuming tripDate is already a valid date or string
          tripNo: Number(tripNo), // Convert to number
          loco: loco ? { id: Number(loco.id) } : null, // Ensure loco.id is numeric

          tcasStationFrom: { id: Number(tcasStationFrom.id) }, // Ensure numeric
          tcasStationTo: { id: Number(tcasStationTo.id) }, // Ensure numeric
          faultyStation: { id: Number(faultyStation.id) }, // Ensure numeric
          locoTcasPowerStatus: locoTcasPowerStatus, // Assuming this is a string or boolean
          signalCorrespondence: signalCorrespondence, // Assuming this is a string or boolean
          criticalityLevel: Number(criticalityLevel), // Convert to number if it's a number field
          issueCategory: { id: Number(issueCategory) }, // Assuming string
          briefDescription: briefDescription, // Assuming string
          possibleIssue: { id: Number(possibleIssue) }, // Assuming string
          possibleRootCause: { id: Number(possibleRootCause) }, // Assuming string
          rootCauseDescription: rootCauseDescription, // Assuming string
        };
        const formData = new FormData();
        formData.append(
          'tcasBreakingInspection',
          new Blob([JSON.stringify(inspectionData)], { type: 'application/json' })
        );




        for (let i = 0; i < fileList.length; i += 1)
          formData.append(`fileList`, fileList[i])


        response = await axios.post('/tcasBreakingInspection/', formData, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });

        setSuccessStatus('Incident Added Successfully.');

      } else {

        const incident = {
          tripNo: tripNo,
          loco: {
            id: parseInt(loco.id),
          },
          trainNo: trainNo,
          tcasStationFrom: {
            id: parseInt(tcasStationFrom.id),
          },
          tcasStationTo: {
            id: parseInt(tcasStationTo.id),
          },
          faultyStation: {
            id: parseInt(faultyStation.id),
          },
          locoTcasPowerStatus: locoTcasPowerStatus,
          signalCorrespondence: signalCorrespondence,
          criticalityLevel: criticalityLevel,
          issueCategory: {
            id: parseInt(issueCategory),
          },
          briefDescription: briefDescription,
          possibleIssue: {
            id: parseInt(possibleIssue),
          },
          possibleRootCause: {
            id: parseInt(possibleRootCause),
          },
          rootCauseDescription: rootCauseDescription,
          tripDate: tripDate,
        }

        response = await axios.put('/tcasBreakingInspection/', { ...incident, id: user_id }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('Incident Updated Successfully.');
      }
      if (response.status === 200) {

        setOpenSuccessAlert(true);
        props.func({ form: false, table: true });
        setOpen(false);

      } else {

        setOpenErrorAlert(true);
      }
    } catch (error) {
      setOpen(false);
    }
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleChange = (event) => {

    const selectedLocoId = event.target.value;
    const selectedLoco = loco1.find(item => item.id === selectedLocoId);
    setState({ loco: selectedLoco });
  };

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const user_id = props.userId;

    const buttonFormState = props.buttonFormState;
    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getUserData() {
        try {
          const serviceToken = JSON.parse(localStorage.getItem('token'));
          const response = await axios.get(`/tcasBreakingInspection/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${serviceToken}`,
              'Content-Type': 'application/json'
            }
          });

          const response_data = response.data.data;

          setTripDate(response_data?.tripDate);
          setTripNo(response_data?.tripNo);
          setTrainNo(response_data?.trainNo);
          setloco(response_data?.loco || '');
          setFirm(response_data?.loco?.firm?.name);
          setDivisionFirm(response_data?.tcasStationFrom?.firm?.name);
          setTCAS(response_data?.tcasStationFrom?.tcas?.name);

          settcasStationFrom(response_data.tcasStationFrom || '');
          settcasStationTo(response_data.tcasStationTo || '');
          // setSelectedDivision(response_data?.faultyStation?.division);
          setDivisionId(response_data?.faultyStation?.division);
          await fetchStation(response_data?.faultyStation?.division?.id);
          setFaultyStation(response_data?.faultyStation);

          setlocoTCASPowerStatus(response_data.locoTcasPowerStatus || '');

          setIssueCategory(response_data.issueCategory?.id || '');

          setsignalCorrespondence(response_data.signalCorrespondence || '');
          setcriticalityLevel(response_data.criticalityLevel || '0');
          setpossibleIssue(response_data.possibleIssue?.id || '');
          settpossibleRootCause(response_data.possibleRootCause?.id || '');

          setBriefDescription(response_data.briefDescription || '');
          setRootCauseDescription(response_data.rootCauseDescription || '');
          setOpen(props.buttonFormState);
          setUserId(props.userId);

        } catch (error) { }
      }
      getUserData();
    }


  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setTripDate('');
    setTripNo('');
    setTrainNo('');
    setloco('');
    setFirm('');
    setDivisionFirm('');
    setTCAS('');
    settcasStationFrom('');
    settcasStationTo('');
    // setSelectedSection('')
    setSelectedStation('');
    setFaultyStation('');
    setIssueCategory('');
    setsignalCorrespondence('');
    setcriticalityLevel('');
    setpossibleIssue('');
    settpossibleRootCause('');
    setBriefDescription('');
    setRootCauseDescription('')
    props.func({ form: false, table: false });
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchlocoFirm = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/firm/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        setfirm1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchlocoFirm();
  }, []); // Empty dependency array to run effect only once when component mounts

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

        setloco1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchloco();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    const fetchFirm = async () => {
      if (state.loco) {
        try {
          const token = serviceToken;
          const response = await axios.get(`/loco/${state.loco}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          setFirm(response?.data?.data?.firm?.name); // Assuming the firm data is in response.data.firm
        } catch (error) {
          console.error('Error:', error.message);
        }
      }
    };
    fetchFirm();
  }, [state.loco, serviceToken]);

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchtcasStationFrom = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/station/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        settcasStationfrom(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchtcasStationFrom();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchtcasStationTo = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/station/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        settcasStationto(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchtcasStationTo();
  }, []); // Empty dependency array to run effect only once when component mounts

  const fetchStation = async (divisionId) => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/station/getAllStationsByDivision/${divisionId}`, {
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

  const handleDivisionChange = async (event, newValue) => {
    const divisionId = newValue.id;
    setDivisionId(newValue);
    setFaultyStation(null);
    setDivisionFirm('');
    setTCAS('');
    fetchStation(divisionId);
  };

  const formatForBackend = (date) => {
    return date ? dayjs(date).format('YYYY-MM-DDTHH:mm:ss') : '';
  };

  const handleStationChange = (event, newValue) => {

    if (newValue === null) {
      setFaultyStation(null);
      setDivisionFirm('');  // Clear the section firm value
      setTCAS('');         // Clear the TCAS value
      return;
    }

    const stationId = newValue.id;
    setFaultyStation(newValue);

    const selectedStationInfo = stations.find(station => station.id === stationId);

    if (selectedStationInfo) {
      setDivisionFirm(selectedStationInfo.firm.name); // Example, adjust as per your API response
      setTCAS(selectedStationInfo.tcas.name); // Example, adjust as per your API response
    }
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchtcas = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/tcas/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        settcas1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchtcas();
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
        //console.log('tcasStationTo', response.data.data);
        setIssueCategory1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchIssueCategory();
  }, []); // Empty dependency array to run effect only once when component mounts

  const handleLocoChange = async (event, newValue) => {
    if (newValue) {
      setloco(newValue);

      try {
        const token = serviceToken;
        const response = await axios.get(`/loco/${newValue.id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        setFirm(response.data.data.firm.name); // Adjust based on actual response structure
      } catch (error) {
        console.error('Error:', error.message);
      }
    } else {
      setloco(null);
    }
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchpossibleIssue = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/possibleIssue/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        setpossibleIssue1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchpossibleIssue();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchpossibleRootCause = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/possibleRootCause/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        settpossibleRootCause1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchpossibleRootCause();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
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
        setDivision1(response.data.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchDivision();
  }, []);

  const handleExistingClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenExistingAlert(false);
  };

  const handleDateChange = (newDate) => {
    // Format the date to YYYY-MM-DD for backend submission
    //const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
    const epochTime = dayjs(newDate).valueOf();
    alert(epochTime)
    setTripDate(epochTime);
  };

  return (
    <div>
      <Dialog open={open} onClose={handleDialogClose} aria-labelledby="form-dialog-title">
        <DialogTitle id="form-dialog-title" sx={{ color: 'black' }}>
          {props.title}
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmit} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="Trip Date"
                      renderInput={(props) => <TextField_6 {...props} required />}
                      value={tripDate ? dayjs(tripDate) : null}
                      onChange={handleDateChange}
                      name="tripDate"
                      // Format date as DD-MM-YYYY for frontend display
                      format="DD-MM-YYYY"
                      maxDate={dayjs()}
                      validators={['required']}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="tripNo"
                  label="Trip No."
                  // onChange={handleChange}
                  onChange={(e) => setTripNo(e.target.value)}
                  value={tripNo || ''}
                  validators={['required']}
                // errorMessages={['this field is required']}
                />
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="trainNo"
                  label="Train No."
                  // onChange={handleChange}
                  onChange={(e) => setTrainNo(e.target.value)}
                  value={trainNo || ''}
                  validators={['required']}
                // errorMessages={['this field is required']}
                />
              </Grid>

              <Grid item lg={6}>
                <Autocomplete
                  id="loco-autocomplete"
                  options={loco1}
                  getOptionLabel={(option) => option.locoNo}
                  value={loco || null} // Ensure loco is not undefined
                  onChange={handleLocoChange}
                  renderInput={(params) => (
                    <TextField_6
                      {...params}
                      label="Select Loco No"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="firm"
                  label="Loco Firm"
                  value={firm || ''}
                  disabled
                  fullWidth
                />
              </Grid>

              <Grid item lg={6}>
                <Autocomplete
                  id="tcasStationFrom-autocomplete"
                  options={tcasStationfrom}
                  getOptionLabel={(option) => option.code}
                  name="tcasStationFrom"
                  value={tcasStationFrom || null}
                  onChange={(e, newValue) => settcasStationFrom(newValue)}
                  renderInput={(params) => (
                    <TextField_6
                      {...params}
                      label="Kavach Station From"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                />
              </Grid>

              <Grid item lg={6}>
                <Autocomplete
                  id="tcasStationTo-autocomplete"
                  options={tcasStationto}
                  getOptionLabel={(option) => option.code}
                  name="tcasStationTo"
                  value={tcasStationTo || null}
                  onChange={(e, newValue) => settcasStationTo(newValue)}
                  renderInput={(params) => (
                    <TextField_6
                      {...params}
                      label="Kavach Station To"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item lg={6}>
                <Autocomplete
                  id="division-autocomplete"
                  options={division1}
                  getOptionLabel={(option) => option.name}
                  name="divisionId"
                  value={divisionId || null}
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

              <Grid item lg={6}>
                <Autocomplete
                  id="station-autocomplete"
                  options={stations}
                  getOptionLabel={(option) => option.code}
                  name="faultyStation"
                  value={faultyStation || null}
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
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="divisionFirm"
                  label="Division Firm"
                  value={divisionFirm}
                  disabled
                  fullWidth
                  required
                />
              </Grid>


              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Loco Kavach Power Status</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="locoTcasPowerStatus"
                    value={locoTcasPowerStatus || ''}
                    // value={data.loco?.locoNo || ''}
                    label="Select Loco Kavach Power Status"
                    // onChange={handleChange}
                    onChange={(e) => setlocoTCASPowerStatus(e.target.value)}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please Loco TcasPowerStatus']}
                  >
                    <MenuItem value="ON">ON</MenuItem>
                    <MenuItem value="OFF">OFF</MenuItem>

                  </Select>
                </FormControl>

              </Grid>
              <Grid item lg={6}>

                <TextField_6
                  type="text"
                  name="tcas"
                  label="Kavach"
                  value={tcas}
                  disabled
                  fullWidth
                  required
                />
              </Grid>

              <Grid item lg={6}>

                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Signal Non-Correspondence</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="signalCorrespondence"
                    label="SignalNon- Correspondence"
                    // onChange={handleChange}
                    onChange={(e) => setsignalCorrespondence(e.target.value)}
                    value={signalCorrespondence || ''}
                    // onChange={handleChange}
                    fullWidth
                  // required

                  >
                    <MenuItem value="Yes">Yes</MenuItem>
                    <MenuItem value="No">No</MenuItem>

                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Issue Category</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="issueCategory"
                    // value={state?.issueCategory?.id}
                    value={issueCategory}
                    // value={data.loco?.locoNo || ''}
                    label="Select Issue Category"
                    // onChange={handleChange}
                    onChange={(e) => setIssueCategory(e.target.value)}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please Select IssueCategory']}
                  >
                    <MenuItem value=""></MenuItem>
                    {issueCategory1.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Criticality Level</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="criticalityLevel"
                    value={criticalityLevel || ''}
                    label="Select Criticality Level"
                    onChange={(e) => setcriticalityLevel(e.target.value)}
                    fullWidth
                  >
                    <MenuItem value="0">Low</MenuItem>
                    <MenuItem value="1">Medium</MenuItem>
                    <MenuItem value="2">High</MenuItem>

                  </Select>
                </FormControl>

              </Grid>
              <Grid item lg={6}>

              </Grid>
              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="briefDescription"
                  label="Brief Description"
                  // onChange={handleChange}
                  onChange={(e) => setBriefDescription(e.target.value)}
                  value={briefDescription || ''}
                  validators={['required']}
                  errorMessages={['this field is required']}
                  multiline
                  rows={4} // You can adjust the number of rows as needed
                />
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label">Select PossibleIssue</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="possibleIssue"
                    // value={state?.possibleIssue?.id}
                    value={possibleIssue}
                    // value={data.loco?.locoNo || ''}
                    label="Select Possible Issue"
                    // onChange={handleChange}
                    onChange={(e) => setpossibleIssue(e.target.value)}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please Select PossibleIssue']}
                  >
                    <MenuItem value=""></MenuItem>
                    {possibleIssue1.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Possible RootCause</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="possibleRootCause"
                    // value={state?.possibleRootCause?.id}
                    value={possibleRootCause}
                    // value={data.loco?.locoNo || ''}
                    label="Select Possible RootCause"
                    // onChange={handleChange}
                    onChange={(e) => settpossibleRootCause(e.target.value)}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please Select Possible RootCause']}
                  >
                    <MenuItem value=""></MenuItem>
                    {possibleRootCause1.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

              </Grid>
              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="rootCauseDescription"
                  label="Root Cause Description"
                  // onChange={handleChange}
                  onChange={(e) => setRootCauseDescription(e.target.value)}
                  value={rootCauseDescription || ''}
                  validators={['required']}
                  errorMessages={['this field is required']}
                  multiline
                  rows={4} // You can adjust the number of rows as needed
                />
              </Grid>


              {typeof props.userId === 'undefined' ? (
                <>
                  <Grid item xs={12} md={6}>
                    <InputLabel id="incident-images">Upload image</InputLabel>
                    <Input
                      type="file"
                      onChange={(e) => setfileList(Array.from(e.target.files))}
                      id="incident-images"
                      inputProps={{ multiple: true, accept: '.png' }}
                    />
                  </Grid>
                  <Grid item xs={12} md={8}>
                    <div>
                      {previews.map((src, index) => (
                        <img
                          key={index}
                          src={src}
                          alt={`preview-${index}`}
                          style={{ width: '100px', height: '100px', margin: '10px' }}
                        />
                      ))}
                    </div>
                  </Grid>
                </>
              ) : null}





              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleDialogClose}
                  sx={{ mx: 0.5 }}
                >
                  Cancel
                </Button>

                <Button color="primary" variant="contained" type="submit">
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                </Button>
              </Grid>
            </Grid>

            {/* </form> */}
          </ValidatorForm>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          {successStatus}
        </Alert>
      </Snackbar>

      <Snackbar
        open={openErrorAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          Error Occurred!
        </Alert>
      </Snackbar>

      <Snackbar
        open={openExistingAlert}
        autoHideDuration={3000}
        onClose={handleExistingClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleExistingClose} severity="error" sx={{ width: '100%' }}>
          {existingText}
        </Alert>
      </Snackbar>
    </div >
  );
};

export default memo(CustomerForm);
