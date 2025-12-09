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
  Tooltip,
  Stack,
  CircularProgress,
  TableContainer,
  Paper
  , Card, CardContent, FormControl, InputLabel, Select, MenuItem, Grid
} from '@mui/material';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import { LoadingButton } from '@mui/lab';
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
import StationForm from './StationForm';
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

const StationTable = (props) => {
  const [page, setPage] = useState(0);
  const [successStatus, setSuccessStatus] = useState();
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [id, setId] = useState();
  const [buttonState, setButtonState] = useState(false);
  const [zones, setZones] = useState([]);
  // const [zoneId, setZoneId] = useState(0);
  // const [zoneName, setZoneName] = useState('');
  const [tableLoading, setTableLoading] = useState(true);
  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [firm, setFirm] = useState([]);

  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [stationFilter, setStationFilter] = useState(false);
  // const [divisionId, setDivisionId] = useState(0);
  // const [firmId, setFirmId] = useState(0);
  const [zoneId, setZoneId] = useState(0);
  const [zoneName, setZoneName] = useState('');
  const [divisionId, setDivisionId] = useState(0);
  const [divisionName, setDivisionName] = useState('');
  const [firmId, setFirmId] = useState(0);
  const [firmName, setFirmName] = useState('');
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));

  var role_name = sessionData.role?.name

  const [divisions, setDivisions] = useState([]);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  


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
    setStationFilter(true);
  };

  const handleFilterClose = () => {

    // setShowFilterCard(!showFilterCard);

    setStationFilter(false);
   
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchFirm = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/firm/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        setFirm(response.data.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchFirm();
  }, []); // Empty dependency array to run effect only once when component mounts
  const handleDelete = async () => {
    setLoading(true); // Start loading
    try {
      const token = serviceToken;

      // Call API to delete the designation
      const response = await axios.delete(`/station/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        setSuccessStatus('Station Deleted Successfully.');
        setOpenSuccessAlert(true);

        // Re-fetch the designation list after successful deletion
        await getStationList(user_id); // Ensure `userId` is available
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


  const [data, setData] = useState([]);

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      getStationList();
    }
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

  useEffect(() => {
    if (props.reload) {
      const sessionData = JSON.parse(localStorage.getItem('sessionData'));
      var user_id = sessionData.user_id;
      setUserId(user_id);
      getStationList(user_id);
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getStationList(user_id);
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  async function getStationList() {
    const token = serviceToken;

    try {
      const response = await axios.get('/station/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.data.status === '400' || response.data.status === undefined) {
        setData({});

      } else {
        setTableLoading(false);
        setData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
    props.func({ form: false, table: false });
  }

  const filterData = (query, data) => {
    const lowercasedFilter = query.toLowerCase();
    return data.filter(item =>
      item.code?.toLowerCase().includes(lowercasedFilter) ||
      item.division?.code?.toLowerCase().includes(lowercasedFilter) ||
      item.division?.zone?.code?.toLowerCase().includes(lowercasedFilter) ||
      item.firm?.name?.toLowerCase().includes(lowercasedFilter) ||
      item.name?.toLowerCase().includes(lowercasedFilter) ||
      // Convert tcassubsysid to string if it exists, otherwise use empty string
      (item.tcassubsysid?.toString() || '').toLowerCase().includes(lowercasedFilter) ||
      item.tcas?.name?.toLowerCase().includes(lowercasedFilter)
    );
  };

  // Define the filterData function
  const filterResult = (query, data) => {
  
    return data.filter((item) => {
      // Check if query properties exist before calling .toLowerCase()
      const matchZone = query.zoneName
        ? item.division?.zone?.code?.toLowerCase().includes(query.zoneName.toLowerCase())
        : true;
      

      const matchDivision = query.divisionName
        ? item.division?.code?.toLowerCase().includes(query.divisionName.toLowerCase())
        : true;

      const matchFirm = query.firmName
        ? item.firm?.name?.toLowerCase().includes(query.firmName.toLowerCase())
        : true;



      // Return true if all conditions match
      return matchZone && matchDivision && matchFirm;
    });
  };


  // Handle filter submit
  const handleFilterSubmit = () => {
    const searchQueryObj = {
      zoneName,
      divisionName,
      firmName,
      searchQuery: searchQuery || '' // Ensure searchQuery is a string (fallback to empty string)
    };

    const filteredList = filterResult(searchQueryObj, data); // Apply the filter
    setFilteredData(filteredList); // Update filtered data state
    handleFilterClose(); // Close the dialog
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchDivision = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/division/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        setDivisions(response.data.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchDivision();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {

    //   // Fetch data using Axios within useEffect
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

  useEffect(() => {
    const filteredData = filterData(searchQuery, data);
    setFilteredData(filteredData);
  }, [searchQuery, data]);

  const exportToExcel = () => {
    try{
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const dataToExport = [
      // Include the table header data
      ['S.No.', 'Zone', 'Division', 'Name', 'Code', 'Firm','Kavach Station Id'],
      // Include the table body data
      ...data.map(({ count, division, code,name,firm, tcassubsysid }, index) => [
        index + 1,
         division?.zone?.code||'-',
         division?.code||'-',
         name||'-',
         code||'-',
         firm?.name||'-',
         tcassubsysid||'-'

      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'Station Table ' + date + '.xlsx');
  } catch(error){
    setExcelDownloadLoading(false);
  } finally{
    setExcelDownloadLoading(false);
  }
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-3%' , gap: 1}}>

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

      <br></br>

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
                  <TableCell align="center" width="50" sx={{ border: '1px solid black' }}>
                    S.No
                  </TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Zone</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Division</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Name</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Code</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Firm</TableCell>
                  <TableCell align="center" width="200" sx={{ border: '1px solid black' }}>Kavach Station Id</TableCell>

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
                {tableLoading ? (
                  <TableRow>
                    <TableCell colSpan={10} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : filteredData && filteredData.length > 0 ? (
                  filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map(
                      (
                        { name, id, code, division, firm, tcas, tcassubsysid },
                        index
                      ) => (
                        <TableRow key={index}>
                        <TableCell align="center" sx={{ border: '1px solid black' }}>
                          {page * rowsPerPage + index + 1}
                        </TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>
                            {division?.zone?.code}
                          </TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>
                            {division?.code}
                          </TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>
                            {name}
                          </TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>
                            {code}
                          </TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>
                            {firm?.name}
                          </TableCell>
                          <TableCell align="center" sx={{ border: '1px solid black' }}>
                            {tcassubsysid}
                          </TableCell>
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
                                onClick={() => handleOpenDialog(id)} // Pass the specific id
                                sx={{ paddingLeft: '0', paddingRight: '0' }}
                              >
                                <Tooltip title="Delete">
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
                      No Data Available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>

            </StyledTable>
          </TableContainer>
        </Box >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <CustomTablePagination
            rowsPerPageOptions={[7, 25, 50, 100]}
            colSpan={3}
            count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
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

      <StationForm
        buttonFormState={buttonFormState}
        userId={id}
        func={pull_data}
        title="Edit Station"
      />

      <Dialog open={stationFilter} aria-labelledby="form-dialog-title" maxWidth="md">

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleFilterSubmit} onClose={handleFilterClose} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>


                  {/* <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="division-label">Select Zone</InputLabel>
                      <Select
                        labelId="zone-label"
                        id="zoneId"
                        value={zoneId}
                        // onChange={(e) => setZoneId(e.target.value)}
                        onChange={(e) => {
                          const selectedZone = zones.find((zone) => zone.id === e.target.value); // Find the selected zone object
                          setZoneId(selectedZone ? selectedZone.id : 0); // Optionally still store the ID
                          setZoneName(selectedZone ? selectedZone.code : ''); // Store the name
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

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="division-label">Select Division</InputLabel>
                      <Select
                        labelId="division-label"
                        id="divisionId"
                        value={divisionId}
                        onChange={(e) => setDivisionId(e.target.value)}
                        label="Select Division"
                        fullWidth
                      // disabled={divisionDisable}
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {divisions.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.code}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="firm-label">Select Firm</InputLabel>
                      <Select
                        labelId="firm-label"
                        id="firmId"
                        value={firmId}
                        onChange={(e) => setFirmId(e.target.value)}
                        label="Select Firm"
                        fullWidth
                      // disabled={divisionDisable}
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {firm.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid> */}
                  <Grid item lg={4}>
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

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="division-label">Select Division</InputLabel>
                      <Select
                        labelId="division-label"
                        id="divisionId"
                        value={divisionId} // Use divisionId for the dropdown value
                        onChange={(e) => {
                          const selectedDivision = divisions.find((division) => division.id === e.target.value);
                          setDivisionId(selectedDivision ? selectedDivision.id : 0); // Store ID
                          setDivisionName(selectedDivision ? selectedDivision.code : ''); // Store Name
                        }}
                        label="Select Division"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {divisions.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.code}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="firm-label">Select Firm</InputLabel>
                      <Select
                        labelId="firm-label"
                        id="firmId"
                        value={firmId} // Use firmId for the dropdown value
                        onChange={(e) => {
                          const selectedFirm = firm.find((f) => f.id === e.target.value);
                          setFirmId(selectedFirm ? selectedFirm.id : 0); // Store ID
                          setFirmName(selectedFirm ? selectedFirm.name : ''); // Store Name
                        }}
                        label="Select Firm"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {firm.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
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

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="confirm-delete-dialog"
        aria-describedby="confirm-delete-dialog-description"
      >
        {/* <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle> */}
        <DialogContent>
          <DialogContentText id="confirm-delete-dialog-description" sx={{ fontWeight: 'bold', color: 'black' }}>
            Are you sure you want to delete this Station?.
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
          Failed to delete Station..
        </Alert>
      </Snackbar>

    </>
  );
};

export default memo(StationTable);
