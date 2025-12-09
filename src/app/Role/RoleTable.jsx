import {
  Box,
  Fab,
  Icon,
  IconButton,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Tooltip,
  Stack
} from '@mui/material';
import { useState, useEffect, useCallback, memo } from 'react';
import { Span } from 'app/components/Typography';
// import SenderIdForm from './SMSBalanceForm';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import StationForm from './RoleForm';
import { Reorder } from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import RoleForm from './RoleForm';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const StyledTable = styled(Table)(() => ({
  whiteSpace: 'pre',
  '& thead': {
    '& tr': { '& th': { paddingLeft: 0, paddingRight: 0 } }
  },
  '& tbody': {
    '& tr': { '& td': { paddingLeft: 0, textTransform: 'none' } }
  }
}));

const RoleTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [id, setId] = useState();
  const [buttonState, setButtonState] = useState(false);
  // const handleButtonClick = () => setButtonState(true);
  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();

  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);

  const [data, setData] = useState([]);

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      getSMSBalanceList();
    }
  };
  const handleButtonClick = (id) => {
    //console.log('roleid', id);
    setButtonFormState(true);
    setId(id);
  }


  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleEditClick = useCallback(
    (sno) => () => {
      setButtonFormState(true);
      setSno(sno);
    },
    []
  );

  const handleEditClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setButtonFormState(false);
  };

  // const handleEditAllow = async () => {
  //   try {
  //     const response = await axios.post('/EditSenderId', {
  //       sno
  //     });

  //     if (response.data == 'success') {
  //       setButtonEditState(false);
  //       setOpenSuccessAlert(true);
  //       getSMSBalanceList(user_id);
  //     }
  //   } catch (error) {
  //     setButtonEditState(false);
  //     setOpenErrorAlert(true);
  //     getSMSBalanceList(user_id);
  //   }
  // };

  useEffect(() => {
    if (props.reload) {
      const sessionData = JSON.parse(localStorage.getItem('sessionData'));
      var user_id = sessionData.user_id;
      setUserId(user_id);
      getSMSBalanceList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getSMSBalanceList(user_id);
  };

  // async function getSMSBalanceList() {
  //   try {
  //     // console.log('user_id-' + user_id);
  //     const response = await axios.post('/ListSMSConfig');
  //     // console.log(response.data);
  //     if (response.data[0].status === '400' || response.data[0].status === undefined) {
  //       // console.log('empty list');
  //     } else {
  //       // console.log(response.data);
  //       setData(response.data);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }

  //   props.func({ form: false, table: false });
  // }
  const serviceToken = JSON.parse(localStorage.getItem('token'));
  async function getSMSBalanceList() {
    const token = serviceToken;
    //console.log('serviceToken', token);
    try {

      const response = await axios.get('/role/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      //console.log('divisionresponse', response.data.data)
      if (response.data.status === '400' || response.data.status === undefined) {
        setData({});
        // console.log('empty list');
      } else {
        //console.log('userdata', response.data.data);
        setData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }


  const exportToExcel = () => {
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const dataToExport = [
      // Include the table header data
      ['S.No.', 'SMS Operator', 'SMS Purchased', 'Available Balance', 'Purchased On', 'Remarks'],
      // Include the table body data
      ...data.map(({ count, sms_operator, no_of_sms, sms_balance, purchased_on, remarks }) => [
        count,
        sms_operator,
        no_of_sms,
        sms_balance,
        purchased_on,
        remarks
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'SMS Balance ' + date + '.xlsx');
  };

  const exportToPDF = async () => {
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const rows = await preparePDFData(data);

    const doc = new jsPDF({ orientation: 'l' });

    var width = doc.internal.pageSize.getWidth();
    doc.text('Customer Lists', width / 2, 20, { align: 'center' });

    doc.autoTable({
      head: [
        ['S.No.', 'SMS Operator', 'SMS Purchased', 'Available Balance', 'Purchased On', 'Remarks']
      ],
      body: rows,
      startY: 30
    });
    doc.save('SMS Balance ' + date + '.pdf');
  };

  const preparePDFData = async (data) => {
    // Process and prepare the data here
    const rows = [];
    for (const item of data) {
      rows.push([
        item.count,
        item.sms_operator,
        item.no_of_sms,
        item.sms_balance,
        item.purchased_on,
        item.remarks
      ]);
    }

    // Set the PDF body after mapping is completed
    // setPdfBody(rows);

    return rows;
  };

  return (
    <>
      <Box width="100%" overflow="auto">
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <Button
            color="primary"
            variant="contained"
            type="submit"
            onClick={exportToExcel}
            sx={{ mx: 0.5 }}
          >
            <Icon>text_snippet</Icon>
            <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Excel</Span>
          </Button>
          <Button color="primary" variant="contained" type="submit" onClick={exportToPDF}>
            <Icon>picture_as_pdf</Icon>
            <Span sx={{ pl: 1, textTransform: 'capitalize' }}>PDF</Span>
          </Button>
        </Box>
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="center" width={'5%'}>
                S.No
              </TableCell>
              <TableCell align="center" width="800">Name</TableCell>
              <TableCell align="center" width="100">Action</TableCell>

            </TableRow>
          </TableHead>
          {/* </TableHead> */}
          <TableBody>
            {data && data.length > 0 ? (
              data
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map(
                  (
                    {
                      name,
                      id
                    },
                    index
                  ) => (
                    <TableRow key={index}>
                      <TableCell align="center">
                        {page * rowsPerPage + index + 1}
                      </TableCell>
                      <TableCell align="center">{name}</TableCell>


                      <TableCell
                        align="center"
                        style={{ position: 'sticky', right: 0, background: 'white' }}
                      >
                        <Stack direction={"row"} spacing={1}>
                          <IconButton
                            onClick={() => handleButtonClick(id)}
                            sx={{ paddingLeft: '0', paddingRight: '0' }}
                          >
                            <Tooltip title="Edit">
                              <Icon color="success">edit</Icon>
                            </Tooltip>
                          </IconButton>
                          <IconButton
                            onClick={() => handleButtonClick(id)}
                            sx={{ paddingLeft: '0', paddingRight: '0' }}
                          >
                            <Tooltip title="delete">
                              <Icon color="warning">delete</Icon>
                            </Tooltip>
                          </IconButton>
                        </Stack>
                        {/* <Tooltip title="Disable User Account">
                          <Switch
                            // checked={status === true}
                            color="secondary"
                          // onChange={() => handleDisableClick(id, status)}
                          />
                        </Tooltip> */}
                      </TableCell>
                    </TableRow>
                  )
                )
            ) : (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  No data available.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </StyledTable>

        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={data && data.length > 0 ? data.length : 0}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ 'aria-label': 'Next Page' }}
          backIconButtonProps={{ 'aria-label': 'Previous Page' }}
        />
      </Box >

      <RoleForm
        buttonFormState={buttonFormState}
        userId={id}
        sno={sno}
        func={pull_data}
        title="Edit Role"
      />

      {/* <Dialog
        open={buttonDeleteState}
        onClose={handleDeleteClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Are you sure, you want to delete this Sender-Id?
        </DialogTitle>
        <DialogActions>
          <Button onClick={handleDeleteAllow} autoFocus>
            Yes
          </Button>
          <Button onClick={handleDeleteClose}>No</Button>
        </DialogActions>
      </Dialog> */}

      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          Deleted Successfully.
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
};

export default memo(RoleTable);
