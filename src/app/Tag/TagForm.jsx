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
  Select
} from '@mui/material';
import { Span } from 'app/components/Typography';
import { useEffect, useState } from 'react';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const TextField = styled(TextValidator)(() => ({
  width: '550px',
  marginBottom: '16px'
}));

const TagForm = (props) => {
  const [state, setState] = useState({
    tagNo: '',
    tagType: '',
    latitude: '',
    longitude: '',
    roadNo: '',
    section: '',
    station: { id: '' }
  });
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [stations, setStations] = useState([]);
  const [stationId, setStationId] = useState('');

   const [user_id, setUserId] = useState();

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const token = JSON.parse(localStorage.getItem('token'));
        const response = await axios.get('/station/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setStations(response.data.data);
      } catch (error) {
        console.error('Error fetching stations:', error);
      }
    };
    fetchStations();
  }, []);

useEffect(() => {
   const user_id = props.userId;
  if (user_id && user_id !== '0') {
    async function getTagData() {
      try {
        const token = JSON.parse(localStorage.getItem('token'));
        const response = await axios.get(`/tag/${user_id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const response_data = response.data.data;
          setState(response_data);
          setStationId(response_data.station.id); 
        setState(response_data);
      } catch (error) {
        console.error('Error fetching tag data:', error);
      }
    }
    getTagData();
  } else {
    setState({ tagNo: '', tagType: '', latitude: '', longitude: '', roadNo: '', section: '', station: { id: '' } });
    setStationId('');
  }
}, [props]);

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
      // Create a new tag
      response = await axios.post('/tag/', state, { headers });

      if (response.status === 200) {
        setSuccessStatus('Tag Added Successfully.');
      } else {
        setOpenErrorAlert(true);
        return;
      }
    } else {
      // Update the existing tag
      response = await axios.put(`/tag/`, { ...state, id: user_id }, { headers });

      if (response.status === 200) {
        setSuccessStatus('Tag Updated Successfully.');
      } else {
        setOpenErrorAlert(true);
        return;
      }
    }

    props.func({ form: false, table: true });

    setOpenSuccessAlert(true);
    setOpen(false);
    setState({
      tagNo: '',
      tagType: '',
      latitude: '',
      longitude: '',
      roadNo: '',
      section: '',
      station: { id: '' }
    });
      setStationId('');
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
  };

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setState({ tagNo: '', tagType: '', latitude: '', longitude: '', roadNo: '', section: '', station: { id: '' } });
      setStationId('');
    props.func({ form: false, table: false });
  };
   const handleStationChange = (event) => {
    const selectedStationId = event.target.value;
    setStationId(selectedStationId);
    setState({ ...state, station: { id: selectedStationId } }); 
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setState({ ...state, [name]: value });
  };

  useEffect(() => {
    setOpen(props.buttonFormState);
  }, [props.buttonFormState]);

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
      {/** Tag No */}
      <Grid item xs={12}>
        <TextValidator
  fullWidth
  name="tagNo"
  label="Tag No"
  value={state.tagNo || ''}
  onChange={handleChange}
  validators={['required', 'matchRegexp:^\\d{1,10}$']}
  errorMessages={['This field is required', 'Only digits allowed (max 10)']}
  inputProps={{ maxLength: 10 }} 
/>

      </Grid>

      {/** Tag Type */}
      <Grid item xs={12}>
        <TextValidator
          fullWidth
          name="tagType"
          label="Tag Type"
          value={state.tagType || ''}
          onChange={handleChange}
          validators={['required', 'maxStringLength:10']}
          errorMessages={['This field is required', 'Maximum 10 characters allowed']}
           inputProps={{ maxLength: 10 }} 
        />
      </Grid>

      {/** Latitude */}
      <Grid item xs={12}>
        <TextValidator
          fullWidth
          name="latitude"
          label="Latitude"
          value={state.latitude || ''}
          onChange={handleChange}
          validators={['required', 'matchRegexp:^\\d*\\.?\\d+$']}
          errorMessages={['This field is required', 'Only numeric values allowed']}
        />
      </Grid>

      {/** Longitude */}
      <Grid item xs={12}>
        <TextValidator
          fullWidth
          name="longitude"
          label="Longitude"
          value={state.longitude || ''}
          onChange={handleChange}
          validators={['required', 'matchRegexp:^\\d*\\.?\\d+$']}
          errorMessages={['This field is required', 'Only numeric values allowed']}
        />
      </Grid>

      {/** Road No */}
      <Grid item xs={12}>
        <TextValidator
          fullWidth
          name="roadNo"
          label="Road No"
          value={state.roadNo || ''}
          onChange={handleChange}
          validators={['required']}
          errorMessages={['This field is required']}
          inputProps={{ maxLength: 50 }} 
        />
      </Grid>

      {/** Section */}
      <Grid item xs={12}>
        <TextValidator
          fullWidth
          name="section"
          label="Section"
          value={state.section || ''}
          onChange={handleChange}
          validators={['required']}
          errorMessages={['This field is required']}
           inputProps={{ maxLength: 30 }} 
        />
      </Grid>

      {/** Station Dropdown */}
      <Grid item xs={12}>
        <FormControl fullWidth required>
          <InputLabel id="station-select-label">Station ID</InputLabel>
          <Select
            labelId="station-select-label"
            id="station-select"
            value={stationId}
            onChange={handleStationChange} 
            label="Station"
          >
            <MenuItem value=""></MenuItem>
            {stations.map((station) => (
              <MenuItem key={station.id} value={station.id}>
                {station.code}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      {/** Action Buttons */}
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
          Error Occurred!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default TagForm;