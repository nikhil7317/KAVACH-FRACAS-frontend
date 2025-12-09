import * as React from 'react';
import { Grid, TextField, Autocomplete, FormControl, InputLabel, Select, MenuItem, InputAdornment } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { Typography } from '@mui/material';

function IncidentFormHeader() {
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
                        value="Trip No."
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
                        sx={{ width: '100px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Trip Date"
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
                        value="Incident Time"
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
                        value="Train No."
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
                        sx={{ width: '100px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Loco No."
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
                        value="Loco Kavach OEM"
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
                        value="Loco Type"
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
                        value="Station"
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
                        value="Station Kavach OEM"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '170px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Brief Description"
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
                        value="KAVACH/Non-KAVACH"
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
                        value="Sig Non-Correspondance"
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
                        value="Category"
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
                        sx={{ width: '200px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Sub Category"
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
                        value="Root Cause of the Issue (To be filled by OEM)"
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
                        value="Failure Category"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '250px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Failure Sub Category"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '250px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                <Grid item>
                    <TextField
                        type="text"
                        value="Criticality Level"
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
                        value="Division Remarks"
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
                        value="Assign Ticket"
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
                        value="Ticket No"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '200px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
                {/* <Grid item>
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
                </Grid> */}
                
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
                        value="Closure Date & Time"
                        InputProps={{
                            readOnly: true,
                            sx: { color: '#fff', textAlign: 'center' },
                        }}
                        variant="filled"
                        sx={{ width: '200px', backgroundColor: '#3f51b5' }}
                    />
                </Grid>
            </Grid>
        </div>
    );
}

export default IncidentFormHeader;
