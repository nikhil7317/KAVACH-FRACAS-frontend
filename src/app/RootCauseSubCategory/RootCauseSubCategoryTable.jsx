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
  Stack,
  CircularProgress
} from '@mui/material';
import { useState, useEffect, useCallback, memo } from 'react';
import { Span } from 'app/components/Typography';
// import SenderIdForm from './SMSBalanceForm';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
// import StationForm from './RootCauseForm';
import { Reorder } from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import RootCauseSubCategoryForm from './RootCauseSubCategoryForm';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const StyledTable = styled(Table)(({ theme }) => ({
  whiteSpace: 'pre',
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
  // overflow: 'hidden',
  borderRadius: '8px',
  '& thead th': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    position: 'sticky',
    top: 0,
    zIndex: 1,
  },
  '& tbody td': {
    padding: theme.spacing(1),
    textAlign: 'center',
  },
  '& tbody tr:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '& tbody tr:hover': {
    backgroundColor: theme.palette.action.focus,
  }
}));

const RootCauseSubCategoryTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [successStatus, setSuccessStatus] = useState();
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonState, setButtonState] = useState(false);

  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [id, setId] = useState();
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
      getRootCauseList();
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

 

  useEffect(() => {
    if (props.reload) {
      const sessionData = JSON.parse(localStorage.getItem('sessionData'));
      var user_id = sessionData.user_id;
      setUserId(user_id);
      getRootCauseList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getRootCauseList(user_id);
  };

  // Table 
  const serviceToken = JSON.parse(localStorage.getItem('token'));
  async function getRootCauseList() {
    const token = serviceToken;
    
    try {

      const response = await axios.get('/possibleRootCause/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
  
      if (response.data.status === '400' || response.data.status === undefined) {
        setData({});
      
      } else {
       
        setData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
    props.func({ form: false, table: false });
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
  
  const handleDelete=async(id)=>{
    try{
     
      const token=serviceToken;
      const response = await axios.delete(`/possibleRootCause/${id}`,{
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setSuccessStatus('Designation Deleted Successfully.');
      if(response.status===200){
        setOpenSuccessAlert(true);
       getRootCauseList(user_id);
      }
      else{
        setOpenErrorAlert(true);
      }

    }
    catch (error) {
      console.error('Error deleting user:', error);
    }
  }

  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(item =>
      // item.id.toString().toLowerCase().includes(lowercasedFilter) ||
      item.name.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredData(filteredData);
  }, [searchQuery, data]);
  
  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };
  const exportToPDF = async () => {
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const rows = await preparePDFData(data);

    const doc = new jsPDF({ orientation: 'l' });

    var width = doc.internal.pageSize.getWidth();
    doc.text('PossibleIssue Lists', width / 2, 20, { align: 'center' });

    doc.autoTable({
      head: [
        ['S.No.', 'Name']
      ],
      body: rows,
      startY: 30
    });
    doc.save('Root Cause ' + date + '.pdf');
  };

  const preparePDFData = async (data) => {
    // Process and prepare the data here
    const rows = [];
    data.forEach((item, index) => {
      rows.push([
        index + 1,
        item.name,
        item.code,
        item.section?.name||'',
        item.firm?.name||'',
        item.tcas?.name||''
      ]);
    });
  
    return rows;
  };

  return (
    <>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-3%' }}>
     
        <Tooltip title="Export to Excel">
          <Button
            color="primary"
            //variant="contained"
            type="submit"
            onClick={exportToExcel}
            sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
          >
            <Icon>text_snippet</Icon>
            {/* <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Excel</Span> */}
          </Button>
        </Tooltip>
        <input type="search" className='form-control' placeholder='Search'  style={{ width: '200px' }} value={searchQuery} onChange={handleSearch} />
      </Box>
      <br/>
      <Box width="100%" overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="center" width="100">
                S.No
              </TableCell>
              <TableCell align="center" width="820">Name</TableCell>
              <TableCell align="center" width="100">Action</TableCell>

            </TableRow>
          </TableHead>
          {/* </TableHead> */}
          <TableBody>
            {filteredData && filteredData.length > 0 ? (
              filteredData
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
                            onClick={() => handleDelete(id)}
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
                <CircularProgress/>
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

      <RootCauseSubCategoryForm
        buttonFormState={buttonFormState}
        userId={id}
        sno={sno}
        func={pull_data}
        title="Edit RootCause"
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

export default memo(RootCauseSubCategoryTable);
