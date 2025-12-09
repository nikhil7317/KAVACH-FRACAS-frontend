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
  FormControl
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

const RoleForm = (props) => {
  const [state, setState] = useState({});
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();

  const today = dayjs();

  // const handleSubmit = async () => {
  //   var name = state.name;





  //   var url_name = '';

  //   if (user_id == '0' || user_id === undefined) {
  //     url_name = 'AddRole';
  //     setSuccessStatus('SMS Configuration Added Successfully.');
  //   } else {
  //     url_name = 'UpdateSMSConfig';
  //     setSuccessStatus('SMS Configuration Updated Successfully.');
  //   }

  //   try {
  //     const response = await axios.post('/' + url_name, {
  //       sms_operator,
  //       no_of_sms,
  //       purchased_on,
  //       remarks,
  //       sno
  //     });

  //     if (response.data == 'success') {
  //       // setSuccessStatus('SMS Configuration saved successfully.');
  //       setOpenSuccessAlert(true);
  //       props.func({ form: false, table: true });
  //       setOpen(false);
  //       setState({});
  //     }
  //   } catch (error) {
  //     setOpenErrorAlert(true);
  //     props.func({ form: false, table: false });
  //     setOpen(false);
  //   }
  // };

  const handleSubmit = async () => {
    const token = JSON.parse(localStorage.getItem('token'));
    let response;
    try {
     
      // Check if user_id is a valid number and not '0' or undefined
      if (!user_id || user_id === '0') {
        // Create a new user
        response = await axios.post('/role/', state, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('Role Added Successfully.');
      } else {
        // Update the existing user
        response = await axios.put('/role/', { ...state, id: user_id }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('Role Updated Successfully.');
      }

      if (response.status === 200) {

        setOpenSuccessAlert(true);

        props.func({ form: false, table: true });

        setOpen(false);
        setState({});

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

  const [open, setOpen] = useState(false);
  const serviceToken = JSON.parse(localStorage.getItem('token'));
  useEffect(() => {
    const user_id = props.userId;

    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getUserData() {
        try {
          const token = serviceToken;
          const response = await axios.get(`/role/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const response_data = response.data.data;
          // console.log(response.data[0].purchased_on);
          setState(response_data);
          setOpen(props.buttonFormState);
          // setSno(props.sno);
          setUserId(props.userId);
        } catch (error) { }
      }
      getUserData();
    }
  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setState({});
    props.func({ form: false, table: false });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value.toUpperCase(),
    }));
  };
  // const handleDateChange = (date) => {
  //   setState({ ...state, [purchased_on_date]: date });
  //   setSelectedDate(date);
  // };

  const handleInputChange = (e) => {
    const value = e.target.value;
    // Remove any non-digit characters from the input value
    const newValue = value.replace(/\D/g, '');
    // Update the input value
    e.target.value = newValue;
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text/plain');
    // Remove any non-digit characters from the pasted text
    const newValue = pastedText.replace(/\D/g, '');
    // Insert the cleaned value into the input field
    navigator.clipboard.writeText('insertText', false, newValue);
  };

  const { name } = state;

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
                    value={state.name || ''}
                    inputProps={{ style: { textTransform: 'uppercase' } }}
                    validators={['required']}
                    errorMessages={['this field is required']}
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

                <Button color="primary" variant="contained" type="submit">
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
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
          Error Occurred!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default RoleForm;
