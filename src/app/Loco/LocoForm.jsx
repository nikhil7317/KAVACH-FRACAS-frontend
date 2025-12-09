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
  FormControl, Select,
  CircularProgress,
  FormHelperText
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

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const LocoForm = (props) => {
  const [state, setState] = useState({});
  const [locoNo, setLocoNo] = useState('');
  const [locoVersion, setLocoVersion] = useState('');
  const [firm, setFirm] = useState('');
  const [shed, setShed] = useState('');
  const [locoType, setLocoType] = useState('');
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();
  const [firms, setFirms] = useState([]);
  const [openDuplicateAlert, setOpenDuplicateAlert] = useState(false); // State for duplicate locoNo alert
  const [existingLocoNos, setExistingLocoNos] = useState([]);
  const [loading, setLoading] = React.useState(false); // Add loading state
  const [sheds, setSheds] = useState([]);
  const [locoTypes, setLocoTypes] = useState([]);
  const [user_id, setUserId] = useState();
  const today = dayjs();
  const [open, setOpen] = useState(false);
  // Validators//
  const [selectErrors, setSelectErrors] = useState({
    locoType: false,
    firm: false,
    shed: false
  });

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleSubmit = async () => {
  console.log("Submitting form...");

  let errors = {
    locoType: !locoType,
    firm: !firm,
    shed: !shed,
  };

  setSelectErrors(errors);
  if (errors.locoType || errors.firm || errors.shed) {
    console.log("Validation errors found.");
    return;
  }

  if ((!user_id || user_id === '0') && existingLocoNos.includes(locoNo)) {
    console.log("Duplicate locoNo found.");
    setOpenDuplicateAlert(true); 
    return;
  }

  const token = JSON.parse(localStorage.getItem('token'));
  let response;

  try {
    if (!user_id || user_id === '0') {
      // POST: Create new loco
      response = await axios.post('/loco/', {
        locoNo,
        locoType: { id: parseInt(locoType) },
        firm: { id: parseInt(firm) },
        shed: { id: parseInt(shed) },
        version: locoVersion,
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      setSuccessStatus('Loco Added Successfully.');
    } else {
      // PUT: Update existing loco
      response = await axios.put('/loco/', {
        locoNo,
        locoType: { id: parseInt(locoType) },
        firm: { id: parseInt(firm) },
        shed: { id: parseInt(shed) },
        version: locoVersion,
        id: user_id,
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      setSuccessStatus('Loco Updated Successfully.');
    }

    if (response.status === 200) {
      console.log("Form submission successful.");
      setOpenSuccessAlert(true);
      props.func({ form: false, table: true });
      setOpen(false);
      setLocoNo('');
      setFirm('');
      setShed('');
      setLocoVersion('');
      setLocoType('');
    } else {
      console.log("Form submission failed.");
      setOpenErrorAlert(true);
    }
  } catch (error) {
    console.error("Error during form submission:", error);
    setOpenErrorAlert(true);
  } finally {
    setLoading(false);
  }
};


  const handleClose = (event, reason) => {
    console.log("Closing Snackbar...");
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
    setOpenDuplicateAlert(false);
  };

  useEffect(() => {
    const user_id = props.userId;

    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getLocoData() {
        try {
          const token = serviceToken;
          const response = await axios.get(`/loco/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const response_data = response.data.data;

          setLocoNo(response_data.locoNo);
          console.log("loco no", response_data.locoNo)
          setFirm(response_data.firm?.id);
          setShed(response_data.shed?.id);
          setLocoVersion(response_data.version);
          setLocoType(response_data.locoType?.id);
          setOpen(props.buttonFormState);
          setUserId(props.userId);

          if (!existingLocoNos.includes(response_data.locoNo)) {
            setExistingLocoNos([...existingLocoNos, response_data.locoNo]);
          }
        } catch (error) {
          console.error("Error fetching loco data:", error);
        }
      }
      getLocoData();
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

  useEffect(() => {
    const fetchfirm = async () => {
      try {
        const response = await axios.get("/firm/");
        setFirms(response.data.data);
      } catch (error) {
        console.error('Error fetching firms:', error.message);
      }
    };
    fetchfirm();
  }, []);

  useEffect(() => {
    const fetchshed = async () => {
      try {
        const response = await axios.get("/shed/");
        setSheds(response.data.data);
      } catch (error) {
        console.error('Error fetching sheds:', error.message);
      }
    };
    fetchshed();
  }, []);

  useEffect(() => {
    const fetchlocoType = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/locoType/", {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setLocoTypes(response.data.data);
      } catch (error) {
        console.error('Error fetching loco types:', error.message);
      }
    };
    fetchlocoType();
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
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="locoNo"
                  label="LocoNo"
                  onChange={(e) => setLocoNo(e.target.value)}
                  value={locoNo || ''}
                  validators={['required']}
                  errorMessages={['this field is required']}
                />
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth error={selectErrors.locoType}>
                  <InputLabel id="select-firm-label">Select LocoType</InputLabel>
                  <Select
                    labelId="select-firm-label"
                    id="select-firm"
                    name="locoType"
                    value={locoType}
                    label="Select LocoType"
                    onChange={(e) => {
                      setLocoType(e.target.value);
                      setSelectErrors(prev => ({ ...prev, locoType: false }));
                    }}
                    fullWidth
                  >
                    <MenuItem value=""></MenuItem>
                    {locoTypes.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {selectErrors.locoType && (
                    <FormHelperText error>Please select a LocoType</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="locoVersion"
                  label="Loco Version"
                  onChange={(e) => setLocoVersion(e.target.value)}
                  value={locoVersion || ''}
                  validators={['required']}
                  errorMessages={['this field is required']}

                />
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth error={selectErrors.firm}>
                  <InputLabel id="select-firm-label">Select Firm</InputLabel>
                  <Select
                    labelId="select-firm-label"
                    id="select-firm"
                    name="firm"
                    value={firm}
                    label="Select Firm"
                    onChange={(e) => {
                      setFirm(e.target.value);
                      setSelectErrors(prev => ({ ...prev, firm: false }));
                    }}
                    fullWidth

                  >
                    <MenuItem value=""></MenuItem>
                    {firms.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {selectErrors.firm && (
                    <FormHelperText error>Please select Loco Type</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} error={selectErrors.shed}>
                  <InputLabel id="select-firm-label">Select Shed</InputLabel>
                  <Select
                    labelId="select-firm-label"
                    id="select-firm"
                    name="shed"
                    value={shed}
                    label="Select Shed"
                    onChange={(e) => {
                      setShed(e.target.value);
                      setSelectErrors(prev => ({ ...prev, shed: false }));
                    }}
                    fullWidth
                  >
                    <MenuItem value=""></MenuItem>
                    {sheds.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {selectErrors.shed && (
                    <FormHelperText error>Please select Loco Type</FormHelperText>
                  )}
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
        onClose={() => setOpenSuccessAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          {successStatus}
        </Alert>
      </Snackbar>
      <Snackbar
        open={openErrorAlert}
        autoHideDuration={3000}
        onClose={() => setOpenErrorAlert(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          loco number already exists!
        </Alert>
      </Snackbar>
      <Snackbar
        open={openDuplicateAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="warning" sx={{ width: '100%' }}>
          This .
        </Alert>
      </Snackbar>
    </div>
  );
};

export default LocoForm;