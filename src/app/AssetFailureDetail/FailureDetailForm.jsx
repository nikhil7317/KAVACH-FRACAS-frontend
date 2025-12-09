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

} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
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

const FailureDetailForm = (props, userId) => {

  const [doc, setDOC] = useState('');
  const [locoId, setLocoId] = useState(0);

  const [stations, setStations] = useState([]);
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [existingText, setExistingText] = useState();
  const [openExistingAlert, setOpenExistingAlert] = useState();
 
  const [stationId, setStationId] = useState(0);
  const [divisionId, setDivisionId] = useState(0);
 
  
    const [fromDate, setFromDate] = useState('2024-09-15');
    const[dateofinitialization,setDateofInitialization]=useState(null);
    const[restoredDate,setRestoredDate]=useState(null);
  const [selectedValue, setSelectedValue] = useState("");



  const fileInputRef = React.useRef(null);

  const handleIconClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const [data, setData] = useState({

    year: '',
    frequency: '',
    stationId: {
      id: '',
    },
    divisionId: '',
    locoId: {
      id: '',
    },
    briefDesc:'',


  });

  const handleSubmit = async () => {

    const token = JSON.parse(localStorage.getItem('token'));
    let response;
    try {   
      const assetData = {
        divisionId,
        "year":data.year,
       stationId,
        "locoId": {
          "id": locoId
        },
        frequency:data.frequency,
        briefDesc:data.briefDesc,
      };

      if (!user_id || user_id === '0') {

        await axios.post('/maint/add', { ...assetData }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }).then(response => {

          if (response.data.status === 200) {

            setSuccessStatus('Station Maintenance Added Successfully...');
            setOpenSuccessAlert(true);
            props.func({ form: false, table: true });
            setOpen(false);

            setData({

            });

          } else {

            setOpenErrorAlert(true);
          }
        })
          .catch(error => {

            setOpenErrorAlert(true);
            console.error('Error:', error);
          });

      } else {

        await axios.post('/asset/', { ...assetData, id: user_id }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }).then(response => {

          if (response.data.status === 200) {

            setSuccessStatus('Asset Updated Successfully.');
            setOpenSuccessAlert(true);
            props.func({ form: false, table: true });
            setOpen(false);

            setData({

            });

          } else {

            setOpenErrorAlert(true);
          }
        })
          .catch(error => {

            setOpenErrorAlert(true);
            console.error('Error:', error);
          });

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

  const handleChange = (event, newValue) => {

    const { name, value } = event.target;

    if (name === "warrantyPeriod" || name === "codalLife" || name === "latitude" || name === "longitude") {

      // Allow only numeric values with optional decimal points
      const regex = /^[0-9]*\.?[0-9]{0,5}$/;

      // Check if the value is valid before updating the state
      if (regex.test(value)) {
        setData({
          ...data,
          [name]: value, // Dynamically set the field value based on its name
        });
      }

    } else {

      setData({
        ...data,
        [name]: value, // Dynamically set the field value based on its name
      });
    }
  };

  const [open, setOpen] = useState(false);


  useEffect(() => {
    const user_id = props.userId;

    // getFirmList();

    const buttonFormState = props.buttonFormState;
    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getAssetData() {
        try {

          const serviceToken = JSON.parse(localStorage.getItem('token'));

          const response = await axios.get(`/asset/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${serviceToken}`,
              'Content-Type': 'application/json'
            }
          });

          const response_data = response.data.data;

          //console.log(response_data);

          setData((prevState) => ({
            ...prevState,
            assetName: response_data.assetName,
            assetId: response_data.assetId,
            assetType: response_data.assetType,
            section: response_data.station.section.id,
            station: response_data.station,
            oem: response_data.firm.id,
            location: response_data.location,
            latitude: response_data.latitude,
            longitude: response_data.longitude,
            doc: response_data.doc,
            codalLife: response_data.codalLife,
            warrantyPeriod: response_data.warrantyPeriod,
          }));

          fetchStation(response_data.station.section.id);

          setOpen(props.buttonFormState);
          setUserId(props.userId);

        } catch (error) { }
      }
      getAssetData();
    }
  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setSelectedValue('');
    setData({});
    props.func({ form: false, table: false });
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleExistingClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenExistingAlert(false);
  };

  const handleDateChange = (newDate) => {
    const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
    setDOC(formattedDateForBackend);
  };

  const fetchStation = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/station/`, {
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
  const handleFromDateChange = (newDate) => {
    // Formatting the date to YYYY-MM-DD
    const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setFromDate(formattedDate);
  };
 const handleDateofInitializationChange = (newDate)=>{
  const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
    setDateofInitialization(formattedDate);
 }
const handleRestoredDateChange = (newDate) =>{
  const formattedDate = dayjs(newDate).format('YYYY-MM-DD');
  setRestoredDate(formattedDate);
}


  useEffect(() => {

    fetchStation();
  }, []);



  return (
    <div>
      <Dialog open={open} onClose={handleDialogClose} aria-labelledby="form-dialog-title" maxWidth='md'>
        <DialogTitle id="form-dialog-title" sx={{ color: 'black' }}>
          {props.title}
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmit} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
            
              <Grid item lg={4}>
           
           
                               <FormControl sx={{ minWidth: 170 }} fullWidth>
                                 <LocalizationProvider dateAdapter={AdapterDayjs}>
                                   <DatePicker
                                     label=" Date"
                                     renderInput={(props) => <TextField_6 {...props} required />}
                                     // value={tripDate || ''}
                                     value={fromDate ? dayjs(fromDate) : null}
                                     // value={fromDate || ''}
                                     onChange={handleFromDateChange}
           
                                     name="fromDate"
                                     format="DD-MM-YYYY"
                                   />
                                 </LocalizationProvider>
                               </FormControl>
                             </Grid>



              <Grid item lg={4}>
                <TextField_6
                  type="text"
                  name="Failure Failed"
                  label="Year"
                  onChange={handleChange}
                  value={data.failureFailed || ''}
                  // inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>
              <Grid item lg={4}>
                <TextField_6
                  type="text"
                  name="Oem"
                  label="OEM"
                  onChange={handleChange}
                  value={data.oem || ''}
                  // inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>
              <Grid item lg={4}>
                <TextField_6
                  type="text"
                  name="euipment"
                  label="Equipment"
                  onChange={handleChange}
                  value={data.equipment || ''}
                  // inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>
              <Grid item lg={4}>
                <TextField_6
                  type="text"
                  name="serialno"
                  label="Serial No"
                  onChange={handleChange}
                  value={data.serialno || ''}
                  inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>
              <Grid item lg={4}>
                <TextField_6
                  type="text"
                  name="reasonoffailure"
                  label="Reason of Failure"
                  onChange={handleChange}
                  value={data.reasonoffailure || ''}
                  // inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>
              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="period-label">Select TrainNo</InputLabel>
                  <Select
                    labelId="period-label"
                    id="frequency"
                    name="frequency"
                    value={data.frequency}
                    onChange={handleChange}
                    label="Select Frequency"
                    fullWidth
                  >

                    <MenuItem value="102">102</MenuItem>
                    <MenuItem value="103">103</MenuItem>
                    <MenuItem value="104">104</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
             


              <Grid item lg={4}>
           
           
           <FormControl sx={{ minWidth: 170 }} fullWidth>
             <LocalizationProvider dateAdapter={AdapterDayjs}>
               <DatePicker
                 label="Date of Initialization"
                 renderInput={(props) => <TextField_6 {...props} required />}
                 // value={tripDate || ''}
                 value={dateofinitialization ? dayjs(fromDate) : null}
                 // value={fromDate || ''}
                 onChange={handleDateofInitializationChange}

                 name="dateofinitialization"
                 format="DD-MM-YYYY"
               />
             </LocalizationProvider>
           </FormControl>
         </Grid>
         <Grid item lg={4}>
           
           
           <FormControl sx={{ minWidth: 170 }} fullWidth>
             <LocalizationProvider dateAdapter={AdapterDayjs}>
               <DatePicker
                 label="Restored Date"
                 renderInput={(props) => <TextField_6 {...props} required />}
                 // value={tripDate || ''}
                 value={restoredDate ? dayjs(fromDate) : null}
                 // value={fromDate || ''}
                 onChange={handleRestoredDateChange}

                 name="restoredDate"
                 format="DD-MM-YYYY"
               />
             </LocalizationProvider>
           </FormControl>
         </Grid>


            
          
           


              {/* Table */}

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

export default memo(FailureDetailForm);
