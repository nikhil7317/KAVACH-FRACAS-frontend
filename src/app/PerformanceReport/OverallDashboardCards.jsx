import {
  Button, Card, Fab, Grid, Icon, lighten, styled, useTheme, Dialog, Box, DialogContent,
  Table, TableCell, TableBody, TableRow, TableHead, TablePagination,
  Tooltip,
  CircularProgress,
  Typography,
  TextField
} from '@mui/material';
import axios from 'axios.js';
import { useEffect, useState } from 'react';
import XLSX from 'xlsx';
import dayjs from 'dayjs'
import * as React from 'react';
import { useNavigate } from 'react-router-dom';



const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center'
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

const FabIcon = styled(Fab)(() => ({
  width: '44px !important',
  height: '44px !important',
  boxShadow: 'none !important'
}));

const H3 = styled('h9')(({ textcolor }) => ({
  margin: 0,
  fontSize: '15px',
  color: textcolor,
  fontWeight: '500',
  marginLeft: '12px'
}));

const H1 = styled('h3')(({ theme }) => ({
  margin: 0,
  fontSize: '20px',
  flexGrow: 1,
  color: theme.palette.text.secondary
}));

const Span = styled('span')(({ textcolor }) => ({
  fontSize: '13px',
  color: textcolor,
  marginLeft: '4px'
}));

const IconBox = styled('div')(() => ({
  width: 16,
  height: 16,
  color: '#fff',
  display: 'flex',
  overflow: 'hidden',
  borderRadius: '300px ',
  justifyContent: 'center',
  '& .icon': { fontSize: '14px' }
}));

const CardWrapper = styled(Card)(({ color }) => ({
  background: color,
  position: 'relative',
  color: '#fff',
  paddingTop: '7px',
  paddingBottom: '7px',
  paddingLeft: '10px',
  '&:hover img': {
    opacity: 1,
    transform: 'scale(1.4)',
  },
}));

