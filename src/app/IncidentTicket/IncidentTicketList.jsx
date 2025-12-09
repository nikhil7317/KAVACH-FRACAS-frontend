import React, { useEffect, useState } from 'react';

import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TextField,
    Button,
    Box,
    Container,
    styled,
    Tooltip,
    Icon,
    Dialog,
    DialogContent,
    Card,
    CardContent,
    Select,
    InputLabel,
    FormControl,
    Grid,
    MenuItem,
    IconButton,
    List,
    ListItem,
    ListItemText,
    DialogActions,
    DialogTitle,
    useTheme,
    Fab,
    Badge,
} from '@mui/material';
import {
    TablePagination,
    tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import FilterListIcon from '@mui/icons-material/FilterList';
import axios from 'axios.js';
import { SimpleCard } from 'app/components';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { ValidatorForm } from 'react-material-ui-form-validator';
import { LoadingButton } from '@mui/lab';
import { Small, Span } from 'app/components/Typography';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import ListAltIcon from '@mui/icons-material/ListAlt';
import IncidentTicketFormMulti from './IncidentTicketFormMulti';

const IncidentTicketList = () => {

    const { palette } = useTheme();
    const bgError = palette.error.main;
    const bgPrimary = palette.primary.main;
    const bgSecondary = palette.secondary.main;
    const bgSecondaryDark = palette.secondary.dark;
    const bgSuccess = palette.success.main;

    const [tickets, setTickets] = useState([]);
    const [filteredTickets, setFilteredTickets] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(7);
    const [searchTerm, setSearchTerm] = useState('');
    const [incidentTicketFilter, setIncidentTicketFilter] = useState(false);
    const [filterStatus, setFilterStatus] = useState(-1);
    const [loading, setLoading] = useState(false);

    const [openOemListDialog, setOpenOemListDialog] = useState(false); // State for dialog visibility
    const [selectedTicketNo, setSelectedTicketNo] = useState(null); // State for selected ticket ID
    const [firmList, setFirmList] = useState([]); // State for list of firms

    const [openIncidentListDialog, setOpenIncidentListDialog] = useState(false); // State for dialog visibility
    const [incidentList, setIncidentList] = useState([]); // State for list of incidents

    // Function to open the dialog and set the selected ticket ID
    const handleOpenOemListDialog = (ticketId, ticketNo) => {

        setSelectedTicketNo(ticketNo);
        fetchAssignedFirmsByTicketId(ticketId);

    };

    // Function to close the dialog
    const handleCloseOemListDialog = () => {
        setOpenOemListDialog(false);
    };

    // Function to open the dialog and set the selected ticket ID
    const handleOpenIncidentListDialog = (ticketId, ticketNo) => {
        setSelectedTicketNo(ticketNo);
        fetchIncidentsByTicketId(ticketId);
    };

    // Function to close the dialog
    const handleCloseIncidentListDialog = () => {
        setOpenIncidentListDialog(false);
    };

    const handleFilterClick = () => {

        setIncidentTicketFilter(true);

    };

    const handleFilterClose = () => {

        setIncidentTicketFilter(false);

    };

    const handleFilterStatusChange = (e) => {
        setFilterStatus(e.target.value);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();

        // Assuming filteredTickets is an array of ticket objects with a boolean `status`
        const filteredResults = tickets.filter(ticket => {
            if (filterStatus === -1) {
                return true; // Show all tickets
            }
            return ticket.status === (filterStatus === 1);
        });

        // Set the state to display the filtered results
        setFilteredTickets(filteredResults);
        handleFilterClose();
    };


    const serviceToken = JSON.parse(localStorage.getItem('token'));

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('/incidentTicket/', {
                    headers: {
                        'Authorization': `Bearer ${serviceToken}`,
                        'Content-Type': 'application/json'
                    }
                });
                setTickets(response.data.data);
                setFilteredTickets(response.data.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    const fetchAssignedFirmsByTicketId = async (ticketId) => {
        try {
            const response = await axios.get(`/incidentTicket/getAssignedFirmsByTicketId/${ticketId}`, {
                headers: {
                    'Authorization': `Bearer ${serviceToken}`,
                    'Content-Type': 'application/json'
                }
            });
            setFirmList(response.data.data);
            setOpenOemListDialog(true);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const fetchIncidentsByTicketId = async (ticketId) => {
        try {
            const response = await axios.get(`/incidentTicket/getIncidentsByTicketId/${ticketId}`, {
                headers: {
                    'Authorization': `Bearer ${serviceToken}`,
                    'Content-Type': 'application/json'
                }
            });
            setIncidentList(response.data.data);
            setOpenIncidentListDialog(true);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        const filtered = tickets.filter((ticket) =>
            ticket.ticketNo.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setFilteredTickets(filtered);
        setPage(0); // Reset to first page
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const formatDate = (epoch) => {
        if (!epoch) {
            return '';
        }
        const date = new Date(epoch);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };


    const Container = styled('div')(({ theme }) => ({
        margin: '10px',
        [theme.breakpoints.down('sm')]: { margin: '16px' },
        '& .breadcrumb': {
            marginBottom: '30px',
            [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
        }
    }));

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
            // textAlign: 'center',
        },
        '& tbody tr:nth-of-type(odd)': {
            backgroundColor: theme.palette.action.hover,
        },
        '& tbody tr:hover': {
            backgroundColor: theme.palette.action.focus,
        }
    }));

    const Small = styled('small')(({ bgcolor }) => ({
        width: 50,
        height: 15,
        fontSize: 14,
        color: '#fff',
        padding: '2px 8px',
        borderRadius: '4px',
        overflow: 'hidden',
        background: bgcolor,
        boxShadow: '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)',
    }));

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

    const [buttonFormState, setButtonState] = useState(false);
    const [ticketEdit, setTicketEdit] = useState(null);

    const pull_data = (data) => {
        setButtonState(data.form);
        // setButtonImportState(data.form);
        // setReloadChild(data.table);
    };

    const handleAddTicketButtonClick = () => {
        setButtonState(true);
        // setReloadChild(false);
        setTicketEdit(null);
    };

    const handleEditTicketButtonClick = (ticket) => {
        setButtonState(true);
        // setReloadChild(false);
        setTicketEdit(ticket);
    };

    // Styled Small Component
    const StyledSmall = styled('small')(({ theme, bgcolor }) => ({
        display: 'inline-block',
        padding: '4px 8px', // Add padding for better appearance
        borderRadius: '12px', // Rounded corners
        backgroundColor: bgcolor || theme.palette.primary.main, // Background color
        color: theme.palette.common.white, // Text color
        fontSize: '0.8rem', // Font size for readability
        textAlign: 'center', // Center align text
        cursor: 'pointer', // Pointer cursor for clickability
        boxShadow: `0px 2px 5px ${theme.palette.grey[400]}`, // Optional shadow for depth
        '&:hover': {
            backgroundColor: theme.palette.primary.dark, // Change on hover
        },
    }));

    return (

        <Container>

            <Box>

                <IncidentTicketFormMulti
                    buttonFormState={buttonFormState}
                    ticket={ticketEdit}
                    func={pull_data}
                    title="Add/Modify Incident Tickets"
                />

                <SimpleCard title={"Incident Tickets Report"}>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', mb: 2  }}>
                        {/* Left-aligned Box */}
                        <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                            <Tooltip title="Add Tickets" arrow>
                                <Fab
                                    size="small"
                                    color="secondary"
                                    aria-label="Add"
                                    className="button"
                                    onClick={handleAddTicketButtonClick}
                                    sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
                                >
                                    <Icon>add</Icon>
                                </Fab>
                            </Tooltip>
                        </Box>

                        {/* Right-aligned Box */}
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1 }}>
                            <Tooltip title="Export to Excel">
                                <Button
                                    color="primary"
                                    type="submit"
                                    // onClick={exportToExcel}
                                    sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
                                >
                                    <Icon>text_snippet</Icon>
                                </Button>
                            </Tooltip>

                            <Tooltip title="Filter">
                                <Button
                                    color="warning"
                                    // variant="contained" 
                                    type="submit"
                                    sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
                                    onClick={handleFilterClick}
                                >
                                    <FilterListIcon />
                                </Button>
                            </Tooltip>

                            <input
                                type="search"
                                className="form-control"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={handleSearch}
                                style={{ width: '200px' }}
                            />
                        </Box>
                    </Box>


                    <Box width="100%">
                        <Box width="100%" minHeight="50vh">
                            <TableContainer component={Paper}
                                              sx={{
                                                borderTop:'2px solid wheat',
                                                minHeight:'50vh',
                                                maxHeight: 600, // Set fixed height for the table
                                                overflow: "auto", // Enable scrollbars
                                              }}>
                            <StyledTable>
                                <TableHead>
                                    <TableRow>
                                        <TableCell align="center" width="50" sx={{ border: '1px solid black' }} >S No.</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Division</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Ticket No</TableCell>
                                        <TableCell align="center" width="500" sx={{ border: '1px solid black' }} >Description</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Assigned To</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Assigned OEMs</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Status</TableCell>
                                        {/* <TableCell align="center" width="150">Target Date</TableCell> */}
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Created Date</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Closure Date</TableCell>
                                        <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >Repeated Incidents</TableCell>
                                        <TableCell
                                            align="center"
                                            width="200"
                                            sx={{ border: '1px solid black' }}
                                        // style={{ position: 'sticky', right: 0 }}
                                        >
                                            Action
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredTickets
                                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                        .map((ticket, index) => (
                                            <TableRow key={ticket.id}>
                                                <TableCell align="center" width="50" sx={{ border: '1px solid black' }} >
                                                    {(page * rowsPerPage) + index + 1} {/* Auto-incremented serial number */}
                                                </TableCell>
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >{ticket.division?.code}</TableCell>
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >{ticket.ticketNo}</TableCell>
                                                <TableCell align="center" width="500" sx={{ border: '1px solid black' }} >{ticket.description}</TableCell>
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >
                                                    <Button
                                                        onClick={() => handleOpenOemListDialog(ticket.id, ticket.ticketNo)}
                                                        style={{ textTransform: 'none' }}>
                                                        {ticket.assignTo}
                                                    </Button>
                                                </TableCell>
                                                <TableCell align="center" width="500" sx={{ border: '1px solid black' }} >
                                                    {ticket?.assignedFirms
                                                        ? ticket.assignedFirms.map(firm => firm.name).join(', ')
                                                        : ''}</TableCell>
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >{ticket.status ? 'Open' : 'Closed'}</TableCell>
                                                {/* <TableCell align="center" width="150">{formatDate(ticket.targetDate)}</TableCell> */}
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >{formatDate(ticket.createdDateTime)}</TableCell>
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }} >{formatDate(ticket.closureDateTime)}</TableCell>
                                                <TableCell align="center" width="150" sx={{ border: '1px solid black' }}>
                                                    {/* <IconButton
                                                        onClick={() => handleOpenIncidentListDialog(ticket.id, ticket.ticketNo)}
                                                        aria-label="view document"
                                                    >
                                                        <Small bgcolor={bgPrimary} >{ticket.incidentCount}</Small>

                                                    </IconButton> */}
                                                    <StyledSmall
                                                        bgcolor={bgPrimary} // Pass background color dynamically
                                                        onClick={() => handleOpenIncidentListDialog(ticket.id, ticket.ticketNo)} // Add click handler
                                                    >
                                                        {ticket.incidentCount}
                                                    </StyledSmall>
                                                </TableCell>
                                                <TableCell
                                                    align="center"
                                                    sx={{ border: '1px solid black' }}
                                                // style={{ position: 'sticky', right: 0, background: 'white', zIndex: 1 }}
                                                >

                                                  

                                                    <IconButton
                                                        onClick={() => handleEditTicketButtonClick(ticket)}
                                                        sx={{ paddingLeft: '0', paddingRight: '3' }}
                                                    >
                                                        <Tooltip title="Edit">
                                                            <Icon color="success">edit</Icon>
                                                        </Tooltip>
                                                    </IconButton>

                                                   
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                </TableBody>

                            </StyledTable>
                            </TableContainer>
                        </Box>
                    </Box>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'flex-end', // Aligns pagination to the right
                            width: '100%',
                            padding: '10px', // Adds 5px margin at the top
                        }}
                    >
                        <CustomTablePagination
                            rowsPerPageOptions={[8, 25, 50, 100]}
                            colSpan={3}
                            count={filteredTickets && filteredTickets.length > 0 ? filteredTickets.length : 0}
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

                </SimpleCard>

            </Box>

            <Dialog open={incidentTicketFilter} aria-labelledby="form-dialog-title" maxWidth="md">

                <DialogContent>
                    <ValidatorForm
                        onSubmit={handleFilterSubmit}
                        onClose={handleFilterClose} onError={() => null}>
                        <Card sx={{ mt: 2 }}>
                            <CardContent>
                                <Grid container spacing={2}>
                                    <Grid item lg={12}>
                                        <FormControl sx={{ minWidth: 170 }} fullWidth>
                                            <InputLabel id="filter_status_label">Select Status</InputLabel>
                                            <Select
                                                labelId="filter_status_label"
                                                id="filterStatusId"
                                                value={filterStatus}
                                                onChange={handleFilterStatusChange}
                                                label="Select Status"
                                                fullWidth
                                            >
                                                <MenuItem value={-1}>All</MenuItem>
                                                <MenuItem key={1} value={1}>
                                                    Open
                                                </MenuItem>
                                                <MenuItem key={0} value={0}>
                                                    Close
                                                </MenuItem>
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

            {/* Dialog for OEM List */}
            <Dialog open={openOemListDialog} onClose={handleCloseOemListDialog} maxWidth="sm" fullWidth>
                <DialogTitle>Assigned OEMs for Ticket #{selectedTicketNo}</DialogTitle>
                <DialogContent>
                    {firmList.length > 0 ? (
                        <List>
                            {firmList.map((firm, index) => (
                                <ListItem key={index}>
                                    <ListItemText primary={firm.name} /> {/* Customize as needed */}
                                </ListItem>
                            ))}
                        </List>
                    ) : (
                        <p>No OEMs found.</p>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseOemListDialog} color="primary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialog for Incident List */}
            <Dialog
                open={openIncidentListDialog}
                onClose={handleCloseIncidentListDialog}
                maxWidth="lg"
                sx={{
                    height: '90vh', // Set height to 90% of the viewport height
                    width: '90vw',  // Set width to 90% of the viewport width
                }}
                fullWidth>
                <DialogTitle>Incidents for Ticket #{selectedTicketNo}</DialogTitle>
                <DialogContent>
                    <StyledTable >
                        <TableHead>
                            <TableRow>
                                <TableCell align="center" width="50">S.No.</TableCell>
                                <TableCell align="center" width="100">Division</TableCell>
                                <TableCell align="center" width="100">Trip No.</TableCell>
                                <TableCell align="center" width="100">Trip Date</TableCell>
                                <TableCell align="center" width="100">Train No.</TableCell>
                                <TableCell align="center" width="100">Loco No</TableCell>
                                <TableCell align="center" width="100">LTCAS OEM</TableCell>
                                <TableCell align="center" width="100">Loco Type</TableCell>
                                <TableCell align="center" width="100">Station</TableCell>
                                <TableCell align="center" width="100">STCAS OEM</TableCell>
                                <TableCell align="center" width="800">Brief Description</TableCell>
                            </TableRow>
                        </TableHead>

                        {incidentList.length > 0 ? (
                            <TableBody>
                                {incidentList.map((incident, index) => (

                                    <TableRow
                                        key={index}
                                    >

                                        <TableCell align="center">
                                            {index + 1}
                                        </TableCell>
                                        <TableCell align="center">{incident.faultyStation?.division?.code}</TableCell>
                                        <TableCell align="center">{incident.tripNo}</TableCell>
                                        <TableCell align="center">{formatDate(incident.tripDate)}</TableCell>
                                        <TableCell align="center">{incident.trainNo}</TableCell>
                                        <TableCell align="center">{incident.loco?.locoNo}</TableCell>
                                        <TableCell align="center">
                                            {incident.loco?.firm?.name ? (
                                                <Small bgcolor={bgError}>{incident.loco?.firm?.name}</Small>
                                            ) : (
                                                '' // Return nothing or a blank space when firm.name is empty
                                            )}
                                        </TableCell>
                                        <TableCell align="center">{incident.loco?.locoType?.name}</TableCell>
                                        <TableCell align="center">{incident.faultyStation?.code}</TableCell>
                                        <TableCell align="center"><Small bgcolor={bgSecondaryDark}>{incident.faultyStation?.firm?.name}</Small></TableCell>
                                        <TableCell align="left">{incident.briefDescription}</TableCell>

                                    </TableRow>

                                ))}

                            </TableBody>



                        ) : (
                            <p>No Incidents found.</p>
                        )}

                    </StyledTable>
                    
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseIncidentListDialog} color="primary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>

        </Container >



    );


};

export default IncidentTicketList;
