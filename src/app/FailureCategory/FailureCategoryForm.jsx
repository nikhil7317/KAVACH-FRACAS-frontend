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
  Select,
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

const FailureCategoryForm = (props) => {
  const [state, setState] = useState({});
  const [loading, setLoading] = React.useState(false); // Add loading state
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();
  const [failureSubCategories, setFailureSubCategories] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const today = dayjs();

  const handleSubmit = async () => {
    const token = JSON.parse(localStorage.getItem('token'));
    setLoading(true);

    try {
      const payload = {
        ...state,
        possibleRootCause: state.possibleRootCause ? { id: state.possibleRootCause } : null
      };

      let response;
      if (!user_id || user_id === '0') {
        response = await axios.post('/rootCauseSubCategory/', payload, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        setSuccessStatus('Failure Sub Category Added Successfully.');
      } else {
        response = await axios.put('/rootCauseSubCategory/',
          { ...payload, id: user_id },
          { headers: { 'Authorization': `Bearer ${token}` } }
        );
        setSuccessStatus('RootCause Updated Successfully.');
      }

      if (response.status === 200) {
        setOpenSuccessAlert(true);
        props.func({ form: false, table: true });
        setOpen(false);
        setState({});
      }
    } catch (error) {
      console.error('Submission error:', error);
      setErrorMessage(error.response?.data?.message || error.message || 'An error occurred');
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
  };

  const [open, setOpen] = useState(false);
  const serviceToken = JSON.parse(localStorage.getItem('token'));
  useEffect(() => {
    const user_id = props.userId;

    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getRootCauseData() {
        try {
          const token = serviceToken;
          const response = await axios.get(`/rootCauseSubCategory/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const response_data = response.data.data;

          // Transform the possibleRootCause object to just the ID
          setState({
            ...response_data,
            possibleRootCause: response_data.possibleRootCause?.id || ''
          });

          setOpen(props.buttonFormState);
          setUserId(user_id);
        } catch (error) {
          console.error('Error fetching data:', error);
          setOpenErrorAlert(true);
        }
      }
      getRootCauseData();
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
    setState({ ...state, [name]: value });
  };



  const { name, possibleRootCause } = state;

  useEffect(() => {
    const fetchSubCategory = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/possibleRootCause/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        setFailureSubCategories(response.data.data);
      } catch (error) {
        console.error('Error fetching categories:', error.message);
      }
    };

    fetchSubCategory();
  }, []);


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
                  <InputLabel id="demo-select-small-label">Select Failure Category</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="possibleRootCause"
                    // value={possibleRootCause?.id || ''}
                    // value={possibleRootCause || ''}
                    value={state.possibleRootCause || ''}
                    label="Select Failure Category"
                    // onChange={(e) => setCategory(e.target.value)}
                    onChange={handleChange}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please Select Designation']}
                  >
                    <MenuItem value=""></MenuItem>
                    {failureSubCategories.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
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
                {/* <Button color="primary" variant="contained" type="submit">
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                </Button> */}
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
        {/* <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          Error Occurred!
        </Alert> */}
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default FailureCategoryForm;
