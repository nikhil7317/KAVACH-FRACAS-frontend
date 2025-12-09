import React, { useEffect, useState,useMemo } from 'react';
import { Breadcrumb, SimpleCard } from 'app/components';
import { Box, Button, FormControl, Grid, IconButton, InputAdornment, InputLabel, MenuItem, Select as MUISelect, Popover, styled, TableCell, TableRow, TableHead, Table, TableBody, TablePagination, Dialog, DialogContent, DialogActions, DialogTitle, Paper, Stack, Tooltip } from '@mui/material';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import {
    MaterialReactTable,
    useMaterialReactTable
  } from 'material-react-table';
import axios from 'axios.js';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Select from 'react-select';
import { TextField } from '@mui/material';
import 'react-date-range/dist/styles.css'; // Import styles
import 'react-date-range/dist/theme/default.css'; // Import default theme
import { addDays } from 'date-fns';
import { DateRangePicker } from 'react-date-range';
import { enUS } from 'date-fns/locale'; // Import the locale you need
import DateRangeIcon from '@mui/icons-material/DateRange';
import { ToastContainer, toast } from 'react-toastify';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for toast notifications
import { DataGrid } from '@mui/x-data-grid';


const Container = styled('div')(({ theme }) => ({
    // margin: '30px',
    marginLeft: '30px',
    marginRight: '30px',
    marginTop: '20px',
    [theme.breakpoints.down('sm')]: { margin: '16px' },
    '& .breadcrumb': {
        marginBottom: '5px',
        [theme.breakpoints.down('sm')]: { marginBottom: '10px' }
    }
}));

const tableData = [
    {
        sno: '1',
        ixl_name1: 'value',
        ixl_name2: 'value',
        ixl_name3: 'value',
        ixl_name4: 'value',
        ixl_name5: 'value',
        ixl_name6: 'value',
        ixl_name7: 'value',
        ixl_name8: 'value',
        ixl_name9: 'value',
        ixl_name10: 'value',
        ixl_name11: 'value',
        ixl_name12: 'value',
        ixl_name13: 'value',
        ixl_name14: 'value',
        ixl_name15: 'value',
        ixl_name16: 'value',
        ixl_name17: 'value',
        ixl_name18: 'value',
        ixl_name19: 'value',
        ixl_name20: 'value',
        ixl_name21: 'value',
        ixl_name22: 'value',
        ixl_name23: 'value',
        ixl_name24: 'value',
        ixl_name25: 'value',
        ixl_name26: 'value',
        ixl_name27: 'value',
        ixl_name28: 'value',
        ixl_name29: 'value',
    }
];


const IncidentClosureReport = () => {
 
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [openForm, setOpenForm] = useState(false); // Manage form visibility
   
    const [data, setData] = useState([]);

    const open = Boolean(anchorEl);
    const [filteredData, setFilteredData] = useState([]);
    const [anchorEl, setAnchorEl] = useState(null);
    const [loading, setLoading] = useState(false);
    const sessionData = localStorage.getItem('token');

    const serviceToken = localStorage.getItem('token');

    useEffect(() => {
        loadDataOnlyOnce();
    }, [loadDataOnlyOnce]);

    const loadDataOnlyOnce = () => {
        
    };

    const formatDateTime = (epochTime) => {
        if (!epochTime || epochTime === '-') return '-'; // Return '-' if the time is not valid

        const date = new Date(epochTime); // Convert seconds to milliseconds
        return date.toLocaleDateString('en-GB', { // 'en-GB' gives DD/MM/YYYY format
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',

        });
    };

    const columns = useMemo(
        () => [
            {
                accessorKey: 'sno',
                header: 'SNo',
                Cell: ({ row }) => page * rowsPerPage + row.index + 1, // Calculate serial number
                size: 100,
            },
            {
                accessorKey: 'ixl_name1',
                header: 'Trip No.',
                size: 100,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name2',
                header: 'Zone',
                size: 100,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name3',
                header: 'Division',
                size: 100,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name4',
                header: 'Trip Date',
                size: 120,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name5',
                header: 'Train No.',
                size: 120, 
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name6',
                header: 'Loco No',
                size: 100,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name7',
                header: 'LTCAS OEM',
                size: 120,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name8',
                header: 'Loco Type',
                size: 120,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name9',
                header: 'Loco Version',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name10',
                header: 'Loco Condemned',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name11',
                header: 'Station',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name12',
                header: 'STCAS OEM',
                size: 120,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name13',
                header: 'Brief Description',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name14',
                header: 'TCAS/Non-TCAS',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name15',
                header: 'Signal Non-Correspondance',
                size: 150,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name16',
                header: 'Issue Category',
                size: 150,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name17',
                header: 'Name of the Issue',
                size: 150,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name18',
                header: 'Root Cause of the Issue',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name19',
                header: 'Root Cause Category',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name20',
                header: 'Root Cause Sub Category',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name21',
                header: 'Criticality Level',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name22',
                header: 'Ticket No',
                size: 120,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name23',
                header: 'Ticket Description',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name24',
                header: 'Division Remarks',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name25',
                header: 'Assignment',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name26',
                header: 'Assigned OEM',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name27',
                header: 'Closure Date',
                size: 140,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name28',
                header: 'Closed by OEM / Division',
                size: 150,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            {
                accessorKey: 'ixl_name29',
                header: 'OEM Remarks',
                size: 200,
                Cell: ({ renderedCellValue }) => (
                    <span>{renderedCellValue || "-"}</span>
                ),
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: 'center', // Center-align header text
                        padding: 0, // Remove padding
                    },
                },
                // muiTableBodyCellProps: {
                //     sx: {
                //         textAlign: 'center', // Center-align text
                //         padding: 0, // Remove padding
                //     },
                // },
            },
            // {
            //     accessorKey: 'actions',
            //     header: 'Action',
            //     muiTableHeadCellProps: {
            //         align: 'center', // Center-align header text
            //     },
            //     enableSorting:false,
            //     Cell: ({ row }) => (
            //         <Box display="flex" justifyContent="center" alignItems="center">
            //             <Tooltip title="View Details">
            //                 <IconButton onClick={(event) => handleDialogClick(event, row.original.id)}>
            //                     <VisibilityIcon />
            //                 </IconButton>
            //             </Tooltip>
            //         </Box>
            //     ),
            //     size: 200,
            // },
        ],
        [page, rowsPerPage, anchorEl, handleDialogClick]
    );

    // Table configuration
    const table = useMaterialReactTable({                           
        columns,
        data: tableData, //data must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
        enablePagination: true,
        initialState: { pagination: { pageSize: 5 }, density: 'compact' }, // Show 5 records per page
    });

    const handleDialogClick = (event, id) => {
        // Open popover (tooltip-like dialog) for admin
        setAnchorEl(event.currentTarget);
    };


    return (
        <Container>
            <SimpleCard>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <h4>Incident Closure Report</h4>
                    <Button
                        variant="contained"
                        onClick={() => setOpenForm(!openForm)} // Toggle form visibility
                    >
                        <FilterListIcon />
                        Filter
                    </Button>
                </Box>

                <Box width="100%">
                    <MaterialReactTable table={table}/>
                </Box>

                <div>
                    {/* Your component content */}
                    <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
                </div>
            </SimpleCard>
        </Container>
    )
}


export default IncidentClosureReport;
