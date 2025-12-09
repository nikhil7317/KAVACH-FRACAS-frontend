import * as React from 'react';
import { Grid, TextField, Autocomplete, FormControl, InputLabel, Select, MenuItem, InputAdornment } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Typography } from '@mui/material';

function IncidentTicketFormHeader() {
    return (
        <div>
            {/* Header Row */}
            {/* Header Row */}
            <Grid
                container
                spacing={0}
                direction="row"
                wrap="nowrap"
            >
                <Grid item>
                    <TextField
                        type="text"
                        value="Actions"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{
                            width: '100px',
                            backgroundColor: '#3f51b5',
                        }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="S No."
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{
                            width: '70px',
                            backgroundColor: '#3f51b5',
                            display: 'none',
                        }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Division"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                            startAdornment: (
                                <InputAdornment position="start">
                                    <span style={{ color: 'red', marginLeft: '0px' }}>*</span>
                                </InputAdornment>
                            ),
                        }}
                        variant="filled"
                        sx={{ width: '150px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Ticket No"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '200px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Ticket Description"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '400px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Assignment"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '200px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Assign To"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '300px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Target Date"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '150px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Status"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '200px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Closure Date"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '150px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
            </Grid>
        </div>
    );
}

export default IncidentTicketFormHeader;
