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
  CircularProgress,Select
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

const SubCategoryForm = (props) => {
  const [state, setState] = useState({
  name: '',
  category: '', // This should store the category ID
  // issueCategory: {} // This will be added during submission
});
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const [sno, setSno] = useState();
  const [loading, setLoading] = React.useState(false); // Add loading state
  const [user_id, setUserId] = useState();
  const [categories, setCategories] = useState([]);

  // Category Selector Validation //
  useEffect(() => {
    // Add custom validation rule for select field
    ValidatorForm.addValidationRule('isCategorySelected', (value) => {
      return value !== '';
    });
    
    return () => {
      // Clean up the validation rule when component unmounts
      ValidatorForm.removeValidationRule('isCategorySelected');
    };
  }, []);

  const today = dayjs();
  const handleSubmit = async () => {
    if (loading) return;
  const token = JSON.parse(localStorage.getItem('token'));
  let response;
  
  try {
    setLoading(true);
    // Find the selected category object
    const selectedCategory = categories.find(cat => cat.id === state.category);
    
    // Prepare the data to send
    const formData = {
      ...state,
      issueCategory: selectedCategory // Add the full category object
    };

    if (!user_id || user_id === '0') {
      response = await axios.post('/possibleIssue/', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setSuccessStatus('PossibleIssue Added Successfully.');
    } else {
      response = await axios.put('/possibleIssue/', { ...formData, id: user_id }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setSuccessStatus('PossibleIssue Updated Successfully.');
    }

    if (response.status === 200) {
      setOpenSuccessAlert(true);
      props.func({ form: false, table: true });
      setOpen(false);
      setState({ name: '', category: '' });
    } else {
      setOpenErrorAlert(true);
    }
  } catch (error) {
    console.error('Submission error:', error);
    setOpenErrorAlert(true);
    setOpen(false);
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
      setState({ name: '', category: '' }); // Reset form for new entry
    } else {
      async function getPossibleIssueData() {
  try {
    const token = serviceToken;
    const response = await axios.get(`/possibleIssue/${user_id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    const response_data = response.data.data;
    
    // Map the incoming data to match our form structure
    setState({
      ...response_data,
      category: response_data.issueCategory?.id || ''
    });
    
    setOpen(props.buttonFormState);
    setUserId(user_id);
  } catch (error) {
    console.error('Error fetching issue data:', error);
  }
}
      getPossibleIssueData();
    }
  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setState({ name: '', category: '' });
    props.func({ form: false, table: false });
  };

  const handleChange = (event) => {
    // event.persist();
    setState({ ...state, [event.target.name]: event.target.value });
  };

  // useEffect(() => {
  //   // Fetch sections
  //   const fetchCategory = async () => {
  //     try {
  //       const token = serviceToken;
  //       const response = await axios.get('/issueCategory/', {
  //         headers: {
  //           'Authorization': `Bearer ${token}`,
  //           'Content-Type': 'application/json'
  //         }
  //       });

  //       console.log('Sections: ', response.data.data);
  //       setCategories(response.data.data);
  //     } catch (error) {
  //       console.error('Error fetching sections:', error.message);
  //     }
  //   };

  //   fetchCategory();
  // }, []);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/issueCategory/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
       
        setCategories(response.data.data);
      } catch (error) {
        console.error('Error fetching categories:', error.message);
      }
    };

    fetchCategory();
  }, []);

  const { name,category } = state;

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
                  <InputLabel id="demo-select-small-label">Select Category</InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="category"
                    value={category || ''}
                    label="Select Category"
                    // onChange={(e) => setCategory(e.target.value)}
                    onChange={handleChange}
                    fullWidth
                  // required
                  validators={['required']}
                  errorMessages={['Please select a category']}
                  >
                    
                    {categories.map((item) => (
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
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          Error Occurred!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default SubCategoryForm;
