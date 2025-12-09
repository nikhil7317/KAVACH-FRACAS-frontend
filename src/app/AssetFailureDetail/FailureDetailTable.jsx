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
  CircularProgress
} from '@mui/material';

import { useState, useEffect, useCallback } from 'react';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import MuiAlert from '@mui/material/Alert';
import * as React from 'react';
import 'jspdf-autotable';
import XLSX from 'xlsx';
import './style.css';


// import STCASForm from './STCASForm';
import FailureDetailForm from './FailureDetailForm';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const StyledTable = styled(Table)(({ theme }) => ({
  whiteSpace: 'pre',
  borderRadius: '8px',
  boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  '& thead': {
    backgroundColor: theme.palette.primary.main,
    '& tr': {
      '& th': {
        paddingLeft: 8,
        paddingRight: 8,
        color: theme.palette.common.white,
        fontWeight: 'bold',
      },
    },
  },
  '& tbody': {
    '& tr': {
      transition: 'background-color 0.3s',
      '&:nth-of-type(even)': {
        backgroundColor: theme.palette.action.hover,
      },
      '&:hover': {
        backgroundColor: theme.palette.action.selected,
      },
      '& td': {
        paddingLeft: 8,
        paddingRight: 8,
      },
    },
  },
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

const FailureDetailTable = (props) => {
  const [page, setPage] = useState(0);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState('');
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
    setExcelDownloadLoading(true);
    try{

    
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
      index + 1, // S.No.
      item.assetId,
      item.assetName,
      item.assetType,
      item.station?.division?.name,
      item.station?.code,
    
    ]);


    const dataToExport = [
      // Include the table header data
      [
        'S.No.',
       'OEM',
       'Equipment',
       'Serial No',
       'Year',
       'Reason of Failure',
       'Train No'
      ],
      ...tableData
      
    ];

    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
                const customer_name = sessionData.name;
          
                const ws = XLSX.utils.aoa_to_sheet(dataToExport);
          
                //Styling
          
                // Calculate maximum column width for all columns
                const columnWidths = dataToExport[0].map((_, colIndex) => {
                  if (colIndex === 12 || colIndex === 17 || colIndex === 22 || colIndex === 23) {
                    // Fix column index 12 to a specific width
                    return 50; // Width in characters (wch units; approximately maps to pixel width)
                  }
                  // Dynamically calculate widths for other columns
                  return Math.max(
                    ...dataToExport.map(row => (row[colIndex] ? row[colIndex].toString().length : 0))
                  );
                });
          
                // Set the column widths
                ws['!cols'] = columnWidths.map(width => ({ wch: width + 2 })); // Add padding to calculated widths
          
                // Enable wrapping for column 12
                const range = XLSX.utils.decode_range(ws['!ref']); // Get worksheet range
                for (let row = range.s.r; row <= range.e.r; row++) {
                  var cellAddress = XLSX.utils.encode_cell({ r: row, c: 12 }); // Column 12
                  if (ws[cellAddress]) {
                    ws[cellAddress].s = {
                      alignment: { wrapText: true }, // Enable wrapping
                    };
                  }
                  var cellAddress = XLSX.utils.encode_cell({ r: row, c: 17 }); // Column 12
                  if (ws[cellAddress]) {
                    ws[cellAddress].s = {
                      alignment: { wrapText: true }, // Enable wrapping
                    };
                  }
                  var cellAddress = XLSX.utils.encode_cell({ r: row, c: 22 }); // Column 12
                  if (ws[cellAddress]) {
                    ws[cellAddress].s = {
                      alignment: { wrapText: true }, // Enable wrapping
                    };
                  }
                  var cellAddress = XLSX.utils.encode_cell({ r: row, c: 23 }); // Column 12
                  if (ws[cellAddress]) {
                    ws[cellAddress].s = {
                      alignment: { wrapText: true }, // Enable wrapping
                    };
                  }
                }
          
                const wb = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
          
                XLSX.writeFile(wb, `${customer_name} Asset Failure List ${date}.xlsx`);
          
              } catch (error) {
                setExcelDownloadLoading(false);
                console.error('Error exporting data:', error);
              } finally {
                setExcelDownloadLoading(false);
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

  const serviceToken = JSON.parse(localStorage.getItem('token'));
  
  async function getAssetList() {

    const token = serviceToken;
  
    // try {

    //   const response = await axios.get('/asset', {
    //     headers: {
    //       'Authorization': `Bearer ${token}`,
    //       'Content-Type': 'application/json'
    //     }
    //   });
     
    //   if (response.data.status === '400' || response.data.status === undefined) {
    //     setData({});
        
    //   } else {
       
    //     setData(response.data.data);
    //   }
    // } catch (error) {
    //   console.log(error);
    // }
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
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-3%' }}>
         
          <Tooltip title="Export to Excel">
            <Button
              color="primary"
              //variant="contained"
              type="submit"
              onClick={exportToExcel}
              sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
            >
              {excelDownloadLoading ? (
                                                               <CircularProgress size={20} color="inherit" /> // Show spinner while loading
                                                             ) : (
                                                               <Icon>text_snippet</Icon>
                                                             )}
              {/* <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Excel</Span> */}
            </Button>
          </Tooltip>

          <input type="search" className='form-control' placeholder='Search' value={searchQuery} onChange={handleSearch} style={{ width: '200px' }} />

        </Box>
        <br />
      </Box>

      <FailureDetailForm buttonFormState={buttonFormState} func={pull_data} userId={id} title="Edit STCAS" />

      <Box width="100%">
        <Box width="100%" overflow="auto">
          <StyledTable>
            <TableHead>
              <TableRow>
                <TableCell align="center" width="50">S.No.</TableCell>
                <TableCell align="center" width="120">OEM</TableCell>
                <TableCell align="center" width="120">Equipment</TableCell>
                <TableCell align="center" width="120">Serial No</TableCell>
                <TableCell align="center" width="120">Year</TableCell>
                <TableCell align="center" width="200">Reason of Failure</TableCell>
                <TableCell align="center" width="180">Train No</TableCell>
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
                  <TableCell align="center" colSpan={8}>
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </StyledTable>
        </Box>
        {/* <TablePagination
          sx={{
            px: 2,
            backgroundColor: '#f5f5f5',
            borderTop: '1px solid #e0e0e0',
          }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={filteredData && filteredData.length > 0 ? filteredData.length : 0}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ 'aria-label': 'Next Page' }}
          backIconButtonProps={{ 'aria-label': 'Previous Page' }}
        /> */}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end',marginTop:'10px' }}>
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
    </>
  );
};

export default FailureDetailTable;
