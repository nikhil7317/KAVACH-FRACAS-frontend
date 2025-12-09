import { Button, Grid, Icon, styled, Box, MenuItem, FormControl, Typography } from '@mui/material';
import { Span } from 'app/components/Typography';
import { useEffect, useState } from 'react';
import { Breadcrumb, SimpleCard } from 'app/components';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import { LoadingButton } from '@mui/lab';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const TextField = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '20px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const Configuration = (props) => {
  const [state, setState] = useState({});
  const [templateId, setTemplateId] = useState('');
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({});
  const [finalMessage, setFinalMessage] = useState('');
  const [success_status, setSuccessStatus] = useState('');
  const [error_status, setErrorStatus] = useState('');
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [existingText, setExistingText] = useState();

  const sessionData = JSON.parse(localStorage.getItem('sessionData'));
  var user_id = sessionData.user_id;
  var user_role = sessionData.user_role;

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    async function getUserData() {
      try {
        const response = await axios.post('/AppConfigDetails', {
          user_id
        });
        const response_data = response.data[0];
        // console.log(response_data);
        setState(response_data);
      } catch (error) {}
    }
    getUserData();
  };

  const handleUpdateSubmit = async () => {
    setLoading(true);

    var email = state.email;
    var password = state.password;
    var preserve_days = state.preserve_days;

    try {
      const response = await axios.post('/AddAppConfig', {
        email,
        password,
        preserve_days
      });

      if (response.data == 'success') {
        setSuccessStatus('User Data Updated Successfully.');
        setOpenSuccessAlert(true);
        // setState({});
        loadDataOnlyOnce();
      }
    } catch (error) {
      setLoading(false);
      setOpenErrorAlert(true);
    }
  };

  const handleChange = (event) => {
    event.persist();
    setState({ ...state, [event.target.name]: event.target.value });
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    props.func({ form: false, table: false });
  };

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

  const { password, email, preserve_days } = state;

  return (
    <Container>
      

      <Grid container spacing={2} alignItems="center" justifyContent="center">
        <Grid item lg={6}>
          <SimpleCard title="Email details to send threshold notification to users">
            <ValidatorForm onSubmit={handleUpdateSubmit} onError={() => null}>
              <Grid container spacing={2}>
                <Grid item lg={12}>
                  <TextField
                    type="email"
                    name="email"
                    label="Email"
                    value={email || ''}
                    onChange={handleChange}
                    validators={['required', 'isEmail']}
                    errorMessages={['this field is required', 'email is not valid']}
                  />
                </Grid>

                <Grid item lg={12}>
                  <TextField
                    type="text"
                    name="password"
                    label="Password"
                    value={password || ''}
                    onChange={handleChange}
                    validators={['required']}
                    errorMessages={['this field is required']}
                  />
                </Grid>

                <Grid item lg={12}>
                  <Typography> Number of days to preserve SMS Logs</Typography>
                </Grid>

                <Grid item lg={12}>
                  <TextField
                    type="text"
                    name="preserve_days"
                    label="Number of Days"
                    value={preserve_days || ''}
                    onChange={handleChange}
                    onInput={handleInputChange}
                    onPaste={handlePaste}
                  />
                </Grid>

                <Grid
                  item
                  lg={user_role && user_role === '0' ? 12 : 6}
                  justifyContent="flex-end"
                  alignItems="flex-end"
                  display="flex"
                >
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
                    <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Update</Span>
                  </Button>
                </Grid>
              </Grid>
            </ValidatorForm>
          </SimpleCard>
        </Grid>
      </Grid>

      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          {success_status}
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
    </Container>
  );
};

export default Configuration;
