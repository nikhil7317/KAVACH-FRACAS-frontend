import React, { useEffect,useState, useRef, forwardRef, useImperativeHandle } from 'react';

import {
    Grid,
    IconButton,
    Box,
    FormControl,
    TextField,
    Autocomplete,
} from '@mui/material';

import axios from 'axios.js';
import dayjs from 'dayjs';


import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';


import AddIcon from '@mui/icons-material/Add';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import CloseIcon from '@mui/icons-material/Close';

const IncidentTicketFormSingleRow = forwardRef((
    props,
    ref
) => {

    const [incidentTicket, setIncidentTicket] = useState('');

    const handleDivisionChange = async (event, newValue) => {
        const divisionId = newValue.id;
    };

    const handleTicketNoChange = (event, newValue) => {

        var selectedTicketNo = newValue;

    };

    const handleTicketDescriptionChange = (event) => {
        
        const value = event.target.value;  // Get value from the event\

    };

    const handleAssignmentChange = (event, newValue) => {
        
        var value = newValue;

    };

    const handleAssignedFirmsChange = (event, newValue) => {
        
        var value = newValue;

    };

    const handleStatusChange = (event, newValue) => {
        
        var value = newValue;

    };

    const handleTargetDateChange = (newDate) => {
        // Format the date to YYYY-MM-DD for backend submission
        //const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
        const epochTime = dayjs(newDate).valueOf();

    };

    const handleClosureDateTimeChange = (newDate) => {
        // Format the date to YYYY-MM-DD for backend submission
        //const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
        const epochTime = dayjs(newDate).valueOf();

    };

    
    var assignmentOptions = ['OEM', 'DIV'];
    var statusList = ['Open', 'Close'];

    return (

        <div>

            <Grid
                container
                spacing={0}
                direction="row" // Ensures items are arranged horizontally
                wrap="nowrap" // Prevents items from wrapping to the next line
                sx={{ minWidth: '800px' }}
            >

                <Grid item>
                    <Box
                        width="100px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"  // Aligns content horizontally
                        height="50px"             // Set a fixed height to make vertical centering effective
                    >
                        <IconButton
                            onClick={() => props.onAddEmptyRow(props.id)}
                            sx={{ paddingLeft: 0, paddingRight: 1 }}
                        >
                            <AddIcon sx={{ color: 'green' }} />
                        </IconButton>

                        <IconButton
                            onClick={() => props.onCopyRow(props.id)}
                            sx={{ paddingLeft: 0, paddingRight: 1 }}
                        >
                            <FileCopyIcon sx={{ color: 'teal' }} />
                        </IconButton>

                        <IconButton
                            onClick={() => props.onRemoveRow(props.id)}
                            sx={{ paddingLeft: 0, paddingRight: 1 }}
                        >
                            <CloseIcon sx={{ color: 'red' }} />
                        </IconButton>
                    </Box>
                </Grid>
                <Grid item>
                    <Autocomplete
                        options={props.divisions}
                        getOptionLabel={(option) => option.code}
                        name="divisionId"
                        value={incidentTicket?.division || null}
                        isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
                        onChange={handleDivisionChange}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Division"
                                variant="outlined"
                                fullWidth
                            />
                        )}
                        sx={{
                            width: '150px', // Set a fixed width in pixels
                        }}
                    />
                </Grid>
                <Grid item>
                    <Autocomplete
                        options={props.openTickets}
                        getOptionLabel={(option) => option.ticketNo}
                        freeSolo // allows entering values not listed in the options
                        onInputChange={handleTicketNoChange}
                        value={incidentTicket || null}
                        renderInput={(params) => (
                            <TextField {...params}
                                placeholder="Select or Enter ticket no"
                                variant="outlined"
                                fullWidth
                            />
                        )}
                        sx={{
                            width: '200px', // Set a fixed width in pixels
                        }}
                    />
                </Grid>
                <Grid>
                    <TextField
                        type="text"
                        name="ticketDescription"
                        placeholder="Ticket Description"
                        onChange={handleTicketDescriptionChange}
                        value={incidentTicket?.description || ''}
                        multiline
                        minRows={1} // Minimum rows before it starts to expand
                        maxRows={Infinity} // Allows unlimited expansion, or set a specific number if desired
                        sx={{
                            width: '400px', // Set a fixed width in pixels
                        }}
                    />
                </Grid>
                <Grid item>
                    <Autocomplete
                        options={assignmentOptions}
                        freeSolo // allows entering values not listed in the options
                        onInputChange={handleAssignmentChange}
                        value={incidentTicket?.assignTo || ''}
                        renderInput={(params) => (
                            <TextField {...params}
                                placeholder="Select Assignment"
                                variant="outlined"
                                fullWidth
                            />
                        )}
                        sx={{
                            width: '200px', // Set a fixed width in pixels
                        }}
                    />
                </Grid>
                <Grid item>
                    <Autocomplete
                        options={props.firms}
                        getOptionLabel={(option) => option.name}
                        multiple // Enables multiple selection
                        value={incidentTicket?.assignedFirms || []}
                        onChange={handleAssignedFirmsChange}
                        renderInput={(params) => (
                            <TextField {...params}
                                placeholder="Select OEM"
                                variant="outlined"
                                fullWidth
                            />
                        )}
                        sx={{
                            width: '300px', // Set a fixed width in pixels
                        }}
                    />
                </Grid>
                <Grid item>
                    <FormControl>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                placeholder="Target Date"
                                renderInput={(props) => <TextField {...props} required />}
                                value={incidentTicket?.targetDate ? dayjs(incidentTicket?.targetDate) : null}
                                onChange={handleTargetDateChange}
                                name="targetDate"
                                // Format date as DD-MM-YYYY for frontend display
                                format="DD-MM-YYYY"
                                // maxDate={dayjs()}
                                sx={{
                                    width: '150px', // Set a fixed width in pixels
                                }}
                            />
                        </LocalizationProvider>
                    </FormControl>
                </Grid>
                <Grid item>
                    <Autocomplete
                        options={statusList} // ['Open', 'Close']
                        value={incidentTicket?.status !== undefined ? (incidentTicket?.status ? 'Open' : 'Close') : ''} // Map true/false to 'Open'/'Close'
                        freeSolo // allows entering values not listed in the options
                        onChange={handleStatusChange}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Select Status"
                                variant="outlined"
                                fullWidth
                            />
                        )}
                        sx={{
                            width: '200px',
                        }}
                    />

                </Grid>
                <Grid item>
                    <FormControl>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                placeholder="Closure Date"
                                renderInput={(props) => <TextField {...props} required />}
                                value={incidentTicket?.closureDateTime ? dayjs(incidentTicket?.closureDateTime) : null}
                                onChange={handleClosureDateTimeChange}
                                name="closureDateTime"
                                // Format date as DD-MM-YYYY for frontend display
                                format="DD-MM-YYYY"
                                maxDate={dayjs()}
                                sx={{
                                    width: '150px', // Set a fixed width in pixels
                                    marginRight: '10px',
                                }}
                            />
                        </LocalizationProvider>
                    </FormControl>
                </Grid>

            </Grid>

        </div>

    );

});



export default IncidentTicketFormSingleRow;