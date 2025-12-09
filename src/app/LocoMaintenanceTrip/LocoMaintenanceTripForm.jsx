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
  marginBottom: '0px'
}));

const TextField_12 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const LocoMaintenanceTripForm = (props,userId) => {
  
 
  const [state, setState] = useState({
    tripDate: '',
    tripNo: '',
    trainNo: '',
    loco: null,
    tcasStationFrom: null,
    tcasStationTo: null,
    section: '',
    station: '',
    locoTcasPowerStatus: '',
    tripStartTime: null,
    tripEndTime: null,
    totalHrs: '',
    totalKms: '',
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
  const [selectedSection, setSelectedSection] = useState('');
  const [tripNo, setTripNo] = useState('');
  const [trainNo, setTrainNo] = useState('');
  const [loco, setloco] = useState(null);
  const [locoTcasPowerStatus, setlocoTCASPowerStatus] = useState('');
  const [totalKms, setTotalKms] = useState('');
  const [selectedStation, setSelectedStation] = useState('');
  const [sectionFirm, setSectionFirm] = useState('');
  const [tcas, setTCAS] = useState('');
  const [faultyStation, setFaultyStation] = useState('');
  const [signalCorrespondence, setsignalCorrespondence] = useState('');
  const [criticalityLevel, setcriticalityLevel] = useState('0');
  const [issueCategory, setIssueCategory] = useState('');
  const [briefDescription, setBriefDescription] = useState('');
  const [possibleIssue, setpossibleIssue] = useState('');
  const [possibleRootCause, settpossibleRootCause] = useState('');
  const [sections, setSections] = useState([]);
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
  const [tripStartTime, setTripStartTime] = useState(null);
  const [tripEndTime, setTripEndTime] = useState(null);
  const [totalHrs, setTotalHrs] = useState('');
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [existingText, setExistingText] = useState();
  const [openExistingAlert, setOpenExistingAlert] = useState();
 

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
        const formattedDate = formatForBackend(tripStartTime);
        const formattedDate1 = formatForBackend(tripEndTime);

        const formData = new FormData();
        formData.append('tripDate', tripDate);
        formData.append('tripNo', tripNo);
        formData.append('loco', loco ? loco.id : null);
        formData.append('trainNo', trainNo);
        formData.append('totalKms', totalKms);
        formData.append('tcasStationFrom', tcasStationFrom);
        formData.append('tcasStationTo', tcasStationTo);
        formData.append('faultyStation', faultyStation);
        formData.append('locoTcasPowerStatus', locoTcasPowerStatus);
        formData.append('signalCorrespondence', signalCorrespondence);
        formData.append('criticalityLevel', criticalityLevel);
        formData.append('issueCategory', issueCategory);
        formData.append('briefDescription', briefDescription)
        formData.append('possibleIssue', possibleIssue);
        formData.append('possibleRootCause', possibleRootCause);
        formData.append('rootCauseDescription', rootCauseDescription);
        formData.append('tcas', tcas);
        formData.append('tripStartTime', formattedDate); // Append the formatted date
        formData.append('tripEndTime', formattedDate1);
        for (let i = 0; i < fileList.length; i += 1)
          formData.append(`fileList`, fileList[i])
        // Create a new user
        //console.log('formData entries:');
        // for (let pair of formData.entries()) {
        
        // }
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
            id: parseInt(tcasStationFrom),
          },
          tcasStationTo: {
            id: parseInt(tcasStationTo),
          },
          locoTcasPowerStatus: locoTcasPowerStatus,
          signalCorrespondence: signalCorrespondence,
          criticalityLevel : criticalityLevel,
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
          tripStartTime: formatForBackend(tripStartTime),
          tripEndTime: formatForBackend(tripEndTime),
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
          setSectionFirm(response_data?.tcasStationFrom?.firm?.name);
          setTCAS(response_data?.tcasStationFrom?.tcas?.name);
          
          settcasStationFrom(response_data.tcasStationFrom?.id || '');
          settcasStationTo(response_data.tcasStationTo?.id || '');
          setSelectedSection(response_data?.faultyStation?.section?.id);
          await fetchStation(response_data?.faultyStation?.section?.id);
          setFaultyStation(response_data?.faultyStation?.id);
          setTotalKms(response_data?.totalKms);
        
          setlocoTCASPowerStatus(response_data.locoTcasPowerStatus || '');
          setTotalKms(response_data?.totalKms);
        
          setIssueCategory(response_data.issueCategory?.id || '');
          setTripStartTime(response_data.tripStartTime || '');
          setTripEndTime(response_data.tripEndTime || '');

          setsignalCorrespondence(response_data.signalCorrespondence || '');
          setcriticalityLevel(response_data.criticalityLevel || '');
          setpossibleIssue(response_data.possibleIssue?.id || '');
          settpossibleRootCause(response_data.possibleRootCause?.id || '');
        
          setBriefDescription(response_data.briefDescription || '');
          setRootCauseDescription(response_data.rootCauseDescription || '');
          setOpen(props.buttonFormState);
          setUserId(props.userId);
          
          const diffInHours = dayjs(response_data.tripEndTime).diff(dayjs(response_data.tripStartTime), 'hour', true);
          setTotalHrs(diffInHours.toFixed(2));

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
    setSectionFirm('');
    setTCAS('');
    settcasStationFrom('');
    settcasStationTo('');
    setSelectedSection('')
    setSelectedStation('');
    setFaultyStation('');
    setTotalKms('');
    setTotalKms('');
    setIssueCategory('');
    setTripStartTime('');
    setTripEndTime('');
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

  const fetchStation = async (sectionId) => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/station/getAllStationsBySection/${sectionId}`, {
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

  const handleSectionChange = async (event) => {
    const sectionId = event.target.value;
    setSelectedSection(sectionId);
    fetchStation(sectionId);
  };

  const formatForBackend = (date) => {
    return date ? dayjs(date).format('YYYY-MM-DDTHH:mm:ss') : '';
  };

  const handleStationChange = (event) => {
    const stationId = event.target.value;
    setFaultyStation(stationId);

    const selectedStationInfo = stations.find(station => station.id === stationId);
    if (selectedStationInfo) {
      setSectionFirm(selectedStationInfo.name); // Example, adjust as per your API response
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
    // Fetch sections
    const fetchSections = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/section/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSections(response.data.data);
      } catch (error) {
        console.error('Error fetching sections:', error.message);
      }
    };

    fetchSections();
  }, []);

  const calculateTotalHrs = (startTime, endTime) => {
    if (startTime && endTime) {
      const diffInHours = dayjs(endTime).diff(dayjs(startTime), 'hour', true);
      setTotalHrs(diffInHours.toFixed(2)); // Keeping two decimal places for accuracy
    }
  };

  const handleStartTimeChange = (newDate) => {
    setTripStartTime(newDate);
    calculateTotalHrs(newDate, tripEndTime);
  };

  const handleEndTimeChange = (newDate) => {
    setTripEndTime(newDate);
    calculateTotalHrs(tripStartTime, newDate);
  };

 
  const handleExistingClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenExistingAlert(false);
  };

  const handleSMSOperatorChange = (event) => {
    setState({ ...state, [event.target.name]: event.target.value });
  };

  const handleDateChange = (newDate) => {
    // Format the date to YYYY-MM-DD for backend submission
    const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
    setTripDate(formattedDateForBackend);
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
              <Grid item lg={12}>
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
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid item lg={12}>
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
              <Grid item lg={12}>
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
             
               <Grid item lg={12}>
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
              <Grid item lg={12}>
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
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> TCAS StationFrom</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="tcasStationFrom"
                    // value={state?.tcasStationFrom?.id}
                    value={tcasStationFrom}
                    // value={data.loco?.locoNo || ''}
                    label="Select tcasStationFrom"
                    // onChange={handleChange}
                    onChange={(e) => settcasStationFrom(e.target.value)}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please TcasStationFrom']}
                  >
                    <MenuItem value=""></MenuItem>
                    {tcasStationfrom.map((item) => (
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
                  <InputLabel id="demo-select-small-label"> TCAS StationTo</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="tcasStationTo"
                    // value={state?.tcasStationTo?.id}
                    value={tcasStationTo}
                    label="Select TCAS StationTo"
                    // onChange={handleChange}
                    onChange={(e) => settcasStationTo(e.target.value)}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please TCAS StationTo']}
                  >
                    <MenuItem value=""></MenuItem>
                    {tcasStationto.map((item) => (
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
                  <InputLabel id="select-section-label">Select Section</InputLabel>
                  <Select
                    labelId="select-section-label"
                    id="select-section"
                    name="section"
                    value={selectedSection}
                    // value={section}
                    onChange={handleSectionChange}
                    label="Select Section"
                    fullWidth
                  // required
                  >
                    <MenuItem value=""></MenuItem>
                    {sections.map((section) => (
                      <MenuItem key={section.id} value={section.id}>
                        {section.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="select-station-label">Select Station</InputLabel>
                  <Select
                    labelId="select-station-label"
                    id="select-station"
                    name="faultyStation"
                    value={faultyStation}
                    onChange={handleStationChange}
                    label="Select Station"
                    fullWidth
                  // required
                  >
                    <MenuItem value=""></MenuItem>
                    {stations.map((station) => (
                      <MenuItem key={station.id} value={station.id}>
                        {station.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="sectionfirm"
                  label="Section Firm"
                  value={sectionFirm}
                  disabled
                  fullWidth
                  required
                />
              </Grid>


              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Loco TCAS PowerStatus</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="locoTcasPowerStatus"
                    value={locoTcasPowerStatus || ''}
                    // value={data.loco?.locoNo || ''}
                    label="Select Loco TCAS PowerStatus"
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
                  label="TCAS"
                  value={tcas}
                  disabled
                  fullWidth
                  required
                />


              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DateTimePicker
                      label="Trip Start Time"
                      renderInput={(props) => <TextField_6 {...props} required />}
                      value={tripStartTime ? dayjs(tripStartTime) : null}
                      onChange={handleStartTimeChange}
                      name="tripStartTime"
                      format="DD/MM/YYYY hh:mm A"
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DateTimePicker
                      label="Trip End Time"
                      renderInput={(props) => <TextField_6 {...props} required />}
                      // value={tripEndTime}
                      value={tripEndTime ? dayjs(tripEndTime) : null}
                      onChange={handleEndTimeChange}
                      name="tripEndTime"
                      format="DD/MM/YYYY hh:mm A"
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="totalHrs"
                  label="Total Hrs"
                  onChange={(e) => setTotalHrs(e.target.value)}
                  value={totalHrs}
                  validators={['required']}
                // errorMessages={['this field is required']}
                />
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="totalKms"
                  label="TotalKms"
                  // onChange={handleChange}
                  onChange={(e) => setTotalKms(e.target.value)}
                  value={totalKms || ''}
                  validators={['required']}
                // errorMessages={['this field is required']}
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
                    <MenuItem selected value="0">Low</MenuItem>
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
              onChange={(e)=>setfileList(Array.from(e.target.files))}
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

export default memo(LocoMaintenanceTripForm);
