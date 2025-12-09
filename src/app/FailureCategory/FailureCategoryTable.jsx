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
  TableContainer,
  TableRow,
  Dialog,Paper,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Tooltip,
  Grid,
  Stack,
  CircularProgress,
  Card, CardContent, MenuItem, InputLabel, Select, FormControl
} from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import { LoadingButton } from '@mui/lab';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useState, useEffect, useCallback, memo } from 'react';
import { Span } from 'app/components/Typography';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import FilterListIcon from '@mui/icons-material/FilterList';
import FailureCategoryForm from './FailureCategoryForm';
import { Reorder } from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import DivisionForm from 'app/Division/DivisionForm';
import FailureSubCategoryForm from 'app/FailureSubCategory/FailureSubCategoryForm';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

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

const StyledTable = styled(Table)(({ theme }) => ({
  whiteSpace: 'pre',
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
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

const FailureCategoryTable = (props) => {
  const [page, setPage] = useState(0);
  const [successStatus, setSuccessStatus] = useState();
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonState, setButtonState] = useState(false);
  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [possibleRootCause1, settpossibleRootCause1] = useState([]);
  const [subCategoryFilter, setSubCategoryFilter] = useState(false);
  const [id, setId] = useState();
  const [possibleRootCauseId, setPossibleRootCauseId] = useState(0);
  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [deleting, setDeleting] = useState(null); // State to track the row being deleted
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [possibleIssueId, setPossibleIssueId] = useState(0);
  const [possibleIssue1, setpossibleIssue1] = useState([]);
  const [possibleIssueName, setPossibleIssueName] = useState('');
  const [possibleRootCauseName, setPossibleRootCauseName] = useState('');
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  var role_name = sessionData.role?.name

  const [data, setData] = useState([]);

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      getSubCategoryList();
    }
  };

  const handleButtonClick = (id) => {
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
      setId(sno);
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
      getSubCategoryList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getSubCategoryList(user_id);
  };
  
  const serviceToken = JSON.parse(localStorage.getItem('token'));

  async function getSubCategoryList() {
    const token = serviceToken;

    try {
      const response = await axios.get('/rootCauseSubCategory/', {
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

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchpossibleRootCause = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/rootCauseSubCategory/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        settpossibleRootCause1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchpossibleRootCause();
  }, []); // Empty dependency array to run effect only once when component mounts
  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };
  const handleDelete = async () => {
    setLoading(true); // Start loading
    try {
      const token = serviceToken;

      // Call API to delete the designation
      const response = await axios.delete(`/rootCauseSubCategory/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        setSuccessStatus('SubCategory Deleted Successfully.');
        setOpenSuccessAlert(true);

        // Re-fetch the designation list after successful deletion
        await getSubCategoryList(user_id); // Ensure `userId` is available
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

  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(item =>
      item?.name.toLowerCase().includes(lowercasedFilter) ||
      item?.possibleRootCause?.name.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredData(filteredData);
  }, [searchQuery, data]);

  const exportToExcel = () => {
    try{
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const dataToExport = [
      // Include the table header data
      ['S.No.', 'Failure Category', 'Failure Sub Category'],
      // Include the table body data
      ...data.map(({ count, name, possibleRootCause }, index) => [
        index + 1,
        name,
        possibleRootCause?.name,
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'FailureCategory List' + date + '.xlsx');
  } catch(error){
    setExcelDownloadLoading(false);
  } finally{
    setExcelDownloadLoading(false);
  }
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchpossibleRootCause = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/possibleRootCause/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        setpossibleIssue1(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchpossibleRootCause();
  }, []); // Empty dependency array to run effect only once when component mounts

  const handleFilterClick = () => {

    // setShowFilterCard(!showFilterCard);
    setSubCategoryFilter(true);
  };

  const handleFilterClose = () => {

    // setShowFilterCard(!showFilterCard);

    setSubCategoryFilter(false);

  }


  const filterResult = (query, data) => {
    return data.filter((item) => {
      const matchPossibleRootCauseName = query.possibleRootCauseName
        ? item.name?.toLowerCase().includes(query.possibleRootCauseName.toLowerCase())
        : true;



      const matchPossibleRootCause = query.possibleIssueName
        ? item.possibleRootCause?.name?.toLowerCase().includes(query.possibleIssueName.toLowerCase())
        : true;
      console.log('matchPossibleIssue', query.possibleIssueName, item.possibleRootCause?.name);

      return matchPossibleRootCauseName && matchPossibleRootCause;
    });
  };


  // Handle filter submit
  // Handle filter submit
  const handleFilterSubmit = () => {
    const searchQueryObj = {
      // possibleRootCauseName, 
      possibleIssueName,// Comes from the Select dropdown
      searchQuery: searchQuery || '' // Fallback to an empty string
    };

    const filteredList = filterResult(searchQueryObj, data); // Apply the filter
    setFilteredData(filteredList); // Update the filtered data state
    handleFilterClose(); // Close the dialog
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end',marginTop:'-3%', gap:1}}>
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
        <Tooltip title="Filter">
         <Button
               color="warning"
               onClick={handleFilterClick}
               variant="outlined"
               startIcon={<FilterListIcon />}
               sx={{ textTransform: "none" }}
             >
               Filter
             </Button>
        </Tooltip>
        <input type="search" className='form-control' placeholder='Search' style={{ width: '200px' }} value={searchQuery} onChange={handleSearch} />
      </Box>
      <br />
      <Box width="100%">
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

                  <TableCell align="center" width={'50'} sx={{ border: '1px solid black' }}>S.No</TableCell>
                  <TableCell align="center" width="400" sx={{ border: '1px solid black' }}>Failure Category</TableCell>
                  <TableCell align="center" width="400" sx={{ border: '1px solid black' }}>Failure Sub Category</TableCell>
                  {role_name !== "ROLE_SUPER_USER" && (
                  <TableCell align="center" width="100" sx={{ border: '1px solid black' }}>Action</TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData && filteredData.length > 0 ? (
                  filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell align="center" sx={{ border: '1px solid black' }}>{index + 1}</TableCell>
                      <TableCell align="center" sx={{ border: '1px solid black' }}>{item?.possibleRootCause?.name}</TableCell>
                      <TableCell align="center" sx={{ border: '1px solid black' }}>{item?.name}</TableCell>

                      {role_name !== "ROLE_SUPER_USER" && (
                      <TableCell align="center" style={{ position: 'sticky', right: 0, background: 'white' }}
                        sx={{ border: '1px solid black' }}
                      >
                        <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleButtonClick(item.id)}
                    >
                      <Icon color="success">edit</Icon>
                    </IconButton>
                        <IconButton
                          size="small"
                          color="secondary"
                          // onClick={() => handleDelete(item.id)}
                          onClick={() => handleOpenDialog(item.id)} // Pass the specific id
                        >
                          {deleting === item.id ? (
                            <CircularProgress size={20} color="secondary" />
                          ) : (
                            <Icon color="warning">delete</Icon>
                          )}
                        </IconButton>
                      </TableCell>
                      )}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      {/* <CircularProgress/> */}
                      No Data Available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </StyledTable>
          </TableContainer>
        </Box>
      </Box>
      <FailureCategoryForm
        buttonFormState={buttonFormState}
        sno={sno}
        userId={id}
        func={pull_data}
        title="Edit Failure Sub Category"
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
            Are you sure you want to delete this Sub Category.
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
     

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
        <CustomTablePagination
          rowsPerPageOptions={[7, 25, 50, 100]}
          colSpan={3}
          // count={data && data.length > 0 ? data.length : 0}
          count={filteredData.length}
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

      <Dialog open={subCategoryFilter} aria-labelledby="form-dialog-title" maxWidth="md">

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>


                  <Grid item lg={12}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="possible-issue-label">Select Failure Category</InputLabel>
                      <Select
                        labelId="possible-issue-label"
                        id="possibleIssueId"
                        value={possibleIssueId}
                        // onChange={(e) => setPossibleIssueId(e.target.value)}
                        onChange={(e) => {
                          const selectedRootCause = possibleIssue1.find((possibleIssue) => possibleIssue.id === e.target.value);
                          setPossibleIssueId(selectedRootCause ? selectedRootCause.id : 0); // Store ID
                          setPossibleIssueName(selectedRootCause ? selectedRootCause.name : ''); // Store Name
                        }}
                        label="Select Failure Category"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {possibleIssue1.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  {/* <Grid item lg={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="possible-rootcause-label">Select Failure Category</InputLabel>
                      <Select
                        labelId="possible-rootcause-label"
                        id="possibleRootCauseId"
                        value={possibleRootCauseId}
                        onChange={(e) => {
                          const selectedRootCauseCategory = possibleRootCause1.find(
                            (possibleRootCause) => possibleRootCause.id === e.target.value
                          );
                          setPossibleRootCauseId(selectedRootCauseCategory ? selectedRootCauseCategory.id : 0); // Store ID
                          setPossibleRootCauseName(selectedRootCauseCategory ? selectedRootCauseCategory.name : ''); // Store Name
                        }}
                        label="Select Failure Category"
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {possibleRootCause1.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid> */}
                  <Grid item xs={12}>
                    <Grid container justifyContent="flex-end">
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={handleFilterClose}
                        sx={{ mx: 0.5 }}
                      >
                        Cancel
                      </Button>
                      <LoadingButton color="primary" variant="contained" type="submit" loading={loading}>
                        <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                      </LoadingButton>
                    </Grid>
                  </Grid>
                  {/* <Button variant="contained" className="btn btn-primary" type="submit">
                Submit
              </Button> */}



                </Grid>

              </CardContent>
            </Card>
          </ValidatorForm>
        </DialogContent>
      </Dialog>
      <Snackbar open={openSuccessAlert} autoHideDuration={6000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          {successStatus}
        </Alert>
      </Snackbar>
      <Snackbar open={openErrorAlert} autoHideDuration={6000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          Failed to delete division..
        </Alert>
      </Snackbar>
    </>
  );
};

export default FailureCategoryTable;
