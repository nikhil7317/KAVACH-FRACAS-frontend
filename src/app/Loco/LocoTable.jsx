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
  TableContainer, Paper,
  Tooltip,
  CircularProgress,
  Stack,
  Card, CardContent, Grid, FormControl, InputLabel, MenuItem, Select
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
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
// import SenderIdForm from './SMSBalanceForm';
import axios from 'axios.js';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import LocoForm from './LocoForm';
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


const LocoTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonState, setButtonState] = useState(false);

  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [id, setId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  // const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [LocoFilter, setLocoFilter] = useState(false)
  const [data, setData] = useState([]);
  const [firms, setfirms] = useState([]);

  const [sheds, setSheds] = useState([]);
  const [locoTypes, setLocoTypes] = useState([]);
  const [locoTypeId, setLocoTypeId] = useState(0);
  const [locoTypeName, setLocoTypeName] = useState('');
  const [firm, setFirm] = useState(0);
  const [locoType, setLocoType] = useState(0);
  const [firmName, setFirmName] = useState('');
  const [shed, setShed] = useState(0);
  const [shedName, setShedName] = useState('');
  const [locoVersion, setLocoVersion] = useState([]);
  const[locoVersionId,setLocoVersionId]=useState(0);
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  var role_name = sessionData.role?.name
  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      getLocoList();
    }
  };

  const handleLocoTypeChange = (e) => {
    const selectedLocoType = locoTypes.find((locotype) => locotype.id === e.target.value);
    setLocoType(selectedLocoType ? selectedLocoType.id : 0); // Store ID
    setLocoTypeName(selectedLocoType ? selectedLocoType.name : ''); // Store Name
  };

  const handleFirmChange = (e) => {
    const selectedFirm = firms.find((firm) => firm.id === e.target.value);
    setFirm(selectedFirm ? selectedFirm.id : 0);
    setFirmName(selectedFirm ? selectedFirm.name : '');
  };

  const handleShedChange = (e) => {
    const selectedShed = sheds.find((shed) => shed.id === e.target.value);
    setShed(selectedShed ? selectedShed.id : 0);
    setShedName(selectedShed ? selectedShed.name : '');
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchfirm = async () => {
      try {

        const response = await axios.get("/firm/");

        setfirms(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchfirm();
  }, []);

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchshed = async () => {
      try {

        const response = await axios.get("/shed/");

        setSheds(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchshed();
  }, []);

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchlocoType = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get("/locoType/", {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        setLocoTypes(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchlocoType();
  }, []);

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

  const handleFilterClick = () => {

    // setShowFilterCard(!showFilterCard);
    setLocoFilter(true);
  };

  const handleFilterClose = () => {

    setLocoFilter(false); // Close the filter dialog
  };
  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };


  const handleButtonClick = (id) => {
    //console.log('divisionid', id);
    setButtonFormState(true);
    setId(id);
  }

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };
  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(item =>
      item?.locoNo?.toLowerCase().includes(lowercasedFilter) ||
      item?.month?.toString().toLowerCase().includes(lowercasedFilter) ||
      item?.firm?.name?.toLowerCase().includes(lowercasedFilter) ||
      (item?.condemned ? item.condemned.toLowerCase().includes(lowercasedFilter) : false) ||
      item?.locoType?.name?.toLowerCase().includes(lowercasedFilter) ||
      item?.shed?.name?.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredData(filteredData);
    setPage(0);
  }, [searchQuery, data]);


  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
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






  useEffect(() => {
    if (props.reload) {
      const sessionData = JSON.parse(localStorage.getItem('sessionData'));
      var user_id = sessionData.user_id;
      setUserId(user_id);
      getLocoList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getLocoList(user_id);
  };


  const serviceToken = JSON.parse(localStorage.getItem('token'));
  async function getLocoList() {
    const token = serviceToken;
    //console.log('serviceToken', token);
    try {
      setLoading(true);
      const response = await axios.get('/loco/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      // console.log('locoresponse', response.data.data)
      if (response.data.status === '400' || response.data.status === undefined) {
        setData({});
        // console.log('empty list');
      } else {
        setLoading(false)
        setData(response.data.data);
        const uniqueData = response.data.data.reduce((acc, item) => {
          if (!acc.some((i) => i.version === item.version)) {
            acc.push(item);
          }
          return acc;
        }, []);

        setLocoVersion(uniqueData);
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
      ['S.No.', 'LocoNo', 'Firm Name', 'Loco Type', 'Loco Version', 'Condemned', 'Shed Name', 'Date'],
      // Include the table body data
      ...data.map(({ count, locoNo, firm, locoType, shed, month, version, condemned }, index) => [
        index + 1,
        locoNo,
        firm?.name || '',
        locoType?.name || '',
        version || '',
        condemned || '',
        shed?.name || '',
        month,
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'Loco Table ' + date + '.xlsx');
  }catch(error){
    setExcelDownloadLoading(false);
  } finally{
    setExcelDownloadLoading(false);
  }
  };

  const handleDelete = async () => {
    try {
    
      const token = serviceToken;
      const response = await axios.delete(`/loco/${selectedId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }



      });
      setSuccessStatus('Loco Deleted Successfully.');
      if (response.status === 200) {
        setOpenSuccessAlert(true);
        // props.func({ form: false, table: true });
        await getLocoList(user_id);
      }
      else {
        setOpenErrorAlert(true);
      }

    }
    catch (error) {
      console.error('Error deleting user:', error);
    } finally {
      setLoading(false);
      handleCloseDialog();
    }
  }


  const filterResult = (query, data) => {
    return data.filter((item) => {
      // Check if query properties exist before calling .toLowerCase()
      const matchLocoType = query.locoTypeName
        ? item.locoType?.name?.toLowerCase().includes(query.locoTypeName.toLowerCase())
        : true;

      const matchFirm = query.firmName
        ? item.firm?.name?.toLowerCase().includes(query.firmName.toLowerCase())
        : true;

      const matchShed = query.shedName
        ? item.shed?.name?.toLowerCase().includes(query.shedName.toLowerCase())
        : true;

      return matchLocoType && matchFirm && matchShed;
    });
  };


  // Handle filter submit
  const handleFilterSubmit = () => {
    const searchQueryObj = {
      locoTypeName,
      firmName,
      shedName,
      locoVersionId,
      searchQuery: searchQuery || '' // Ensure searchQuery is a string (fallback to empty string)
    };
    const filteredList = filterResult(searchQueryObj, data); // Apply the filter
    setFilteredData(filteredList); // Update filtered data state
    setPage(0);
    handleFilterClose(); // Close the dialog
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
                  <TableCell align="center" width="50" sx={{ border: '1px solid black' }}>
                    S.No
                  </TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Loco No</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>NMS Loco Id</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Firm</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Loco Type</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Loco Version</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Condemned</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Shed Name</TableCell>
                  {/* <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Date</TableCell> */}
                  {role_name !== "ROLE_SUPER_USER" && (
                  <TableCell align="center" width="100"  sx={{
                        position: "sticky",
                        right: 0,
                        backgroundColor: "white", 
                        zIndex: 1, 
                        border: "1px solid black",
                      }}>Action</TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData && filteredData.length > 0 ? (
                  filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map(({ locoNo, nmsLocoId, firm, locoType, shed, id, month, version, condemned }, index) => (
                      <TableRow key={index}>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>
                          {page * rowsPerPage + index + 1}
                        </TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{locoNo}</TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{nmsLocoId}</TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{firm?.name}</TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{locoType?.name}</TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{version}</TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{condemned}</TableCell>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>{shed?.name}</TableCell>
                        {/* <TableCell align="center" sx={{ border: '1px solid black' }}>{month}</TableCell> */}
                        {role_name !== "ROLE_SUPER_USER" && (
                        <TableCell
                          align="center"
                          style={{ position: 'sticky', right: 0, background: 'white' }}
                          sx={{ border: '1px solid black' }}
                        >
                          <Stack direction="row" spacing={1}>
                            <IconButton
                              onClick={() => handleButtonClick(id)}
                              sx={{ paddingLeft: '0', paddingRight: '0' }}
                            >
                              <Tooltip title="Edit">
                                <Icon color="success">edit</Icon>
                              </Tooltip>
                            </IconButton>
                            <IconButton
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
                    ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} align="center">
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
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
        <CustomTablePagination
          rowsPerPageOptions={[7, 25, 50, 100]}
          colSpan={3}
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

      <LocoForm
        buttonFormState={buttonFormState}
        sno={sno}
        userId={id}
        func={pull_data}
        title="Edit Loco"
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
            Are you sure you want to delete this Loco?.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} className="bg-danger" disabled={loading} variant="contained">
            No </Button>
          <Button
                      onClick={handleDelete}
                      autoFocus
                      disabled={loading}
                      variant="contained"
                    >
                      {loading ? <CircularProgress size={24} color="inherit" /> : "Yes"}
                    </Button>

        </DialogActions>
      </Dialog>
      <Dialog open={LocoFilter} aria-labelledby="form-dialog-title" maxWidth="md">

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>


                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="select-loco-type-label">Select LocoType</InputLabel>
                      <Select
                        labelId="select-loco-type-label"
                        id="select-loco-type"
                        value={locoType}
                        label="Select LocoType"
                        onChange={handleLocoTypeChange}
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {locoTypes.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="select-firm-label">Select Firm</InputLabel>
                      <Select
                        labelId="select-firm-label"
                        id="select-firm"
                        value={firm}
                        label="Select Firm"
                        onChange={handleFirmChange}
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {firms.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="select-shed-label">Select Shed</InputLabel>
                      <Select
                        labelId="select-shed-label"
                        id="select-shed"
                        value={shed}
                        label="Select Shed"
                        onChange={handleShedChange}
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {sheds.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={12} md={12} sm={12} xs={12}>
                    <FormControl fullWidth>
                      <InputLabel id="demo-select-small-label">Select LocoVersion</InputLabel>
                      <Select
                        labelId="demo-select-small-label"
                        id="demo-select-small"
                        name="locoVersion"
                        value={locoVersionId || ''} // Ensure controlled component
                        label="Select LocoVersion"
                        onChange={(e) => setLocoVersionId(e.target.value)}
                        fullWidth
                      >
                        <MenuItem value=""></MenuItem>
                        {locoVersion.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.version}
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
          Failed to delete Loco..
        </Alert>
      </Snackbar>
    </>
  );
};

export default memo(LocoTable);