const OverallDashboardCards = ({ dashBoardCountData, fromDate, toDate }) => {

  const navigate = useNavigate();

  const { palette } = useTheme();
  const textError = palette.error.main;
  const bgError = lighten(palette.error.main, 0.85);
  const [alldata, setAllData] = useState([]);
  const [data, setData] = useState([]);
  const [testData, setTestData] = useState('')
  const [selectedDataType, setSelectedDataType] = useState('');
  const [loading, setLoading] = useState(false);
  // const [dashboardincidentData, setDashboardIncidentData] = useState([]);
  const [incidentData, setIncidentData] = useState([]);
  const [openIncidentData, setOpenIncidentData] = useState([]);
  const [closedIncidentData, setClosedIncidentData] = useState([]);
  const [userData, setUserData] = useState([]);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [availableBalance, setAvailableBalance] = useState('');
  const [totalCustomers, setTotalCustomers] = useState('');
  const [totalCustomersText, setTotalCustomersText] = useState('');
  const [monthlyConsumption, setMonthlyConsumption] = useState('');
  const [dailyConsumption, setDailyConsumption] = useState('');

  const [tabledata, setTabledata] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handlebuttonClick = () => {

    // setShowFilterCard(!showFilterCard);
    setTabledata(true);
  };

  const handleFilterClose = () => {
    setTabledata(false);


  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/analysis/getDashboardCounts', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("dashboard chart Data", response.data.data);
        setAllData(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  const getCustomerList = async (url, type) => {
    const token = serviceToken;

    try {

      const response = await axios.get(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.data[0].status === '400' || response.data.data[0].status === undefined) {
        setData([]);
      } else {

        switch (type) {
          case 'Total Incident':

            setIncidentData(response.data.data);
            break;
          case 'Open Incidents':

            setOpenIncidentData(response.data.data);
            break;
          case 'Closed Incidents':

            setClosedIncidentData(response.data.data);
            break;
          case 'Total Users':

            setUserData(response.data.data);
            break;
          default:
            setIncidentData(response.data.data);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewButtonClick = (type) => {
    setLoading(true);
    setSelectedDataType(type);
    setTabledata(true);
    setTestData(type);

    let url;
    let setData;
    switch (type) {
      case 'Total Incident':
        url = '/tcasBreakingInspection/';
        break;
      case 'Open Incidents':
        url = '/tcasBreakingInspection/getAllOpenIncidents';
        break;
      case 'Closed Incidents':
        url = '/tcasBreakingInspection/getAllCloseIncidents';
        break;
      case 'Total Users':
        url = '/user/';
        break;
      default:
        url = '/tcasBreakingInspection/';
    }
    getCustomerList(url, type);
  };

  // useEffect(() => {
  //   getCustomerList();
  // }, []);

  const formatDate = (dateString) => {
    if (!dateString) return ''; // Handle case where dateString is null or undefined

    const parts = dateString.split('-'); // Split the date string by hyphen
    if (parts.length !== 3) return dateString; // Return original string if it's not in expected format

    // Rearrange parts to DD-MM-YYYY format
    const formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
    return formattedDate;
  };

  const formatDateTime = (dateTime) => {
    return dayjs(dateTime).format('DD/MM/YYYY hh:mm A');
  };

  const formatEpochDate = (epoch) => {
    const date = new Date(epoch);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const getIconByName = (name) => {
    const iconMap = {
      'Total Incidents': "/assets/images/incident_dashboard/total_incident.png",
      'Incidents Without Attached Ticket': "/assets/images/incident_dashboard/incident_wo_attached_ticket.png",
      'Incidents With Attached Ticket': "/assets/images/incident_dashboard/incident_w_attached_ticket.png",
      'Total Unique Tickets Generated': "/assets/images/incident_dashboard/unique_ticket.png",
      'Open Unique Tickets': "/assets/images/incident_dashboard/open_ticket.png",
      'Closed Unique Tickets': "/assets/images/incident_dashboard/closed_ticket.png",
      'Total Trips': "/assets/images/incident_dashboard/total_trips.png",
      'Trip With Issues': "/assets/images/incident_dashboard/trips_w_issue.png",
      'Trip Without Issues': "/assets/images/incident_dashboard/trips_wo_issue.png",
    };

    // Return the corresponding icon or fallback to default
    return iconMap[name] || "/assets/images/incident_dashboard/loco.png";
  };

  useEffect(() => {
    setPage(0);
  }, [selectedDataType]);

  const getColorByName = (name) => {
    const colorMap = {
      'Total Incidents': "cornflowerblue",
      'Incidents Without Attached Ticket': "darkorchid",
      'Incidents With Attached Ticket': "darkslateblue",
      'Total Unique Tickets Generated': "darkturquoise",
      'Open Unique Tickets': "dodgerblue",
      'Closed Unique Tickets': "deepskyblue",
      'Total Trips': "plum",
      'Trip With Issues': "lightskyblue",
      'Trip Without Issues': "goldenrod",

      // 'Total Incidents': "lightsteelblue",
      // 'Incidents Without Attached Ticket': "wheat",
      // 'Incidents With Attached Ticket': "powderblue",
      // 'Total Unique Tickets Generated': "moccasin",
      // 'Open Unique Tickets': "mistyrose",
      // 'Closed Unique Tickets': "lightgray",
      // 'Total Trips': "plum",
      // 'Trip Without Issues': "lavender",
    };

    // Return the corresponding icon or fallback to default
    return colorMap[name] || "lightskyblue";
  };

  const renderTable = () => {
    let data = filteredData.length > 0 ? filteredData : [];

    if (loading) {
      return (
        <TableRow>
          <TableCell colSpan={10} align="center">
            <CircularProgress />
          </TableCell>
        </TableRow>
      );
    }

    if (selectedDataType === 'Total Users') {
      // Render different table for users
      return (

        <TableBody>

          {data && data.length > 0 ? (
            data
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map(
                (
                  {

                    name,
                    email,
                    contact,
                    designation,
                    status,
                    division,
                    firm,
                    shed,
                    role,
                    openPermission,
                    closePermission,
                    readPermission,
                    writePermission,
                    id
                  },
                  index
                ) => (
                  <TableRow key={index}>
                    <TableCell align="center">
                      {page * rowsPerPage + index + 1}
                    </TableCell>

                    <TableCell align="center">{name}</TableCell>
                    <TableCell align="center">{designation ? designation.name : ""}</TableCell>
                    <TableCell align="center">{email}</TableCell>
                    <TableCell align="center">{contact}</TableCell>
                    <TableCell align="center">{division ? division?.name : ''}</TableCell>
                    <TableCell align="center">{firm ? firm?.name : ''}</TableCell>
                    <TableCell align="center">{shed ? shed?.name : ''}</TableCell>
                    <TableCell align="center">{openPermission ? 'Yes' : 'No'}</TableCell>
                    <TableCell align="center">{closePermission ? 'Yes' : 'No'}</TableCell>
                    <TableCell align="center">{readPermission ? 'Yes' : 'No'}</TableCell>
                    <TableCell align="center">{writePermission ? 'Yes' : 'No'}</TableCell>
                    <TableCell align="center">{role ? role.name : ""}</TableCell>
                    <TableCell align="center">{status ? 'Active' : 'Inactive'}</TableCell>


                  </TableRow>
                )
              )
          ) : (
            <TableRow>
              <TableCell colSpan={10} align="center">
                <CircularProgress />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      );
    }

    // Render default incident table
    return (
      <TableBody>
        {data && data.length > 0 ? (
          data
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            .map(
              (
                {
                  incidentTag,
                  id,
                  loco,
                  createdDateTime,
                  Division,
                  Station,
                  trainNo,
                  tcasStationFrom,
                  tcasStationTo,
                  tripDate,
                  issueCategory,
                  possibleIssue,
                  possibleRootCause,
                  faultyStation,
                  status,
                  criticalityLevel,
                  briefDescription,
                  rootCauseDescription
                },
                index
              ) => {

                return (
                  <TableRow key={index}>
                    {/* <TableCell align="center">{page * rowsPerPage + index + 1}</TableCell> */}
                    <TableCell align="center">
                      {page * rowsPerPage + index + 1}
                    </TableCell>
                    <TableCell align="center">{incidentTag ? incidentTag : '-'}</TableCell>
                    <TableCell align="center">{status}</TableCell>
                    <TableCell align="center">{formatEpochDate(tripDate)}</TableCell>
                    <TableCell align="center">{faultyStation?.division?.name}</TableCell>
                    <TableCell align="center">{faultyStation?.code}</TableCell>
                    <TableCell align="center">{faultyStation?.firm?.name}</TableCell>
                    <TableCell align="center">{loco?.locoNo}</TableCell>
                    <TableCell align="center">{loco?.firm?.name}</TableCell>
                    {/* <TableCell align="center">{formatDateTime(createdDateTime)}</TableCell> */}
                    <TableCell align="center">{issueCategory?.name}</TableCell>
                    <TableCell align="center">{possibleIssue?.name}</TableCell>
                    <TableCell align="center">{possibleRootCause?.name}</TableCell>
                    <TableCell align="left">{briefDescription}</TableCell>
                    <TableCell align="left">{rootCauseDescription}</TableCell>
                    <TableCell align="center">
                      {criticalityLevel === 0
                        ? "Low"
                        : criticalityLevel === 1
                          ? "Medium"
                          : criticalityLevel === 2
                            ? "High"
                            : "Unknown"}
                    </TableCell>

                  </TableRow>
                );
              }
            )
        ) : (
          <TableRow>
            <TableCell colSpan={10} align="center">
              No data available
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    );
  };

  const exportToExcel = () => {
    let today = new Date();
    let date = today.getFullYear() + '/' +
      ('0' + today.getDate()).slice(-2) + '/' +
      ('0' + (today.getMonth() + 1)).slice(-2) + ' ' +
      ('0' + today.getHours()).slice(-2) + ':' +
      ('0' + today.getMinutes()).slice(-2) + ':' +
      ('0' + today.getSeconds()).slice(-2);

    date = date.replace(/\//g, '-');

    let headers = [];
    let tableData = [];

    switch (selectedDataType) {
      case 'Total Users':
        headers = [
          'S.No.', 'Name', 'Designation', 'Email', 'Contact', 'Division',
          'Firm', 'Shed', 'Open Permission', 'Close Permission',
          'Read Permission', 'Write Permission', 'Role', 'Status'
        ];
        tableData = userData.map((item, index) => [
          index + 1,
          item.name || '',
          item.designation ? item.designation.name : "",
          item.email || '',
          item.contact || '',
          item.division ? item.division.name : '',
          item.firm ? item.firm.name : '',
          item.shed ? item.shed.name : '',
          item.openPermission ? 'Yes' : 'No',
          item.closePermission ? 'Yes' : 'No',
          item.readPermission ? 'Yes' : 'No',
          item.writePermission ? 'Yes' : 'No',
          item.role ? item.role.name : "",
          item.status ? 'Active' : 'Inactive'
        ]);
        break;
      case 'Total Incident':
      case 'Open Incidents':
      case 'Closed Incidents':
        headers = [
          'S.No.',
          'Incident Tag No',
          'Status',
          'TripDate',
          'Division',
          'Station',
          'Division Firm',
          'Loco No',
          'Loco Firm',
          // 'Incident Reported At',  
          'Issue Category',
          'Possible Issue',
          'Root Cause',
          'Brief Description',
          'Root Cause Description',
          'Criticality Level'

        ];
        tableData = selectedDataType === 'Open Incidents' ? openIncidentData
          : selectedDataType === 'Closed Incidents' ? closedIncidentData
            : incidentData;
        tableData = tableData.map((item, index) => [
          index + 1,
          item.incidentTag || '-',
          item.status || 'N/A',
          formatEpochDate(item.tripDate) || '',
          item.faultyStation?.division?.name || 'N/A',
          item.faultyStation?.code || 'N/A',
          item.faultyStation?.firm?.name || 'N/A',
          item.loco?.locoNo || 'N/A',
          item.loco?.firm?.name || 'N/A',
          // formatDateTime(item.createdDateTime) || '',
          item.issueCategory?.name || 'N/A',
          item.possibleIssue?.name || 'N/A',
          item.possibleRootCause?.name || 'N/A',
          item.briefDescription || '-',
          item.rootCauseDescription || '-',
          item.criticalityLevel === 0
            ? 'Low'
            : item.criticalityLevel === 1
              ? 'Medium'
              : item.criticalityLevel === 2
                ? 'High'
                : 'Unknown'

        ]);
        break;
      default:
        break;
    }

    //console.log("Exporting data:", tableData);

    const dataToExport = [headers, ...tableData];
    const sessionData = JSON.parse(localStorage.getItem('sessionData')) || { name: 'Customer' };
    const customer_name = sessionData.name;

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    try {
      XLSX.writeFile(wb, `${customer_name} - Incident List ${date}.xlsx`);
      //console.log("Excel file generated successfully.");
    } catch (error) {
      console.error("Error generating Excel file:", error);
    }
  };

  useEffect(() => {
    filterData();
  }, [searchTerm, selectedDataType, incidentData, openIncidentData, closedIncidentData, userData]);

  const filterData = () => {
    let data;

    switch (selectedDataType) {
      case 'Total Incident':
        data = incidentData;
        break;
      case 'Open Incidents':
        data = openIncidentData;
        break;
      case 'Closed Incidents':
        data = closedIncidentData;
        break;
      case 'Total Users':
        data = userData;
        break;
      default:
        data = [];
    }

    const lowercasedSearchTerm = searchTerm.toLowerCase();
    const filtered = data.filter(item => {
      // Adjust this logic to match all searchable columns
      return Object.values(item).some(
        value => value && value.toString().toLowerCase().includes(lowercasedSearchTerm)
      );
    });

    setFilteredData(filtered);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(0); // Reset pagination when searching
  };

  const handleCardCountClick = (name) => {

    const cardNameMapping = {
      'Total Incidents': 'total_incidents',
      'Incidents Without Attached Ticket': 'incidents_without_attached_ticket',
      'Incidents With Attached Ticket': 'incidents_with_attached_ticket',
      'Total Unique Tickets Generated': 'unique_tickets_generated',
      'Open Unique Tickets': 'open',
      'Closed Unique Tickets': 'close',
    };

    if (cardNameMapping[name]) {
      const url = `/incident?cardName=${cardNameMapping[name]}&fromDate=${fromDate}&toDate=${toDate}`;
      window.open(url, '_blank'); // Opens in a new tab
    }


  }

  return (
    <>
      <Box>

        <Grid container spacing={0.5} sx={{ mb: 1 }}>
          {dashBoardCountData?.map((item, index) => (
            <>
              <Grid item xs={12} md={4}>
                <CardWrapper
                  elevation={3}
                  sx={{
                    backgroundColor: getColorByName(item?.name),
                  }}
                >
                  <ContentBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <H3 sx={{ marginLeft: 0, color: "white" }}>{item?.name}</H3>
                    {/* <img
                      src={getIconByName(item?.name)}
                      alt={item?.name || "Default Icon"}
                      style={{
                        position: 'absolute', // Position the image absolutely within the card
                        bottom: '5%',           // Center vertically
                        right: '5%',          // Center horizontally
                        // transform: 'translate(-50%, -50%)', // Align to center
                        opacity: 0.8,         // Make the image semi-transparent
                        width: '20%',        // Full width of the card
                        height: '80%',       // Maintain aspect ratio
                        zIndex: 1,           // Ensure it is behind the text
                      }}
                    /> */}
                  </ContentBox>
                  <ContentBox sx={{ pt: 2 }} style={{ paddingTop: 0 }}>
                    <H1
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        margin: 0,
                        cursor: "pointer", // Indicate interactivity
                        transition: "all 0.3s ease",
                        transformOrigin: "left", // Transform starts from the left edge
                      }}
                      onClick={() => handleCardCountClick(item?.name)} // Action on click
                      onMouseOver={(e) => (e.target.style.transform = "scale(1.3)")} // Enlarge on hover
                      onMouseOut={(e) => (e.target.style.transform = "scale(1)")} // Reset on mouse out
                    >
                      {item?.count}
                    </H1>

                  </ContentBox>
                </CardWrapper>
              </Grid>
            </>
          ))}
        </Grid>

        <Dialog open={tabledata}
          aria-labelledby="form-dialog-title"
          maxWidth="lg"
          fullWidth >
          <Box py="0px" />
          <DialogContent>

            <Box width="100%">

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">{testData} Data</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Tooltip title="Export to Excel">
                    <Button
                      color="primary"
                      //variant="contained"
                      type="submit"
                      onClick={exportToExcel}
                      sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
                    >
                      <Icon>text_snippet</Icon>
                    </Button>
                  </Tooltip>

                  <input type="search" className='form-control' placeholder='Search' value={searchTerm} onChange={handleSearchChange} style={{ width: '200px' }} />

                  <Tooltip title="Close">
                    <Button
                      color="error"
                      type="submit"
                      onClick={handleFilterClose}
                      sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
                    >
                      <Icon>close</Icon>
                    </Button>
                  </Tooltip>


                </Box>
              </Box>
              <br />
              <Box width="100%" overflow="auto" maxWidth="lg">
                <StyledTable>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" width="50">
                        S.No.
                      </TableCell>
                      {selectedDataType === 'Total Users' ? (
                        <>
                          <TableCell align="center" width="200">Name</TableCell>
                          <TableCell align="center" width="120">Designation</TableCell>
                          <TableCell align="center" width="150">Email</TableCell>
                          <TableCell align="center" width="100">Contact</TableCell>
                          <TableCell align="center" width="100">Division</TableCell>
                          <TableCell align="center" width="100">Firm</TableCell>
                          <TableCell align="center" width="100">Shed</TableCell>
                          <TableCell align="center" width="120">Open Permission</TableCell>
                          <TableCell align="center" width="120">Close Permission</TableCell>
                          <TableCell align="center" width="120">Read Permission</TableCell>
                          <TableCell align="center" width="120">Write Permission</TableCell>
                          <TableCell align="center" width="200">Role</TableCell>
                          <TableCell align="center" width="100">Status</TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell align="center" width="130">Incident Tag No</TableCell>
                          <TableCell align="center" width="100">Status</TableCell>
                          <TableCell align="center" width="100">TripDate</TableCell>
                          <TableCell align="center" width="100">Division</TableCell>
                          <TableCell align="center" width="80">Station</TableCell>
                          <TableCell align="center" width="80">Division Firm</TableCell>
                          <TableCell align="center" width="80">Loco No</TableCell>
                          <TableCell align="center" width="80">Loco Firm</TableCell>
                          {/* <TableCell align="center" width="150">Incident Reported At</TableCell> */}
                          <TableCell align="center" width="150">Issue Category</TableCell>
                          <TableCell align="center" width="120">Possible Issue</TableCell>
                          <TableCell align="center" width="170">Root Cause</TableCell>
                          <TableCell align="center" width="700">Brief Description</TableCell>
                          <TableCell align="center" width="500">Root Cause Description</TableCell>
                          <TableCell align="center" width="100">Criticality Level</TableCell>

                        </>
                      )}
                    </TableRow>
                  </TableHead>
                  {renderTable()}
                </StyledTable>
              </Box>
              <TablePagination
                sx={{ px: 2 }}
                page={page}
                component="div"
                rowsPerPage={rowsPerPage}
                // count={
                //   selectedDataType === 'Total Incident'
                //     ? incidentData.length
                //     : selectedDataType === 'Open Incidents'
                //       ? openIncidentData.length
                //       : selectedDataType === 'Closed Incidents'
                //         ? closedIncidentData.length
                //         : userData.length
                // }

                count={filteredData.length}

                onPageChange={handleChangePage}
                rowsPerPageOptions={[5, 10, 25]}
                onRowsPerPageChange={handleChangeRowsPerPage}
                nextIconButtonProps={{ 'aria-label': 'Next Page' }}
                backIconButtonProps={{ 'aria-label': 'Previous Page' }}
              />
            </Box>


          </DialogContent>



        </Dialog>
      </Box>

    </>
  );
};

export default OverallDashboardCards;
