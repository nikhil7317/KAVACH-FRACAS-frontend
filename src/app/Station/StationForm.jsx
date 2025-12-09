import {
  Button,
  Grid,
  Icon,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  MenuItem,
  FormControl, Select,
  InputLabel,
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



const StationForm = (props) => {
  const [state, setState] = useState({});
  const [loading, setLoading] = React.useState(false); // Add loading state
  const [name, setName] = useState('');
  const [firm, setFirm] = useState('');
  // const [tcas, setTCAS] = useState('');
  const [code, setCode] = useState('');
  const [section, setSection] = useState('');
  const [division, setDivision] = useState('');
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();
  const [divisions, setDivisions] = useState([]);
  const [sections, setSections] = useState([]);
  const [station_id, setStationId] = useState();
  const [firms, setFirms] = useState([]);
  // const [tcas1, setTCAS1] = useState([]);
  const [zoneId, setZoneId] = useState(10);
  const [tcassubsysid, setTCASSubsysId] = useState("");
  const [zones, setZones] = useState([]);
  const today = dayjs();

  // Set Errors For select//

  const [errors, setErrors] = useState({
  // tcas: false,
  division: false,
  firm: false,
  zone: false,
  });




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

        //console.log('Sections: ', response.data.data);

        setSections(response.data.data);
      } catch (error) {
        console.error('Error fetching sections:', error.message);
      }
    };

    fetchSections();
  }, []);

  useEffect(() => {
    // Fetch sections
    const fetchDivisions = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get(`/division/getAllDivisionByZone/${zoneId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        //console.log('Sections: ', response.data.data);
       debugger;
        setDivisions(response.data.data);
      } catch (error) {
        console.error('Error fetching sections:', error.message);
      }
    };

    fetchDivisions();
  }, []);

  // useEffect(() => {
  //   // Fetch sections
  //   const fetchTCAS = async () => {
  //     try {
  //       const token = serviceToken;
  //       const response = await axios.get('/tcas/', {
  //         headers: {
  //           'Authorization': `Bearer ${token}`,
  //           'Content-Type': 'application/json'
  //         }
  //       });
  //       setTCAS1(response.data.data);
  //     } catch (error) {
  //       console.error('Error fetching sections:', error.message);
  //     }
  //   };

  //   fetchTCAS();
  // }, []);

  useEffect(() => {
    // Fetch sections
    const fetchFirms = async () => {
      try {
       
        const token = serviceToken;
        const response = await axios.get('/firm/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('FirmList: ', response.data.data);

        setFirms(response.data.data);
      } catch (error) {
        console.error('Error fetching sections:', error.message);
      }
    };

    fetchFirms();
  }, []);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    // const isTcasValid = validateField('tcas', tcas);
    const isZoneValid = validateField('zone', zoneId);
    const isDivisionValid = validateField('division', division);
    const isFirmValid = validateField('firm', firm);

     if ( !isDivisionValid || !isFirmValid) return;

    const token = JSON.parse(localStorage.getItem('token'));
    try {
      setLoading(true); // Start loading
      let response;
      // Check if user_id is a valid number and not '0' or undefined
      if (!station_id || station_id === '0') {
        // Create a new station
        response = await axios.post('/station/', {
          name,
          division: {
            id: parseInt(division)
          },
          firm: {
            id: parseInt(firm),
          },
          code,
          tcassubsysid,
          // tcas: {
          //   id: parseInt(tcas),
          // }


        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('Station Added Successfully.');
      } else {
        // Update the existing user
        response = await axios.put('/station/', {
          name,
          division: {
            id: parseInt(division)
          },
          firm: {
            id: parseInt(firm),
          },
          code,
          // tcas: {
          //   id: parseInt(tcas),
          // }, id: station_id,
          // tcassubsysid,
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('Station Updated Successfully.');
      }

      if (response.status === 200) {

        setOpenSuccessAlert(true);

        props.func({ form: false, table: true });

        setOpen(false);
        setName('');
        // setTCAS('');
        setDivision('');
        setFirm('');
        setCode('');
        setOpen(props.buttonFormState);
        setStationId(props.userId);
        // setState({});

      } else {

        setOpenErrorAlert(true);
      }
    } catch (error) {
      setOpen(false);
    }
    finally {
      setLoading(false); // Stop loading in all cases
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
    const stationId = props.userId;

    if (!stationId || stationId === '0') {
      setOpen(props.buttonFormState);
    } else {
      async function getStationData() {
        try {
          const token = serviceToken;
          const response = await axios.get(`/station/${stationId}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }

          });
          const response_data = response.data.data;

          setName(response_data.name);
          setTCASSubsysId(response_data.tcassubsysid);
          // setTCAS(response_data.tcas?.id);
          setDivision(response_data.division?.id);
          setFirm(response_data.firm?.id);
          setCode(response_data.code);
          setOpen(props.buttonFormState);
          setStationId(props.userId);
        } catch (error) { }
      }
      getStationData();
    }
  }, [props]); //

  //validateField
  const validateField = (field, value) => {
  if (!value) {
    setErrors((prev) => ({ ...prev, [field]: true }));
    return false;
  } else {
    setErrors((prev) => ({ ...prev, [field]: false }));
    return true;
  }
};


  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setState({});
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
                {/* <FormControl fullWidth> */}
                <TextField
                  type="text"
                  name="name"
                  label="Name"
                  onChange={(e) => setName(e.target.value)}
                  value={name || ''}
                validators={['required']}
                 errorMessages={['this field is required']}
                />
                {/* </FormControl> */}
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                {/* <FormControl fullWidth> */}
                <TextField
                  type="text"
                  name="code"
                  label="Code"
                  onChange={(e) => setCode(e.target.value)}
                  value={code || ''}
                 validators={['required']}
                errorMessages={['this field is required']}
                />
                {/* </FormControl> */}
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                {/* <FormControl fullWidth> */}
                <TextField
                  type="text"
                  name="tcassubsysid"
                  label="Kavach Station Id"
                  onChange={(e) => setTCASSubsysId(e.target.value)}
                  value={tcassubsysid || ''}
                 validators={['required']}
                 errorMessages={['this field is required']}
                />
                {/* </FormControl> */}
              </Grid>
              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 170 }} fullWidth error={errors.zone} >
                  <InputLabel id="division-select-label">Select Zone</InputLabel>
                  <Select
                    labelId="division-select-label"
                    id="division-select"
                    value={zoneId}
                    onChange={(e) => {
                      setZoneId(e.target.value);
                      validateField('zone', e.target.value);

                    }}
                    label="Select Zone"
                    
                  >
                    {/* <MenuItem value={0}>Select Zone</MenuItem> */}
                    {zones.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.zone && <FormHelperText>Please select Zone</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item lg={6}>

                <FormControl sx={{ minWidth: 170 }} fullWidth error={errors.division}>
                  <InputLabel id="demo-select-small-label"> Select Division</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="division"
                    value={division}
                    label="Select Division"
                    onChange={(e) => {
                       setDivision(e.target.value);
                       validateField('division', e.target.value);
                    }}
                    fullWidth
                  // required
                  // errorMessages={['this field is required']}
                  >
                    <MenuItem value=""></MenuItem>
                    {divisions.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.division && <FormHelperText>Please select Division</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item lg={6}>

                <FormControl sx={{ minWidth: 170 }} fullWidth error={errors.firm}>
                  <InputLabel id="demo-select-small-label"> Select Firm</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="firm"
                    value={firm}
                    label="Select Firm"
                    onChange={(e) =>{
                      setFirm(e.target.value); 
                      validateField('firm', e.target.value);
                    }}
                    fullWidth
                  // required
                  // errorMessages={['this field is required', 'Please Select Designation']}
                  >
                    <MenuItem value=""></MenuItem>
                    {firms.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                    {errors.firm && <FormHelperText>Please select Firm</FormHelperText>}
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
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          Error Occurred!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default StationForm;
