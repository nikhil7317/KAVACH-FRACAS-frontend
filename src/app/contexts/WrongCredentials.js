import * as React from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import { useEffect, useState } from 'react';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

export default function WrongCredentials(props) {
  const [open, setOpen] = useState(false);
  const [dialogText, setDialogText] = useState();

  //console.log(props.state);

  useEffect(() => {
    if (props.state) {
      setOpen(props.state);
    }
  }, [props.state]);

  useEffect(() => {
    setDialogText(props.status);
  }, [props.status]);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    props.func(false);
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
        {dialogText}
      </Alert>
    </Snackbar>
  );
}
