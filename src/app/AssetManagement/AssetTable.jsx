import {
  Box,
  Tooltip,
  Icon,
  IconButton,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  TableContainer
  , Paper,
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
import { useState, useEffect, useCallback } from 'react';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import './style.css';
import AssetForm from './AssetForm';
// import zIndex from '@mui/material/styles/zIndex';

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
    fontSize: '14px'
  },
  '& tbody td': {
    padding: theme.spacing(1),
    // textAlign: 'center',
  },
  '& tbody tr:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '& tbody tr:hover': {
    backgroundColor: theme.palette.action.focus,
  },
}));
const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '80%',
  bgcolor: 'background.paper',
  borderRadius: '8px',
  boxShadow: 24,
  p: 4,
};

const AssetTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [data, setData] = useState([]);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [id, setId] = useState();

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const exportToExcel = () => {
    let today = new Date();

    // Custom date format: YYYY/dd/mm HH:mm:ss
    let date = today.getFullYear() + '/' +
      ('0' + today.getDate()).slice(-2) + '/' +
      ('0' + (today.getMonth() + 1)).slice(-2) + ' ' +
      ('0' + today.getHours()).slice(-2) + ':' +
      ('0' + today.getMinutes()).slice(-2) + ':' +
      ('0' + today.getSeconds()).slice(-2);

    date = date.replace(/\//g, '-');

    const tableData = data.map((item, index) => [
      // index + 1, // S.No.
      item.assetId,
      item.assetName,
      item.assetType,
      item.station?.division?.name,
      item.station?.code,
      item.firm.name,
      item.location,
      item.latitude,
      item.longitude,
      item.doc,
      item.codalLife,
      item.warrantyPeriod,
    ]);

    const dataToExport = [
      // Include the table header data
      [
        // 'S.No.',
        'Asset Id',
        'Asset Name',
        'Asset Type',
        'Division',
        'Kavach Station',
        'OEM',
        'Location',
        'Latitude',
        'Longitude',
        'DOC',
        'Codal Life',
        'Warranty Period',
      ],
      ...tableData

    ];

    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    const customer_name = sessionData.name;

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, `${customer_name} - Kavach Assets List ${date}.xlsx`);
  };

  useEffect(() => {

    const lowercasedSearchTerm = searchQuery.toLowerCase();
    const filteredData = data.filter(item => {
      // Adjust this logic to match all searchable columns
      return Object.values(item).some(
        value => value && value.toString().toLowerCase().includes(lowercasedSearchTerm)
      );
    });
    setFilteredData(filteredData);
  }, [searchQuery, data]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  useEffect(() => {
    if (props.reload) {
      getAssetList();
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getAssetList();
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

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  async function getAssetList() {

    const token = serviceToken;

    try {

      const response = await axios.get('/asset/', {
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
  }

  const handleButtonClick = (id) => {
    setButtonFormState(true);
    setId(id);
  }

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    const table_reload = data.table;
    if (table_reload) {
      getAssetList();
    }
  };


  return (
    <>

      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-3%' , gap:1}}>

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

          <input type="search" className='form-control' placeholder='Search' value={searchQuery} onChange={handleSearch} style={{ width: '200px' }} />

        </Box>
        <br />
      </Box>

      <AssetForm buttonFormState={buttonFormState} func={pull_data} userId={id} title="Edit Asset" />

      <Box width="100%">
        <Box width="100%" minHeight="50vh">
          <TableContainer component={Paper}
            sx={{
              borderTop: '2px solid wheat',
              minHeight: '50vh',
              maxHeight: 600, // Set fixed height for the table
              overflow: "auto", // Enable scrollbars
            }}>
            <StyledTable>
              <TableHead>
                <TableRow>
                  <TableCell align="center" width="50">SNo</TableCell>
                  <TableCell align="center" width="90">Asset Id</TableCell>
                  <TableCell align="center" width="110">Asset Name</TableCell>
                  <TableCell align="center" width="110">Asset Type</TableCell>
                  <TableCell align="center" width="90">Division</TableCell>
                  <TableCell align="center" width="120">Kavach Station</TableCell>
                  <TableCell align="center" width="80">OEM</TableCell>
                  <TableCell align="center" width="180">Location</TableCell>
                  <TableCell align="center" width="100">Latitude</TableCell>
                  <TableCell align="center" width="100">Longitude</TableCell>
                  <TableCell align="center" width="90">DOC</TableCell>
                  <TableCell align="center" width="80">Codal Life</TableCell>
                  <TableCell align="center" width="120">Warranty Period</TableCell>
                  <TableCell align="center" width="90">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody height="auto">
                {filteredData && filteredData.length > 0 ? (
                  filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
                    <TableRow key={index}>
                      <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                      <TableCell align="center">{row.assetId}</TableCell>
                      <TableCell align="center">{row.assetName}</TableCell>
                      <TableCell align="center">{row.assetType}</TableCell>
                      <TableCell align="center">{row.station?.division?.name}</TableCell>
                      <TableCell align="center">{row.station?.code}</TableCell>
                      <TableCell align="center">{row.firm.name}</TableCell>
                      <TableCell align="center">{row.location}</TableCell>
                      <TableCell align="center">{row.latitude}</TableCell>
                      <TableCell align="center">{row.longitude}</TableCell>
                      <TableCell align="center">{row.doc}</TableCell>
                      <TableCell align="center">{row.codalLife} year</TableCell>
                      <TableCell align="center">{row.warrantyPeriod} year</TableCell>
                      {/* <TableCell align="center">{"-"}</TableCell>
                      <TableCell align="center">{"-"}</TableCell>
                      <TableCell align="center">{"-"}</TableCell> */}
                      <TableCell align="center">

                        {/* <IconButton
                          onClick={() => handleButtonClick(row.id)}
                          sx={{ paddingLeft: '0', paddingRight: '0' }}
                        >
                          <Tooltip title="Edit">
                            <Icon color="success">edit</Icon>
                          </Tooltip>
                        </IconButton> */}

                        {/* <IconButton
                          onClick={() => handleDelete(id)}
                          sx={{ paddingLeft: '0', paddingRight: '0' }}
                        >
                          <Tooltip title="delete">
                            <Icon color="warning">delete</Icon>
                          </Tooltip>
                        </IconButton> */}

                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell align="center" colSpan={14}>
                      No data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </StyledTable>
          </TableContainer>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <CustomTablePagination
            rowsPerPageOptions={[10, 25, 50, 100]}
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
    </>
  );
};

export default AssetTable;
