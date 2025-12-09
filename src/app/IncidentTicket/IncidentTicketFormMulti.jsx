import React, { useEffect, useState, memo, useRef } from 'react';
import {
    Dialog,
    Button,
    DialogTitle
} from '@mui/material';
import { forEach, min } from 'lodash';
import axios from 'axios.js';
import Swal from 'sweetalert2';
import { LoadingButton } from '@mui/lab';
import { Span } from 'app/components/Typography';
import { tr } from 'date-fns/locale';
import IncidentTicketFormHeader from './IncidentTicketFormHeader';
import IncidentTicketFormSingleRow from './IncidentTicketFormSingleRow';

const IncidentTicketFormMulti = (props) => {

    const serviceToken = JSON.parse(localStorage.getItem('token'));
    const sessionData = JSON.parse(localStorage.getItem('sessionData'));
    var user_id = sessionData.id;
    var user_role = sessionData.role;
    var division = sessionData.division;
    if (user_role.name === 'ROLE_SUPER_ADMIN') {
        division = null;
    }

    const rowRefs = useRef([]);

    const [locos, setlocos] = useState([]);
    const [tcasNTcas, setTcasNTcas] = useState([]);
    const [divisions, setDivisions] = useState([]);
    const [firms, setFirms] = useState([]);
    const [possibleIssues, setpossibleIssues] = useState([]);
    const [issueCategories, setIssueCategories] = useState([]);
    const [openTickets, setOpenTickets] = useState([]);
    const [possibleRootCauses, setPossibleRootCauses] = useState([]);
    const [rootCauseSubCategories, setRootCauseSubCategories] = useState([]);
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        const fetchData = async () => {

            await fetchDivision();
            await fetchFirm();
            await fetchOpenTickets();

            // Set data loaded flag to true after all data is fetched
            setIsDataLoaded(true);
            setOpen(props.buttonFormState);
        };

        fetchData();

    }, [props]);

    useEffect(() => {

        // Initialize rows only when data is loaded
        if (isDataLoaded) {
            setRows(
                Array.from({ length: minRows }, (_, index) => ({
                    id: index,
                    data: {
                        user: { id: user_id },
                        incidentTicket: props.ticket,
                    },
                }))
            );
            setIncidentDataList(Array(minRows).fill({}));
            for (let index = 0; index < minRows; index++) {

                rowRefs.current.push(React.createRef());

            }
        }
    }, [isDataLoaded]);

    const [open, setOpen] = useState(false);

    const [minRows, setMinRows] = useState(1);
    const [maxRows, setMaxRows] = useState(18);

    const handleDialogClose = (event, reason) => {

        // if (reason && reason == 'backdropClick') return;
        setOpen(false);
        setIncidentDataList([]);

        props.func({ form: false, table: false });
    };

    const [incidentDataList, setIncidentDataList] = useState(Array(minRows).fill({}));

 

    // Initialize rows with 0 rows by default
    const [rows, setRows] = useState([]);


    //Add an empty row
    const handleAddEmptyRow = (currentRowId) => {
        // Find the index of the current row by its id
        const currentIndex = rows.findIndex((row) => row.id === currentRowId);

        if (currentIndex === -1) return;  // If the row is not found, do nothing

        // Create a new empty row
        const newEmptyRow = {
            user: { id: user_id },
            incidentTicket: null,
        };

        // Check if `rowRefs.current` is defined and is an array
        var allRowData = rowRefs.current.map((ref, refIndex) => {
            if (ref.current) {
                return ref.current.getFormData(); // Call getData on each row
            }
            return null;
        });

        const newArray = allRowData.flatMap((item, index) =>
            index === currentIndex
                ? [
                    { id: index, data: item }, // Original item
                    { id: index + 1, data: newEmptyRow } // New empty row
                ]
                : [{ id: index + (index > currentIndex ? 1 : 0), data: item }]
        );

        setRows(newArray);


        rowRefs.current.push(React.createRef());
    };

    // Add a copy of the row at a specific index
    const handleCopyRow = (index) => {


        // Check if `rowRefs.current` is defined and is an array
        const allRowData = rowRefs.current.map((ref, refIndex) => {
            if (ref.current) {
                return ref.current.getFormData(); // Call getData on each row
            }
            return null;
        });

        // Create a new array with duplication
        const newArray = allRowData.flatMap((item, itemIndex) =>
            itemIndex === index
                ? [
                    { id: itemIndex, data: item }, // Original item
                    { id: itemIndex + 1, data: item } // Duplicate item
                ]
                : [{ id: itemIndex + (itemIndex > index ? 1 : 0), data: item }]
        );

        setRows(newArray);


        rowRefs.current.push(React.createRef());
    };

    // Remove a row at a specific index
    const handleRemoveRow = (index) => {
        setRows((prevRows) => {
            const updatedRows = prevRows.filter((_, i) => i !== index);
            return updatedRows.map((row, i) => ({ ...row, id: i })); // Re-assign IDs
        });

        // rowRefs.current.push(React.createRef());
        rowRefs.current.splice(index, 1);
    };

    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const handleSubmit = async () => {
        let successCount = 0;
        let failedCount = 0;
        setLoading(true);

        var incidents = [];
        // get ref data from child components
        if (rowRefs.current) {
            const allRowData = rowRefs.current.map((ref, index) => {
                if (ref.current) {
                    return ref.current.getFormData(); // Call getData on each row
                }
                return null;
            });

            incidents = allRowData;
            // setIncidentDataList(allRowData);
            console.log(allRowData);
        }

        for (let i = 0; i < incidents.length; i++) {

            var incident = incidents[i];
            // Check if tripNo and other required fields exist in the incident object
            if (!incident.tripNo || !incident.tripDate || !incident.trainNo || !incident.loco || !incident.division || !incident.issueCategory) {
                console.log(`Skipping Incident ${i + 1}: Incorrect Data`);
                continue; // Skip and move to the next iteration
            }

            try {
                const response = await axios.post('/tcasBreakingInspection/addIncident/', incident, {
                    headers: {
                        'Authorization': `Bearer ${serviceToken}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (response.data.status === 200) {
                    successCount++;
                } else {
                    failedCount++;
                }
            } catch (error) {
                console.error('Error:', error.message);
                failedCount++;
            }

            await delay(1);
        }

        // Display the results to the user
        console.log(`Success Count: ${successCount}`);
        console.log(`Failed Count: ${failedCount}`);
        // alert(`Submission completed!\nSuccess Count: ${successCount}\nFailed Count: ${failedCount}`);

        setLoading(false);
        setOpen(false);

        // Show the result using SweetAlert
        Swal.fire({
            title: 'Submission Completed!',
            html: `<p><strong>Success Count:</strong> ${successCount}</p><p><strong>Failed Count:</strong> ${failedCount}</p>`,
            icon: 'info',
            confirmButtonText: 'OK',
        }).then((result) => {
            if (result.isConfirmed || result.dismiss) {
                // Run the code after the alert is dismissed
                console.log('SweetAlert was closed. Running the next function...');

                if (successCount > 0) {
                    props.func({ form: false, table: true });
                } else {
                    props.func({ form: false, table: false });
                }

            }
        });

    };


    //For fetching divisions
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

    //For fetching firms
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
            setFirms(response.data.data);
        } catch (error) {
            console.error('Error:', error.message);
        }
    };

  

    const fetchOpenTickets = async () => {
        try {
            const token = serviceToken; // Replace with your actual token variable
            const response = await axios.get('/incidentTicket/', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                params: {
                    status: true
                }
            });

            // Handle the response, e.g., set state or process data
            setOpenTickets(response.data.data);

        } catch (error) {
            console.error('Error fetching open tickets:', error.message);
        }
    };


    return (

        <div>

            <Dialog
                open={open}
                onClose={handleDialogClose}
                aria-labelledby="form-dialog-title"
                maxWidth="md"
                fullWidth
                sx={{
                    '& .MuiDialog-paper': {
                        minWidth: '50%',             // Set minimum width to 50% of the viewport width
                        maxWidth: '90%',             // Set maximum width to 90% of the viewport width
                        minHeight: '80vh',           // Set minimum height to 50% of the viewport height
                        maxHeight: '90vh',           // Set maximum height to 80% of the viewport height
                        display: 'flex',
                        flexDirection: 'column',     // Make dialog content flexible
                    },
                }}
                BackdropProps={{
                    style: {
                        backgroundColor: 'rgba(0, 0, 0, 0.3)', // Dark semi-transparent background
                        backdropFilter: 'blur(5px)',           // Apply the blur effect
                    },
                }}
            >
                <DialogTitle
                    id="form-dialog-title"
                    sx={{
                        color: 'black',
                        textAlign: 'center', // Center-aligns the title text
                    }}
                >
                    {props.title}
                </DialogTitle>

                {/* Scrollable Content */}
                <div style={{ overflowY: 'auto', flex: 1, padding: '32px' }}>
                    <IncidentTicketFormHeader />
                    {rows.map((row, index) => (
                        <IncidentTicketFormSingleRow
                            key={row.id}
                            id={index}
                            firms={firms}
                            tcasNTcas={tcasNTcas}
                            divisions={divisions}
                            openTickets={openTickets}
                            rowData={row.data}
                            // onRowChange={(updatedRow) => handleRowChange(index, updatedRow)}
                            ref={rowRefs.current[index]} // Attach the ref
                            onCopyRow={() => handleCopyRow(index)}
                            onRemoveRow={() => handleRemoveRow(index)}
                            onAddEmptyRow={() => handleAddEmptyRow(index)}
                        />
                    ))}

                </div>

                <div>
                    {/* Static Buttons */}
                    <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between' }}>
                        {/* Left Section - Buttons aligned to the left */}
                        <div>
                            {/* <Button
                                variant="contained"
                                color="success"
                                onClick={handleAddRow}
                                disabled={rows.length === maxRows}
                                sx={{ mx: 0.5 }}
                            >
                                Add Row
                            </Button>

                            <Button
                                onClick={handleRemoveLastRow}
                                disabled={rows.length === minRows}
                                variant="contained"
                                color="error"
                                sx={{ mx: 0.5 }}
                            >
                                Remove Last Row
                            </Button> */}
                        </div>

                        {/* Right Section - Buttons aligned to the right */}
                        <div>
                            <Button
                                variant="outlined"
                                color="secondary"
                                onClick={handleDialogClose}
                                sx={{ mx: 0.5 }}
                            >
                                Cancel
                            </Button>

                            <LoadingButton color="primary" variant="contained" onClick={handleSubmit} loading={loading}>
                                <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                            </LoadingButton>
                        </div>
                    </div>
                </div>


            </Dialog>



        </div>

    );

};

export default memo(IncidentTicketFormMulti);