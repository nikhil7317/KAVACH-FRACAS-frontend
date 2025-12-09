// Division Form //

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
  InputLabel,
  FormControl,
  CircularProgress,
  Select,
  FormHelperText,
} from '@mui/material';
import { Span } from 'app/components/Typography';
import { useEffect, useState } from 'react';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import dayjs from 'dayjs';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider, DatePicker, DateTimePicker, TimePicker } from '@mui/x-date-pickers';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const TextField = styled(TextValidator)(() => ({
  width: '550px',
  marginBottom: '16px'
}));

// const Select = styled(TextValidator)(() => ({
//   width: '500px',
//   marginBottom: '16px'
// }));

const DivisionForm = (props) => {
  const [state, setState] = useState({
    "name": "",
    "code": "",
    "zone": {
      "id": ""
    }
  });
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();
  const [zones, setZones] = useState([]);
  const [zoneId, setZoneId] = useState('');
  const [loading, setLoading] = React.useState(false); // Add loading state

  const [user_id, setUserId] = useState();

  const today = dayjs();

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

  // Handle Submit
  const handleSubmit = async () => {
    const token = JSON.parse(localStorage.getItem('token'));
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    try {
      setLoading(true); // Start loading

      let response;
      if (!user_id || user_id === '0') {
        // Create a new division
        response = await axios.post('/division/', state, { headers });
        setSuccessStatus('Division Added Successfully.');
      } else {
        // Update an existing division
        response = await axios.put('/division/', { ...state, id: user_id }, { headers });
        setSuccessStatus('Division Updated Successfully.');
      }

      if (response.status === 200) {
        props.func({ form: false, table: true });
        setOpenSuccessAlert(true);
        setOpen(false);
        setState({}); // Reset form state
      } else {
        setOpenErrorAlert(true);
      }
    } catch (error) {
      console.error('Error in submission:', error); // Log the error
      setOpenErrorAlert(true); // Notify user of the failure
    } finally {
      setLoading(false); // Stop loading in all cases
    }
  };

  //   const token = JSON.parse(localStorage.getItem('token'));
  //   let response;
  //   try {
  //     // Check if user_id is a valid number and not '0' or undefined
  //     if (!user_id || user_id === '0') {
  //       // Create a new user
  //       response = await axios.post('/division/', state, {
  //         headers: {
  //           'Authorization': `Bearer ${token}`,
  //           'Content-Type': 'application/json'
  //         }
  //       });
  //       setSuccessStatus('Division Added Successfully.');
  //     } else {
  //       // Update the existing user
  //       response = await axios.put('/division/', { ...state, id: user_id }, {
  //         headers: {
  //           'Authorization': `Bearer ${token}`,
  //           'Content-Type': 'application/json'
  //         }
  //       });
  //       setSuccessStatus('Division Updated Successfully.');
  //     }

  //     if (response.status === 200) {

  //       setOpenSuccessAlert(true);

  //       props.func({ form: false, table: true });

  //       setOpen(false);
  //       setState({});

  //     } else {

  //       setOpenErrorAlert(true);
  //     }
  //   } catch (error) {
  //     setOpen(false);
  //   }
  // };

  // Validator Form //


  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const [open, setOpen] = useState(false);
  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    const user_id = props.userId;

    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getDivisionData() {
        try {

          const token = serviceToken;
          const response = await axios.get(`/division/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const response_data = response.data.data;
          setState(response_data);
          setZoneId(response_data.zone?.id || '');
          setOpen(props.buttonFormState);
          setUserId(props.userId);
        } catch (error) {
          console.error('Error fetching division data:', error);
        }
      }
      getDivisionData();
    }
  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setState({
      name: '',
      code: '',
      zone: { id: '' }
    });
    setZoneId('');
    props.func({ form: false, table: false });
  };

  const handleChange = (event) => {
    // event.persist();
    setState({ ...state, [event.target.name]: event.target.value });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = value.replace(/[^a-zA-Z0-9]/g, '');
    setState(prev => ({
      ...prev,
      [name]: sanitizedValue
    }));
  };


  const handlePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text/plain');
    // Remove any non-digit characters from the pasted text
    const newValue = pastedText.replace(/[^a-zA-Z0-9]/g, '');;
    // Insert the cleaned value into the input field
    navigator.clipboard.writeText('insertText', false, newValue);
  };

  const { name, code } = state;

  return (
    <div>
      <Dialog open={open} onClose={handleDialogClose} aria-labelledby="form-dialog-title">
        <DialogTitle id="form-dialog-title" sx={{ color: 'black' }}>
          {props.title}
        </DialogTitle>

        <Box py="0px" />
        <DialogContent>
          <ValidatorForm onSubmit={handleSubmit} onError={() => null}>
            <Grid container spacing={2}>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    type="text"
                    name="name"
                    label="Name"
                    onChange={handleChange}
                    value={name || ''}
                    validators={['required']}
                    errorMessages={['this field is required']}
                  />


                </FormControl>
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    type="text"
                    name="code"
                    label="Code"
                    onChange={handleChange}
                    value={code || ''}
                    validators={['required']}
                    errorMessages={['this field is required']}
                  />
                  <Grid item lg={12}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="division-select-label">Select Zone</InputLabel>
                      <Select
                        labelId="division-select-label"
                        id="division-select"
                        value={zoneId}
                        onChange={(e) => {
                          const selectedId = e.target.value;
                          setZoneId(selectedId);
                          setState(prev => ({
                            ...prev,
                            zone: {
                              ...prev.zone,
                              id: selectedId
                            }
                          }));
                        }}
                        label="Select Zone"


                      >{/* <MenuItem value={0}>Select Zone</MenuItem> */}
                        {zones.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.code}
                          </MenuItem>
                        ))}
                      </Select>
                      {!zoneId && (
                        <FormHelperText error>Please select a zone</FormHelperText>
                      )}
                    </FormControl>
                  </Grid>


                </FormControl>
              </Grid>
              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleDialogClose}
                  sx={{ mx: 0.5 }}
                >
                  Cancel
                </Button>
                <Button
                  color="primary"
                  variant="contained"
                  type="submit"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Icon>send</Icon>}
                >
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>
                    {loading ? 'Submitting...' : 'Submit'}
                  </Span>
                </Button>
              </Grid>
            </Grid>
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
          Please Select The Zone !
        </Alert>
      </Snackbar>
    </div>
  );
};

export default DivisionForm;
