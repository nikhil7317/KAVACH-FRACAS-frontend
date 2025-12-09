// Division Table //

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
  Grid,
  TableRow,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Tooltip,
  InputLabel,
  Select,
  FormControl,
  Card,
  CardContent,
  Stack,
  MenuItem,
  CircularProgress, TableContainer, Paper
} from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import FilterListIcon from '@mui/icons-material/FilterList';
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
import DivisionForm from './DivisionForm';
import { Reorder } from '@mui/icons-material';
import jsPDF from 'jspdf';
import { LoadingButton } from '@mui/lab';
import 'jspdf-autotable';
import XLSX from 'xlsx';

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

const DivisionTable = (props) => {
  const [page, setPage] = useState(0);
  const [successStatus, setSuccessStatus] = useState();
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonState, setButtonState] = useState(false);
  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [id, setId] = useState();
  const [zones, setZones] = useState([]);
  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [deleting, setDeleting] = useState(null); // State to track the row being deleted
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [zoneName, setZoneName] = useState('');
  const [divisionFilter, setDivisionFilter] = useState(false);
  const [data, setData] = useState([]);
  const [zoneId, setZoneId] = useState(0);
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  var role_name = sessionData.role?.name


  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      getDivisionList();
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
      getDivisionList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getDivisionList(user_id);
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));
  // NEW GATE DIVISIOON LIST //

  async function getDivisionList() {
    const token = serviceToken;
    try {
      const response = await axios.get('/division/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        params: {
          include: 'zone' // Ensure backend includes zone data
        }
      });
 

      if (response.data.status === '400' || response.data.status === undefined) {
        setData([]); // Set empty array instead of empty object
      } else {
        setData(response.data.data);
      }
    } catch (error) {
      console.log(error);
      setData([]); // Set empty array on error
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

  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };

  const handleFilterClick = () => {

    // setShowFilterCard(!showFilterCard);
    setDivisionFilter(true);
  };
  const handleFilterClose = () => {

    // setShowFilterCard(!showFilterCard);
    setDivisionFilter(false);

  };


  // Handle Search
  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
    // Apply both search and zone filter
    const filteredList = filterResult({
      zoneId,
      searchQuery: event.target.value
    }, data);
    setFilteredData(filteredList);
  };
  //   const handleSearch = (event) => {
  //   setSearchQuery(event.target.value);
  // };
  const handleDelete = async () => {
    setLoading(true); // Start loading
    try {
      const token = serviceToken;

      // Call API to delete the designation
      const response = await axios.delete(`/division/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        setSuccessStatus('Division Deleted Successfully.');
        setOpenSuccessAlert(true);

        // Re-fetch the designation list after successful deletion
        await getDivisionList(user_id); // Ensure `userId` is available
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

  // ADD NEW FILTER RESULT //
  const filterResult = (query, data) => {
    return data.filter((item) => {
      const matchesZone = zoneId === 0 || item.zone?.id === zoneId;
      const matchesSearch = searchQuery === '' ||
        item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.zone?.code?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesZone && matchesSearch;
    });

    // const filterResult = (query, data) => {
    // return data.filter((item) => {
    //   // Safely handle potentially null/undefined values
    //   const itemZoneCode = item.zone?.code?.toLowerCase() || '';
    //   const queryZoneName = query.zoneName?.toLowerCase() || '';

    //   return queryZoneName ? itemZoneCode.includes(queryZoneName) : true;
    // });
  };

  // Use - Effect //
  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(item => {
      // Safely handle potentially null/undefined values with optional chaining and fallbacks
      const itemName = item.name?.toLowerCase() || '';
      const itemCode = item.code?.toLowerCase() || '';
      const itemZoneCode = item.zone?.code?.toLowerCase() || '';

      return (
        itemName.includes(lowercasedFilter) ||
        itemCode.includes(lowercasedFilter) ||
        itemZoneCode.includes(lowercasedFilter)
      );
    });
    setFilteredData(filteredData);
  }, [searchQuery, data]);



  const exportToExcel = () => {
    try {
      let today = new Date();
      let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

      const dataToExport = [
        ['S.No.', 'Zone', 'Name', 'Code'],
        ...data.map((item, index) => [
          index + 1,
          item.zone ? item.zone.code : '-',
          item.name,
          item.code
        ])
      ];


      const ws = XLSX.utils.aoa_to_sheet(dataToExport);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

      XLSX.writeFile(wb, 'Division Table ' + date + '.xlsx');
    } catch (error) {
      setExcelDownloadLoading(false);
    } finally {
      setExcelDownloadLoading(false);
    }
  };

  useEffect(() => {

    // Fetch data using Axios within useEffect
    const fetchZone = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/zone/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        setZones(response.data.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchZone();
  }, []); // Empty dependency array to run effect only once when component mounts


const handleFilterSubmit = () => {
  const filteredList = filterResult({ zoneId, searchQuery }, data);
  setFilteredData(filteredList);
  handleFilterClose();
};

// const handleFilterSubmit = () => {
//   const searchQueryObj = {
//     zoneName,
//     searchQuery: searchQuery || '' // Ensure searchQuery is a string (fallback to empty string)
//   };


//   const filteredList = filterResult(searchQueryObj, data); // Apply the filter
//   setFilteredData(filteredList); // Update filtered data state
//   handleFilterClose(); // Close the dialog
// };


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
                <TableCell align="center" width={'5%'} sx={{ border: '1px solid black' }}>S.No</TableCell>
                <TableCell align="center" width="300" sx={{ border: '1px solid black' }}>Zone</TableCell>
                <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Name</TableCell>
                <TableCell align="center" width="300" sx={{ border: '1px solid black' }}>Code</TableCell>
                {role_name !== "ROLE_SUPER_USER" && (
                  <TableCell align="center" width="100" sx={{ border: '1px solid black' }}>Action</TableCell>
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredData && filteredData.length > 0 ? (
                filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell align="center" sx={{ border: '1px solid black' }}>{index + 1 + (page * rowsPerPage)}</TableCell>
                    <TableCell align="center" sx={{ border: '1px solid black' }}>{item.zone ? item.zone.code : '-'}</TableCell>
                    <TableCell align="center" sx={{ border: '1px solid black' }}>{item.name}</TableCell>
                    <TableCell align="center" sx={{ border: '1px solid black' }}>{item.code}</TableCell>
                    {role_name !== "ROLE_SUPER_USER" && (
                      <TableCell align="center" style={{ position: 'sticky', right: 0, background: 'white' }}
                        sx={{ border: '1px solid black' }}
                      >
                        <IconButton
                          size="small"
                          color="success"
                          onClick={handleEditClick(item.id)}
                        >
                          <Icon>edit</Icon>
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
                            <Icon>delete</Icon>
                          )}
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    {/* <CircularProgress/> */}
                    No Data Available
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
    </Box>
    <DivisionForm
      buttonFormState={buttonFormState}
      sno={sno}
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
          Are you sure you want to delete this division.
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
    {/* <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      /> */}


    <Dialog open={divisionFilter} aria-labelledby="form-dialog-title" maxWidth="md">

      <Box py="0px" />

      <DialogContent>
        <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item lg={12}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <InputLabel id="zone-label">Select Zone</InputLabel>
                    <Select
                      labelId="zone-label"
                      id="zoneId"
                      value={zoneId} // Use zoneId for the dropdown value
                      onChange={(e) => {
                        const selectedZone = zones.find((zone) => zone.id === e.target.value);
                        setZoneId(selectedZone ? selectedZone.id : 0); // Store ID
                        setZoneName(selectedZone ? selectedZone.code : ''); // Store Name
                      }}
                      label="Select Zone"
                      fullWidth
                    >
                      <MenuItem value={0}>All</MenuItem>
                      {zones.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.code}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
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
                    {/* <Button variant="contained" className="btn btn-primary" type="submit">
                Submit
              </Button> */}

                    <LoadingButton color="primary" variant="contained" type="submit" loading={loading}>
                      <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                    </LoadingButton>

                  </Grid>
                </Grid>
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

export default DivisionTable;
