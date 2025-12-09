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
  Input,
  TextField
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

const AssetForm = (props, userId) => {

  const [doc, setDOC] = useState('');
  const [sections, setSections] = useState([]);
  const [stations, setStations] = useState([]);
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [existingText, setExistingText] = useState();
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [oemList, setOEMList] = useState([]);

  const [data, setData] = useState({
    assetName: '',
    assetId: '',
    assetType: '',
    section: '',
    station: '',
    oem: '',
    location: '',
    latitude: '',
    longitude: '',
    doc: '',
    codalLife: '',
    warrantyPeriod: ''
  });

  const handleSubmit = async () => {

    const token = JSON.parse(localStorage.getItem('token'));
    let response;
    try {

      //console.log("user_id-", user_id);

      const assetData = {
        "assetId": data.assetId,
        "assetName": data.assetName,
        "assetType": data.assetType,
        "station": {
          "id": data.station.id
        },
        "firm": {
          "id": data.oem
        },
        "location": data.location,
        "latitude": data.latitude,
        "longitude": data.longitude,
        "doc": doc,
        "codalLife": data.codalLife,
        "warrantyPeriod": data.warrantyPeriod
      };

      if (!user_id || user_id === '0') {

        await axios.post('/asset/', { ...assetData }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }).then(response => {

          if (response.data.status === 200) {

            setSuccessStatus('Asset Added Successfully.');
            setOpenSuccessAlert(true);
            props.func({ form: false, table: true });
            setOpen(false);

            setData({
              assetName: '',
              assetId: '',
              assetType: '',
              section: '',
              station: '',
              oem: '',
              location: '',
              latitude: '',
              longitude: '',
              doc: '',
              codalLife: '',
              warrantyPeriod: ''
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
              assetName: '',
              assetId: '',
              assetType: '',
              section: '',
              station: '',
              oem: '',
              location: '',
              latitude: '',
              longitude: '',
              doc: '',
              codalLife: '',
              warrantyPeriod: ''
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

    getFirmList();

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

  async function getFirmList() {
    const token = serviceToken;

    try {

      const response = await axios.get('/firm/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      //console.log('OEM List', response.data.data)
      if (response.data.status === '400' || response.data.status === undefined) {
        setOEMList({});

      } else {

        setOEMList(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {

    fetchStation();
  }, []);

  const handlePaste = (event, field) => {
    const pastedData = event.clipboardData.getData('Text');

    // Check for valid decimal format if needed
    if (!/^\d*\.?\d*$/.test(pastedData)) {
      event.preventDefault();  // Prevent invalid data from being pasted
    } else {
      // Update the state with the pasted value
      setData({
        ...data,
        [field]: pastedData
      });
    }
  };

  const handleAutocompleteChange = (event, newValue) => {
    if (newValue) {
      setData({
        ...data,
        station: newValue, // Set station to newValue.id
      });
    } else {
      setData({
        ...data,
        station: "", // Clear station if no value is selected
      });
    }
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
                <TextField_6
                  type="text"
                  name="assetName"
                  label="Asset Name"
                  onChange={handleChange}
                  //onPaste={handlePaste}
                  value={data.assetName || ''}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="assetId"
                  label="Asset Id"
                  onChange={handleChange}
                  //onPaste={handlePaste}
                  value={data.assetId || ''}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="assetType"
                  label="Asset Type"
                  onChange={handleChange}
                  //onPaste={handlePaste}
                  value={data.assetType || ''}
                />
              </Grid>

              {/* <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="select-section-label">Select Section</InputLabel>
                  <Select
                    labelId="select-section-label"
                    id="select-section"
                    name="section"
                    value={data.section}
                    onChange={handleSectionChange}
                    label="Select Section"
                    fullWidth
                  >
                    {sections.map((section) => (
                      <MenuItem key={section.id} value={section.id}>
                        {section.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid> */}

              <Grid item lg={6}>
                <Autocomplete
                  id="station-autocomplete"
                  options={stations}
                  getOptionLabel={(option) => option.name}
                  value={data.station || null}
                  onChange={handleAutocompleteChange}
                  renderInput={(params) => (
                    <TextField_6
                      {...params}
                      label="Select Station"
                      variant="outlined"
                      fullWidth
                    />
                  )}
                />
              </Grid>

              {/* <Grid item lg={6}>
                <FormControl sx={{ minWidth: 100 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select OEM</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="oem"
                    value={data.oem || ''}
                    label="Select OEM"
                    onChange={handleChange}
                    fullWidth
                  >
                    {oemList.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid> */}

              <Grid item lg={6}>
                <Autocomplete
                  options={[...oemList, { id: "other", name: "Other" }]} // Add "Other" option dynamically
                  getOptionLabel={(option) => option.name || ""}
                  value={oemList.find((item) => item.id === data.oem) || null}
                  onChange={(event, newValue) => {
                    handleChange({ target: { name: "oem", value: newValue ? newValue.id : "" } });
                  }}
                  renderInput={(params) => <TextField {...params} label="Select OEM" fullWidth />}
                />
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="location"
                  label="Location"
                  onChange={handleChange}
                  //onPaste={handlePaste}
                  value={data.location || ''}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="latitude"
                  label="Latitude"
                  onChange={handleChange}
                  onPaste={(e) => handlePaste(e, 'latitude')}
                  value={data.latitude || ''}
                  inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="longitude"
                  label="Longitude"
                  onChange={handleChange}
                  onPaste={(e) => handlePaste(e, 'longitude')}
                  value={data.longitude || ''}
                  inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>

              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="Date of Commissioning"
                      renderInput={(props) => <TextField_6 {...props} required />}
                      value={data.doc ? dayjs(data.doc) : null}
                      onChange={handleDateChange}
                      name="doc"
                      // Format date as DD-MM-YYYY for frontend display
                      format="DD-MM-YYYY"
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="codalLife"
                  label="Codal Life (Years)"
                  onChange={handleChange}
                  value={data.codalLife || ''}
                  inputProps={{ inputMode: 'decimal' }}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="warrantyPeriod"
                  label="Warranty Period (Years)"
                  onChange={handleChange}
                  value={data.warrantyPeriod || ''}
                  inputProps={{ inputMode: 'decimal' }}
                />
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

export default memo(AssetForm);
