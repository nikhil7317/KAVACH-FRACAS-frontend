import {
  Button,
  Grid,
  Icon,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box, Select, Stack
} from '@mui/material';
import { Checkbox, FormControlLabel, FormGroup, FormLabel } from '@mui/material';
import { FormControl } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import { Span } from 'app/components/Typography';
import { useEffect, useState, memo } from 'react';
import { InputLabel } from '@mui/material';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';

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

const UserForm = (props) => {
  const [roles, setroles] = useState([]);
  const [sheds, setsheds] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [zones, setZones] = useState([]);
  const [firms, setfirms] = useState([]);
  const [id, setId] = useState();
  const [showShedDropdown, setShowShedDropdown] = useState(false);
  const [showFirmDropdown, setShowFirmDropdown] = useState(false);
  const [showFullDesignation, setShowFullDesignation] = useState(false);

  const [data, setData] = useState({
    name: '',
    email: '',
    contact: '',
    shed: {
      id: null,
    },
    firm: {
      id: null,
    },
    designation: {
      id: null,
    },
    fulldesignation: null,

    password: '',
    role: {
      id: null,
    },
    division: {
      id: null,
    },
    openPermission: false,
    readPermission: true,
    writePermission: false,
    closePermission: false
  });

  useEffect(() => {
    ValidatorForm.addValidationRule('matchLength', (value) => {
      if (value.length != 10) return false;

      return true;
    });
    return () => ValidatorForm.removeValidationRule('matchLength');
  }, [data.contact]);


  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [existingText, setExistingText] = useState();
  const [open, setOpen] = useState(false);


  const handleSubmit = async () => {

    const token = JSON.parse(localStorage.getItem('token'));
    let response;
    try {
      // Check if user_id is a valid number and not '0' or undefined
      if (!user_id || user_id === '0') {
        // Create a new user
        response = await axios.post('/user/', data, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('User Added Successfully.');
      } else {
        // Update the existing user
        response = await axios.put('/user/', { ...data, id: user_id }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        setSuccessStatus('User Updated Successfully.');
      }

      if (response.status === 200) {

        setOpenSuccessAlert(true);

        props.func({ form: false, table: true });

        setOpen(false);
        setData({
          name: '',
          email: '',
          contact: '',
          shed: null,
          firm: null,
          designation: {
            id: null,
          },
          fulldesignation: '',
          username: '',
          password: '',
          role: {
            id: null,
          },
          division: {
            id: null,
          },
          openPermission: false,
          readPermission: true,
          writePermission: false,
          closePermission: false
        });

      } else {

        setOpenErrorAlert(true);
      }
    } catch (error) {
      setOpen(false);
    }
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {

    const user_id = props.userId;


    if (user_id == '0' || user_id === undefined) {
      setOpen(props.buttonFormState);
    } else {
      async function getUserData() {
        try {

          const token = serviceToken;
          const response = await axios.get(`/user/${user_id}`, {

            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });

          setData(response.data.data);

          setOpen(props.buttonFormState);

          setUserId(props.userId);

        } catch (error) { }
      }
      getUserData();
    }


  }, [props]);

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    // Update state immutably
    setData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
      // Handle nested objects
      ...(name === 'shed' || name === 'firm' || name === 'division' || name === 'zone' || name === 'designation' || name === 'role' ? {
        [name]: {
          id: value || null  // Set id to null if value is falsy
        }
      } : {})
    }));
    // Handle role-specific logic
    if (name === 'role') {
      const selectedRole = roles.find(role => role.id === value)?.name;
      setShowShedDropdown(selectedRole === 'ROLE_LOCO_SHED');
      setShowFirmDropdown(selectedRole === 'ROLE_OEM');

      // Reset shed or firm to null based on selected role
      setData(prevData => ({
        ...prevData,
        shed: selectedRole !== 'ROLE_LOCO_SHED' ? null : prevData.shed,
        firm: selectedRole !== 'ROLE_OEM' ? null : prevData.firm,
      }));

      // Example: Setting closePermission to true for ROLE_ADMIN
      if (selectedRole === 'ROLE_ADMIN') {
        setData(prevData => ({ ...prevData, closePermission: true }));
      }
    }

    // Handle designation-specific logic
    if (name === 'designation') {
      const selectedDesignation = designations.find(designation => designation.id === value)?.name;
      setShowFullDesignation(selectedDesignation !== 'Admin'); // Updated condition
    }
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchRole = async () => {
      try {
        const response = await axios.get("/role/");

        setroles(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchRole();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchshed = async () => {
      try {
        const response = await axios.get("/shed/");

        setsheds(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchshed();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchfirm = async () => {
      try {
        const response = await axios.get("/firm/");
        ;
        setfirms(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchfirm();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchdivision = async () => {
      try {
        const response = await axios.get("/division/");

        setDivisions(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchdivision();
    //   // Fetch data using Axios within useEffect
    const fetchzone = async () => {
     
      try {
        const response = await axios.get("/zone/");

        setZones(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchzone();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchdesignation = async () => {
      try {
        const response = await axios.get("/designation/");

        setDesignations(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchdesignation();
  }, []); // Empty dependency array to run effect only once when component mounts

  const handleDialogClose = (event, reason) => {

    setOpen(false);

    setData({
      name: '',
      email: '',
      contact: '',
      shed: {
        "id": null,
      },
      firm: {
        "id": null,
      },
      designation: {
        "id": null,
      },
      fulldesignation: '',
      username: '',
      password: '',
      role: {
        "id": null,
      },
      division: {
        "id": null,
      },
      openPermission: false,
      readPermission: true,
      writePermission: false,
      closePermission: false
    });

    props.func({ form: false, table: false });
  };

  const handleExistingClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenExistingAlert(false);
  };

  const {
    name,

    email,
    password,
    contact,
    role,
    firm,
    shed,
    division,
    fulldesignation,
    openPermission,
    readPermission,
    writePermission,
    closePermission
  } = data;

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
                  name="name"
                  label="Name"
                  onChange={handleChange}
                  value={name || ''}
                // validators={['required']}
                // errorMessages={['this field is required']}
                />
              </Grid>

              <Grid item lg={6}>
                <TextField_6
                  name="password"
                  type="password"
                  label="Password"
                  value={password || ''}
                  inputProps={{ minLength: 6 }}
                  onChange={handleChange}
                // validators={['required']}
                // errorMessages={['this field is required']}
                />
              </Grid>
              <Grid item lg={6}>
                <TextField_6
                  type="text"
                  name="email"
                  label="Email"
                  value={email || ''}
                  onChange={handleChange}
                // validators={['required', 'isEmail']}
                // errorMessages={['this field is required', 'email is not valid']}
                />
              </Grid>
              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="contact"
                  value={contact || ''}
                  label="Mobile Number"
                  onChange={handleChange}
                  // onInput={handleInputChange}
                  // onPaste={handlePaste}
                  inputProps={{ maxLength: 10 }}
                // validators={['required', 'matchLength']}
                // errorMessages={['this field is required', 'Please enter 10 digit mobile number']}
                />
              </Grid>



              <Grid item lg={12}>

                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Role</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="role"
                    value={data.role?.id || ''}
                    label="Select Role"
                    onChange={handleChange}
                    fullWidth
                    required
                    errorMessages={['this field is required', 'Please Select Role']}
                  >
                    <MenuItem value=""></MenuItem>
                    {roles.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

              </Grid>
              {showShedDropdown && (
                <Grid item lg={12}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <InputLabel id="select-shed-label">Select Shed</InputLabel>
                    <Select
                      labelId="select-shed-label"
                      id="select-shed"
                      name="shed"
                      value={data.shed?.id || ''}
                      label="Select Shed"
                      onChange={handleChange}
                      fullWidth
                    // errorMessages={['this field is required', 'Please Select Shed']}
                    >
                      <MenuItem value=""></MenuItem>
                      {sheds.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              )}
              {showFirmDropdown && (
                <Grid item lg={12}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <InputLabel id="select-firm-label">Select Firm</InputLabel>
                    <Select
                      labelId="select-firm-label"
                      id="select-firm"
                      name="firm"
                      // value={data.firm.id}
                      value={data.firm?.id || ''}
                      label="Select Firm"
                      onChange={handleChange}
                    // fullWidth
                    // errorMessages={['this field is required', 'Please Select Firm']}
                    >
                      <MenuItem value=""></MenuItem>
                      {firms.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              )}

              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Zone</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="zone"
                    // value={data.division.id}
                    value={data.zone?.id || ''}
                    label="Select Zone"
                    onChange={handleChange}
                  // fullWidth
                  // errorMessages={['this field is required', 'Please Select Division']}
                  >
                    <MenuItem value=""></MenuItem>
                    {zones.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

              </Grid>

              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Division</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="division"
                    // value={data.division.id}
                    value={data.division?.id || ''}
                    label="Select Division"
                    onChange={handleChange}
                  // fullWidth
                  // errorMessages={['this field is required', 'Please Select Division']}
                  >
                    <MenuItem value=""></MenuItem>
                    {divisions.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

              </Grid>
              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label"> Select Designation</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="designation"
                    value={data.designation.id || ''}
                    label="Select Designation"
                    onChange={handleChange}
                  // fullWidth
                  // errorMessages={['this field is required', 'Please Select Designation']}
                  >
                    <MenuItem value=""></MenuItem>
                    {designations.map((item) => (
                      <MenuItem
                        key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {showFullDesignation && (
                <Grid item lg={12}>
                  <TextField_12
                    type="text"
                    name="fulldesignation"
                    label="Full Designation"
                    value={data.fulldesignation || ''}
                    onChange={handleChange}
                  />
                </Grid>
              )}

              <Grid item lg={12}>
                <FormControl component="fieldset">
                  <FormLabel component="legend">Permissions</FormLabel>
                  <FormGroup>
                    <FormControlLabel
                      control={<Checkbox checked={data.openPermission} onChange={handleChange} name="openPermission" />}
                      label="Open Permission"
                    />
                    <FormControlLabel
                      control={<Checkbox checked={data.readPermission} onChange={handleChange} name="readPermission" />}
                      label="Read Permission"
                    />
                    <FormControlLabel
                      control={<Checkbox checked={data.writePermission} onChange={handleChange} name="writePermission" />}
                      label="Write Permission"
                    />
                    <FormControlLabel
                      control={<Checkbox checked={data.closePermission} onChange={handleChange} name="closePermission" />}
                      label="Close Permission"
                    />
                  </FormGroup>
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
    </div>
  );
};

export default memo(UserForm);
