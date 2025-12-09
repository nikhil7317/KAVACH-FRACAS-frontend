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
  CircularProgress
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

const Select = styled(TextValidator)(() => ({
  width: '500px',
  marginBottom: '16px'
}));

const DesignationForm = (props) => {
  const [state, setState] = useState({});
  const [loading, setLoading] = React.useState(false);
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [validationError, setValidationError] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();
  const [user_id, setUserId] = useState();
  const today = dayjs();

  // Add validation rules when component mounts
  useEffect(() => {
    ValidatorForm.addValidationRule('isRequired', (value) => {
      if (value === '' || value === null || value === undefined) {
        return false;
      }
      return true;
    });
    
    return () => {
      // Clean up validation rules when component unmounts
      ValidatorForm.removeValidationRule('isRequired');
    };
  }, []);

  const handleSubmit = async () => {
    // Check if both fields are filled
    if (!state.name || !state.title) {
      setValidationError(true);
      setOpenErrorAlert(true);
      return;
    }

    const token = JSON.parse(localStorage.getItem('token'));

    try {
      setLoading(true);
      let response;

      if (!user_id || user_id === '0') {
        response = await axios.post('/designation/', state, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        setSuccessStatus('Designation Added Successfully.');
      } else {
        response = await axios.put(
          '/designation/',
          { ...state, id: user_id },
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        );
        setSuccessStatus('Designation Updated Successfully.');
      }

      if (response.status === 200) {
        props.func({ form: false, table: true });
        setOpenSuccessAlert(true);
        setOpen(false);
        setState({});
        setValidationError(false);
      } else {
        setOpenErrorAlert(true);
      }
    } catch (error) {
      console.error('Error in submission:', error);
      setOpenErrorAlert(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
    setValidationError(false);
  };

  const [open, setOpen] = useState(false);
  const serviceToken = JSON.parse(localStorage.getItem('token'));
  
  useEffect(() => {
    const user_id = props.userId;

    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getDesignationData() {
        try {
          const token = serviceToken;
          const response = await axios.get(`/designation/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const response_data = response.data.data;
          setState(response_data);
          setOpen(props.buttonFormState);
          setUserId(props.userId);
        } catch (error) { }
      }
      getDesignationData();
    }
  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setState({});
    props.func({ form: false, table: false });
  };

  const handleChange = (event) => {
    setState({ ...state, [event.target.name]: event.target.value });
  };

  const { name, title } = state;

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
                    errorMessages={['This field is required']}
                  />
                </FormControl>
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    type="text"
                    name="title"
                    label="Title"
                    onChange={handleChange}
                    value={title || ''}
                    validators={['required']}
                    errorMessages={['This field is required']}
                  />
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
          {validationError ? 'Please fill all required fields' : 'Error Occurred!'}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default DesignationForm;