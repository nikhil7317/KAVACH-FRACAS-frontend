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
  TableRow,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Tooltip,TableContainer,Paper,
  Stack,
  CircularProgress
} from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useState, useEffect, useCallback, memo } from 'react';
import { Span } from 'app/components/Typography';
// import SenderIdForm from './SMSBalanceForm';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import DesignationForm from './DesignationForm';
import { Reorder } from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';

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

const blue = {
  200: '#A5D8FF',
  400: '#3399FF',
};

const grey = {
  50: '#F3F6F9',
  100: '#E5EAF2',
  200: '#DAE2ED',
  300: '#C7D0DD',
  400: '#B0B8C4',
  500: '#9DA8B7',
  600: '#6B7A90',
  700: '#434D5B',
  800: '#303740',
  900: '#1C2025',
};

const DesignationTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [successStatus, setSuccessStatus] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonState, setButtonState] = useState(false);
  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [id, setId] = useState();
  const [user_id, setUserId] = useState();
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  var role_name = sessionData.role?.name


  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };

  const CustomTablePagination = styled(TablePagination)(
    ({ theme }) => `
    & .${classes.spacer} {
      display: none;
    }
  
    & .${classes.toolbar}  {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      background-color: ${theme.palette.mode === 'dark' ? grey[900] : '#fff'};
  
      @media (min-width: 768px) {
        flex-direction: row;
        align-items: center;
      }
    }
  
    & .${classes.selectLabel} {
      margin: 0;
    }
  
    & .${classes.select}{
      font-family: 'IBM Plex Sans', sans-serif;
      padding: 2px 0 2px 4px;
      border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
      border-radius: 6px; 
      background-color: transparent;
      color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
      transition: all 100ms ease;
  
      &:hover {
        background-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[50]};
        border-color: ${theme.palette.mode === 'dark' ? grey[600] : grey[300]};
      }
  
      &:focus {
        outline: 3px solid ${theme.palette.mode === 'dark' ? blue[400] : blue[200]};
        border-color: ${blue[400]};
      }
    }
  
    & .${classes.displayedRows} {
      margin: 0;
  
      @media (min-width: 768px) {
        margin-left: auto;
      }
    }
  
    & .${classes.actions} {
      display: flex;
      gap: 6px;
      border: transparent;
      text-align: center;
    }
  
    & .${classes.actions} > button {
      display: flex;
      align-items: center;
      padding: 0;
      border: transparent;
      border-radius: 50%; 
      background-color: transparent;
      border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
      color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
      transition: all 100ms ease;
  
      > svg {
        font-size: 22px;
      }
  
      &:hover {
        background-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[50]};
        border-color: ${theme.palette.mode === 'dark' ? grey[600] : grey[300]};
      }
  
      &:focus {
        outline: 3px solid ${theme.palette.mode === 'dark' ? blue[400] : blue[200]};
        border-color: ${blue[400]};
      }
  
      &:disabled {
        opacity: 0.3;
        &:hover {
          border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
          background-color: transparent;
        }
      }
    }
    `,
  );

  const [openErrorAlert, setOpenErrorAlert] = useState(false);

  const [data, setData] = useState([]);

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      getDesignationList();
    }
  };
  // ToLower () Issue 
  useEffect(() => {
  const lowercasedFilter = searchQuery.toLowerCase();
  const filteredData = data.filter(item => {
    // Check if item.name and item.title exist before calling toLowerCase()
    const name = item.name ? item.name.toLowerCase() : '';
    const title = item.title ? item.title.toLowerCase() : '';
    return name.includes(lowercasedFilter) || title.includes(lowercasedFilter);
  });
  setFilteredData(filteredData);
}, [searchQuery, data]);

  const handleButtonClick = (id) => {
    setButtonFormState(true);
    setId(id);
  }

  const handleDelete = async () => {
    setLoading(true); // Start loading
    try {
      const token = serviceToken;

      // Call API to delete the designation
      const response = await axios.delete(`/designation/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        setSuccessStatus('Designation Deleted Successfully.');
        setOpenSuccessAlert(true);

        // Re-fetch the designation list after successful deletion
        await getDesignationList(user_id); // Ensure `userId` is available
      } else {
        setOpenErrorAlert(true);
      }
    } catch (error) {
      console.error('Error deleting record:', error);
      setOpenErrorAlert(true);
    } finally {
      setLoading(false);
      handleCloseDialog();
    }
  };


  // const handleDelete = async (id) => {
  //   try {
  //     const token = serviceToken;

  //     // Call API to delete the designation
  //     const response = await axios.delete(`/designation/${id}`, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //         'Content-Type': 'application/json',
  //       },
  //     });

  //     if (response.status === 200) {
  //       setSuccessStatus('Designation Deleted Successfully.');
  //       setOpenSuccessAlert(true);

  //       // Re-fetch the designation list after successful deletion
  //       await getDesignationList(user_id); // Ensure `userId` is available
  //     } else {
  //       setOpenErrorAlert(true);
  //     }
  //   } catch (error) {
  //     console.error('Error deleting record:', error);
  //     setOpenErrorAlert(true);
  //   }
  // };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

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
      getDesignationList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getDesignationList(user_id);
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  async function getDesignationList() {
    const token = serviceToken;

    try {

      const response = await axios.get('/designation/', {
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
        setData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
    props.func({ form: false, table: false });
  }
  const exportToExcel = () => {
    try{
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const dataToExport = [
      // Include the table header data
      ['S.No.', 'Designation', 'Description'],
      // Include the table body data
      ...data.map(({ count, name, title }, index) => [
        index + 1,
        name, title
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'Designation List ' + date + '.xlsx');
  }catch(error){
    setExcelDownloadLoading(false);
  } finally{
    setExcelDownloadLoading(false);
  }
  };

 

 
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-3%', gap: 1 }}>
        <Tooltip title="Export to Excel">
          <Button
                color="primary"
                onClick={exportToExcel}
                variant="outlined"
                startIcon={
                  excelDownloadLoading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <Icon>text_snippet</Icon>
                  )
                }
                sx={{ textTransform: "none" }}
              >
                Export
              </Button>
        </Tooltip>
        <input type="search" className='form-control' placeholder='Search' style={{ width: '200px' }} value={searchQuery} onChange={handleSearch} />
      </Box>
      <br />
      <Box width="100%" overflow="auto">

      <Box width="100%" minHeight="50vh">
          <TableContainer component={Paper}
            sx={{
              borderTop: '2px solid wheat',
              minHeight: "50vh",
              maxHeight: 600, // Set fixed height for the table
              overflow: "auto", // Enable scrollbars
            }}>
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="center" width={'6%'} sx={{ border: '1px solid black' }}>
                S.No
              </TableCell>
              <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Designation</TableCell>
              <TableCell align="center" width="630" sx={{ border: '1px solid black' }}>Description</TableCell>
              {role_name !== "ROLE_SUPER_USER" && (
              <TableCell align="center" width="110" sx={{ border: '1px solid black' }}>Action</TableCell>
              )}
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
                      title,
                      id
                    },
                    index
                  ) => (
                    <TableRow key={index}>
                      <TableCell align="center" sx={{ border: '1px solid black' }}>
                        {page * rowsPerPage + index + 1}
                      </TableCell>
                      <TableCell align="left" sx={{ border: '1px solid black' }}>{name || '-'}</TableCell>  {/* Add New Value for fixing */}
                      <TableCell align="left" sx={{ border: '1px solid black' }}>{title || '-'}</TableCell>  {/* Add New Value for fixing */}
                      {role_name !== "ROLE_SUPER_USER" && (
                      <TableCell
                        align="center"
                        style={{ position: 'sticky', right: 0, background: 'white' }}
                        sx={{ border: '1px solid black' }}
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
                            // onClick={() => handleDelete(id)}
                            onClick={() => handleOpenDialog(id)} // Pass the specific id
                            sx={{ paddingLeft: '0', paddingRight: '0' }}
                          >
                            <Tooltip title="delete">
                              <Icon color="warning">delete</Icon>
                            </Tooltip>
                          </IconButton>


                        </Stack>
                      </TableCell>
                      )}
                    </TableRow>
                  )
                )
            ) : (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  <CircularProgress />
                  {/* No Data Available */}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </StyledTable>
</TableContainer>
</Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <CustomTablePagination
            rowsPerPageOptions={[7, 25, 50, 100]}
            colSpan={3}
            count={data && data.length > 0 ? data.length : 0}
            rowsPerPage={rowsPerPage}
            page={page}
            slotProps={{
              select: {
                'aria-label': 'Rows Per Page',
              },
              actions: {
                showFirstButton: true,
                showLastButton: true,
                slots: {
                  firstPageIcon: FirstPageRoundedIcon,
                  lastPageIcon: LastPageRoundedIcon,
                  nextPageIcon: ChevronRightRoundedIcon,
                  backPageIcon: ChevronLeftRoundedIcon,
                },
              },
            }}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </Box >

      <DesignationForm
        buttonFormState={buttonFormState}
        // sno={sno}
        userId={id}
        func={pull_data}
        title="Edit Division"
      />
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="confirm-delete-dialog"
        aria-describedby="confirm-delete-dialog-description"
      >
        {/* <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle> */}
        <DialogContent>
          <DialogContentText id="confirm-delete-dialog-description" sx={{ fontWeight: 'bold', color: 'black' }}>
            Are you sure you want to delete this designation?.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} className="bg-danger" disabled={loading} variant="contained">
            No
          </Button>
          <Button onClick={handleDelete} autoFocus disabled={loading} variant="contained">
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Yes'}
          </Button>
        </DialogActions>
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
          Failed to delete designation..
        </Alert>
      </Snackbar>
    </>
  );
};

export default memo(DesignationTable);
