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
  Button, TableContainer, Paper,
  Switch,
  Tooltip,
  Stack,
  CircularProgress,
  TextField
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
import StationForm from './SubCategoryForm';
import { Reorder } from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import RoleForm from './SubCategoryForm';
import SubCategoryForm from './SubCategoryForm';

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

const PossibleIssueTable = (props) => {
  const [page, setPage] = useState(0);
  const [successStatus, setSuccessStatus] = useState();
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [buttonState, setButtonState] = useState(false);

  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [id, setId] = useState();
  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [category,setCategory] = useState([]);
  const [data, setData] = useState([]);
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  var role_name = sessionData.role?.name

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

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

    
  useEffect(() => {
    if (!Array.isArray(data)) {
      setFilteredData([]);
      return;
    }
    if (!searchQuery.trim()) {
      setFilteredData(data);
      return;
    }
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(item =>{
      const itemName = item?.name?.toLowerCase() || '';
      const categoryName = item?.issueCategory?.name?.toLowerCase() || '';
      return (
        itemName.includes(lowercasedFilter) ||
        categoryName.includes(lowercasedFilter)
      );
    })

      
    setFilteredData(filteredData || []);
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
      getSubCategoryList(user_id);
    }
  }, [props.reload]);

   const loadDataOnlyOnce = useCallback(() => {
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.user_id;
    setUserId(user_id);
    getSubCategoryList(user_id);
  }, []);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  // useEffect(() => {
  //   loadDataOnlyOnce();
  // }, [loadDataOnlyOnce]);

  // const loadDataOnlyOnce = () => {
  //   const sessionData = JSON.parse(localStorage.getItem('sessionData'));
  //   var user_id = sessionData.user_id;
  //   setUserId(user_id);
  //   getSubCategoryList(user_id);
  // };


  const serviceToken = JSON.parse(localStorage.getItem('token'));
  async function getSubCategoryList() {
    const token = serviceToken;
    try {
      const response = await axios.get('/possibleIssue/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      if (response.data.status === '400' || response.data.status === undefined) {
        setData({});

      } else {
        debugger;
        setData(response.data.data);
      }
      
    } catch (error) {
      console.log(error);
    }
    props.func({ form: false, table: false });
  }
  // Handle Dailog Openning //
const handleOpenDialog = (id) => {

  setSelectedId(id);
  setOpenDialog(true);
};

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };

  useEffect(() => {

}, [selectedId]);

useEffect(() => {
}, [data]);

  // Handle Delete //
  const handleDelete = async () => {
    setLoading(true);
    try {
      const token = serviceToken;
      
      const response = await axios.delete(`/possibleIssue/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 200) {
        setSuccessStatus('Sub-Category deleted successfully');
        setOpenSuccessAlert(true);
        getSubCategoryList();
      } else {
        setSuccessStatus('Failed to delete Sub Category.');
        setOpenErrorAlert(true);
      }
    } catch (error) {
      console.error('Delete error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      setOpenErrorAlert(true);
    } finally {
      setLoading(false);
      setOpenDialog(false); // Fixed: pass false instead of undefined
    }
  };

  const exportToExcel = () => {
    try{
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const dataToExport = [
      // Include the table header data
      ['S.No.', 'Category', 'Sub-Category'],
      // Include the table body data
      ...data.map(({ name, issueCategory }, index) => [
        index + 1,
        issueCategory?.name || "N/A",
        name,
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'SubCategory List' + date + '.xlsx');
  } catch(error){
    setExcelDownloadLoading(false);
  } finally{
    setExcelDownloadLoading(false);
  }
  };

  const exportToPDF = async () => {
    let today = new Date();
    let date = today.getDate() + '-' + parseInt(today.getMonth() + 1) + '-' + today.getFullYear();

    const rows = await preparePDFData(data);

    const doc = new jsPDF({ orientation: 'l' });

    var width = doc.internal.pageSize.getWidth();
    doc.text('Possible Issue Lists', width / 2, 20, { align: 'center' });

    doc.autoTable({
      head: [
        ['S.No.', 'Name']
      ],
      body: rows,
      startY: 30
    });
    doc.save('Possible Issue Pdf ' + date + '.pdf');
  };

  const preparePDFData = async (data) => {
    // Process and prepare the data here
    const rows = [];
    data.forEach((item, index) => {
      rows.push([
        index + 1,
        item.issueCategory?.name || "N/A", // Category data
      item.name, // Sub-Category data

      ]);
    });

    return rows;
  };
  return (
    <>

      <Box sx={{
        display: 'flex', justifyContent: 'flex-end', marginTop: '-3%', gap:1
      }}>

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
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search"
          value={searchQuery}
          onChange={handleSearch}
          sx={{ width: '200px', ml: 1 }}
        />
      </Box >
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
                  <TableCell align="center" width="100" sx={{ border: '1px solid black' }}>
                    S.No
                  </TableCell>
                  <TableCell align="center" width="250" sx={{ border: '1px solid black', fontWeight: 'bold' }}>Category</TableCell>
                  <TableCell align="center" width="250" sx={{ border: '1px solid black', fontWeight: 'bold' }}>Sub-Category</TableCell>
                  {role_name !== "ROLE_SUPER_USER" && (
                  <TableCell align="center" width="100" sx={{ border: '1px solid black' }}>Action</TableCell>
                  )}

                </TableRow>
              </TableHead>
              {/* </TableHead> */}
            <TableBody>
                  {filteredData && filteredData.length > 0 ? (
                    filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map(({ name, issueCategory, id }, index) => (
                     <TableRow key={id}>
                        {/* 1. S.No Data */}
                        <TableCell align="center" sx={{ border: '1px solid black' }}>
                          {page * rowsPerPage + index + 1}
                        </TableCell>
          
                       {/* 2. Category Data */}
                       <TableCell align="center" sx={{ border: '1px solid black' }}>
                          {issueCategory?.name || "N/A"}
                        </TableCell>
          
                        {/* 3. Sub-Category Data */}
                        <TableCell align="center" sx={{ border: '1px solid black' }}>
                           {name}
                        </TableCell>
          
                        {/* 4. Action Buttons */}
                        {role_name !== "ROLE_SUPER_USER" && (
                        <TableCell align="center" sx={{ border: '1px solid black' }}>
                          <Stack direction="row" spacing={1} justifyContent="center">
                            <IconButton onClick={() => handleButtonClick(id)}>
                                <Tooltip title="Edit">
                                  <Icon color="success">edit</Icon>
                                </Tooltip>
                            </IconButton>
                               <IconButton onClick={() => handleOpenDialog(id)}>
                                  <Tooltip title="Delete">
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
                          <TableCell colSpan={role_name !== "ROLE_SUPER_USER" ? 4 : 3} align="center">No Data Available</TableCell>
                        </TableRow>
                     )}
            </TableBody>
            </StyledTable>
          </TableContainer>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <CustomTablePagination
            rowsPerPageOptions={[7, 25, 50, 100]}
            colSpan={role_name !== "ROLE_SUPER_USER" ? 4 : 3}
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
      </Box >

      <SubCategoryForm
        buttonFormState={buttonFormState}
        userId={id}
        sno={sno}
        func={pull_data}
        title="Edit SubCategory"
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
            Are you sure you want to delete this SubCategory?.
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
          Failed to delete Possible Issue..
        </Alert>
      </Snackbar>
    </>
  );
};

export default memo(PossibleIssueTable);
