import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { 
  Grid, 
  styled, 
  Icon, 
  Button, 
  Typography,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  Box

} from '@mui/material';
import { Span } from 'app/components/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import axios from 'axios.js';
import { LoadingButton } from '@mui/lab';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const IncidentImport = (props) => {

  const [fileName, setFileName] = useState('');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [successStatus, setSuccessStatus] = useState();
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [open, setOpen] = useState(false);

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFile(file);
      setFileName(file.name);
    }
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleDataSubmit = async () => {

    setLoading(true);
    
    if (!file) {
      setMessage("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("excelSheet", file);

    // for (let [key, value] of formData.entries()) {
    //   console.log(`${key}: ${value.name}`);  // Will print the file name if the file is set
    // }

    await axios.post('/tcasBreakingInspection/import/', formData, {
      headers: {
        'Authorization': `Bearer ${serviceToken}`,
        'Content-Type': 'multipart/form-data'
      }
    }).then(response => {

      setLoading(false);

      //console.log(response.data);
      //console.log(response.data.status);

      if(response.data.status === 200){
        
        setFileName(null);
        setFile(null);
        setSuccessStatus(response.data.data);
        setOpenSuccessAlert(true);
      }else{
        setOpenErrorAlert(true);
      }
      // setOpen(false);
      handleDialogClose();

    })
    .catch(error => {

      setLoading(false);
      console.error('Error:', error);
    });

  };

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    props.func({ form: false, table: false });
  };

  useEffect(() => {

    setOpen(props.buttonImportState);
  }, [props]);

  return (
    <>
      <Dialog open={open} onClose={handleDialogClose} aria-labelledby="form-dialog-title">
        <DialogTitle id="form-dialog-title" sx={{ color: 'black' }}>
          {props.title}
        </DialogTitle>

        <DialogContent>
          <ValidatorForm onSubmit={handleDataSubmit} onError={() => null}>
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <h6>Select Excel File</h6>
                <label htmlFor="fileUpload" style={{ display: 'block', marginBottom: '10px' }}>
                  <input
                    id="fileUpload"
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={handleFileChange}
                    style={{ display: 'none' }} // Hide the default input style
                  />
                  <Button variant="contained" component="span" color="secondary">
                    Choose File
                  </Button>
                </label>
                {fileName && (
                  <span style={{ display: 'block', wordWrap: 'break-word' }}>
                    Selected file: {fileName}
                  </span>
                )}
                <br />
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

                <LoadingButton color="primary" variant="contained" type="submit" loading={loading} disabled={!file}>
                  <Icon>import_export</Icon>
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Import</Span>
                </LoadingButton>
              </Grid>
            </Grid>
          </ValidatorForm>

          {message && (
            <Typography variant="subtitle1" color={message.includes('successfully') ? 'green' : 'red'}>
              {message}
            </Typography>
          )}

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

    </>
  );
}

export default IncidentImport;
