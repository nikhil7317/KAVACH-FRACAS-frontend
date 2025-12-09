import React, { useState, useEffect } from "react";
import {
  Box,
  styled,
  Typography,
  CardContent,
  Snackbar,
  Alert,
  Card,
  Grid,
  useTheme,
  Button,
  Dialog,
  DialogContent,
  Autocomplete,
  TextField,
  FormControl,
  TableCell,
  TableRow,
  TableBody,
  TableHead,
  Paper,
  Stack,
  Table,
  DialogTitle,
  TableContainer,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import Swal from "sweetalert2";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import CloseIcon from "@mui/icons-material/Close";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import {
  DatePicker,
  DateTimePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import axios from "axios.js";
import dayjs from "dayjs";
import { ToastContainer, toast } from "react-toastify";

const blue = {
  200: "#A5D8FF",
  400: "#3399FF",
};

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};
const Small = styled("small")(({ bgcolor }) => ({
  width: 50,
  height: 15,
  fontSize: 14,
  color: "#fff",
  padding: "2px 8px",
  borderRadius: "4px",
  overflow: "hidden",
  background: bgcolor,
  boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)",
}));

const StyledTable = styled(Table)(({ theme }) => ({
  whiteSpace: "pre",
  boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
  // overflow: 'hidden',
  borderRadius: "8px",
  "& thead th": {
    backgroundColor: theme.palette.primary.main,
    // backgroundColor:'#40739e',
    color: theme.palette.common.white,
    position: "sticky",
    top: 0,
    zIndex: 2,
    fontSize: "14px",
  },
  "& tbody td": {
    padding: theme.spacing(1),
    // textAlign: 'center',
  },
  "& tbody tr:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "& tbody tr:hover": {
    backgroundColor: theme.palette.action.focus,
  },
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
        background-color: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
    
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
        border: 1px solid ${
          theme.palette.mode === "dark" ? grey[800] : grey[200]
        };
        border-radius: 6px; 
        background-color: transparent;
        color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
        transition: all 100ms ease;
    
        &:hover {
          background-color: ${
            theme.palette.mode === "dark" ? grey[800] : grey[50]
          };
          border-color: ${
            theme.palette.mode === "dark" ? grey[600] : grey[300]
          };
        }
    
        &:focus {
          outline: 3px solid ${
            theme.palette.mode === "dark" ? blue[400] : blue[200]
          };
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
        border: 1px solid ${
          theme.palette.mode === "dark" ? grey[800] : grey[200]
        };
        color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
        transition: all 100ms ease;
    
        > svg {
          font-size: 22px;
        }
    
        &:hover {
          background-color: ${
            theme.palette.mode === "dark" ? grey[800] : grey[50]
          };
          border-color: ${
            theme.palette.mode === "dark" ? grey[600] : grey[300]
          };
        }
    
        &:focus {
          outline: 3px solid ${
            theme.palette.mode === "dark" ? blue[400] : blue[200]
          };
          border-color: ${blue[400]};
        }
    
        &:disabled {
          opacity: 0.3;
          &:hover {
            border: 1px solid ${
              theme.palette.mode === "dark" ? grey[800] : grey[200]
            };
            background-color: transparent;
          }
        }
      }
      `
);

function CloseTicket() {
  const { palette } = useTheme();
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const bgError = palette.error.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;
  var role_name = sessionData.role?.name;
  var user_id = sessionData.id;
  const bgPrimary = palette.primary.main;

  const serviceToken = JSON.parse(localStorage.getItem("token"));
  const [searchQuery, setSearchQuery] = useState("");
  // const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  // const [onClose, setOnClose] = useState(true);
  const [onClose, setOnClose] = useState(() => {
    const shouldOpen = localStorage.getItem("openCloseTicketDialog");
    return shouldOpen === "true"; // Only open if flag is set
  });
  const [onOpen, setOnOpen] = useState(false);
  const [ticketNo, setTicketNo] = useState("");
  const [incidentId, setIncidentId] = useState("");
  const [closureDateTime, setClosureDateTime] = React.useState(dayjs()); // Default to current date & time
  const [page, setPage] = useState(0);
  const [filteredData, setFilteredData] = useState(openTicketData || []); // Filtered Data
  const [rowsPerPage, setRowsPerPage] = useState(100); // Default rows per page
  const [openTicketData, setOpenTicketData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [status, setStatus] = useState(true);
  const [openTicketid, setOpenTicketId] = useState("");

  const [remark, setRemark] = useState(""); // Ensure `remark` is defined as state

  const [clickedTicketId, setClickedTicketId] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page
  };

  // const handleTicketDialogClose = () => {
  //   setOnClose(false);
  // };
  const handleTicketDialogClose = () => {
    setOnClose(false);
    localStorage.removeItem("openCloseTicketDialog");
  };
  const handleTicketDialogOpen = () => {
    setOnClose(false);
  };
  const handleOpenTickets = (id, incidentid, ticketNo) => {
    setIncidentId(incidentid);
    setTicketNo(ticketNo);
    setOpenTicketId(id);
    setOnOpen(true);
  };
  const handleCloseTickets = () => {
    setOnOpen(false);
  };

  async function getOpenTicketData({
    fromDate = "2024-01-01T00:00:00.000Z",
    toDate = new Date().toISOString().split("T")[0], // Set to current date
    status = "open",
    issueCategoryId = 0,
    locoId = 0,
    locoTypeId = 0,
    locoVersion = "All",
    locoCondemned = "All",
    firmId = 0,
    possibleIssueId = 0,
    possibleRootCauseId = 0,
    rootCauseSubCategoryId = 0,
    stationId = 0,
    zoneId = 0,
    divisionId = "",
    withIssue = "with_issue",
    assignFirmId = "",
    page = 0,
    size = 100,
    searchQuery = "",
  } = {}) {
    const token = serviceToken;
    const params = {
      fromDate,
      toDate,
      status,
      issueCategoryId,
      locoId,
      locoTypeId,
      locoVersion,
      locoCondemned,
      firmId,
      possibleIssueId,
      possibleRootCauseId,
      rootCauseSubCategoryId,
      stationId,
      zoneId,
      divisionId,
      withIssue,
      assignFirmId,
      page,
      size,
      searchQuery,
    };

    try {
      const response = await axios.get(
        `/tcasBreakingInspection/getFilteredInspections`,
        {
          params: params,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (
        response.data.status === "400" ||
        response.data.status === undefined
      ) {
        setOpenTicketData([]);
      } else {
        setLoading(false);
        setTableLoading(false);
        setFilteredData(response.data.data.content);
        setOpenTicketData(response.data.data.content);
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    const storedFirm = sessionData.firm;
    const storedDivision = sessionData.division;
    const storedZone = sessionData.zone;
    const userRole = sessionData?.role?.name; // Assuming role structure

    let assignFirmId = 0;
    let divisionId = 0;
    let zoneId = 0;

    if (userRole === "ROLE_SUPER_ADMIN" || userRole === "ROLE_SUPER_USER") {
      // firmId and divisionId remain 0
    } else if (userRole === "ROLE_ZONE") {
      assignFirmId = 0;
      divisionId = 0;
      zoneId = storedZone?.id || 0;
    } else if (userRole === "ROLE_DIVISION") {
      assignFirmId = 0;
      divisionId = storedDivision?.id || 0;
      zoneId = 0;
    } else if (userRole === "ROLE_OEM") {
      assignFirmId = storedFirm?.id || 0;
      divisionId = 0;
      zoneId = 0;
    }

    getOpenTicketData({ assignFirmId, divisionId, zoneId, searchQuery: "" });
  }, []);

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    const filteredResults = openTicketData.filter(
      ({ incidentTicket, loco, division, faultyStation }) => {
        return (
          incidentTicket?.ticketNo?.toLowerCase().includes(query) ||
          // trainNo?.toString().includes(query) ||
          loco?.locoNo?.toLowerCase().includes(query) ||
          division?.code?.toLowerCase().includes(query) ||
          faultyStation?.code.toLowerCase().includes(query) ||
          faultyStation?.firm?.name.toLowerCase().includes(query)
        );
      }
    );

    setFilteredData(filteredResults);
    setPage(0); // Reset to first page after search
  };

  const handleSubmit = async () => {
    if (!closureDateTime) {
      toast.error("Close DateTime is required!", {
        position: "top-right",
        autoClose: 3000, // Closes after 3 seconds
      });
      return;
    }
    if (!remark.trim()) {
      toast.error("Remark is required!", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    // Show confirmation alert using SweetAlert2
    Swal.fire({
      title: `Are you sure you want to close ticket ${ticketNo}?`,
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, close it!",
      cancelButtonText: "No, cancel",
      willOpen: () => {
        // Directly style SweetAlert popup during rendering
        const swalContainer = Swal.getPopup().parentNode;
        swalContainer.style.zIndex = "2000"; // Higher than your dialog's z-index
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // Ensure closureDateTime is properly converted to 13-digit epoch time
          const closureDatetime = dayjs(closureDateTime).valueOf();
          const payload = {
            id: incidentId,
            incidentTicket: {
              id: openTicketid,
              remark: remark,
              status: false,
              ticketNo: ticketNo,
              closureDateTime: closureDatetime,
            },
          };

          const response = await axios.put(
            "/tcasBreakingInspection/",
            payload,
            {
              headers: {
                Authorization: `Bearer ${serviceToken}`,
                "Content-Type": "application/json",
              },
            }
          );
          // Show success message
          // Swal.fire("Closed!", "Your ticket has been closed.", "success");

          Swal.fire({
            title: "Closed",
            text: "Your ticket has been closed.",
            icon: "info",
            confirmButtonText: "OK",
            willOpen: () => {
              // Directly style SweetAlert popup during rendering
              const swalContainer = Swal.getPopup().parentNode;
              swalContainer.style.zIndex = "2000"; // Higher than your dialog's z-index
            },
          });
          setRemark("");
          getOpenTicketData();

          // Close the dialog after successful operation
          handleCloseTickets();
        } catch (error) {
          Swal.fire("Error", "There was an error closing the ticket", "error");
        }
      }
    });
  };

  const handleButtonClicked = (ticketId, rowId, ticketNo) => {
    handleOpenTickets(ticketId, rowId, ticketNo); // Call your existing function
    setClickedTicketId(ticketId); // Store the clicked ticket ID
  };
  return (
    <div>
      <Dialog
        onClose={(event, reason) => {
          if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
            handleTicketDialogClose();
          }
        }}
        open={onClose}
        maxWidth="lg"
        fullWidth
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "20px",
          }}
        >
          {/* Title on the left */}
          <DialogTitle sx={{ flexGrow: 1 }}>
            Approve/Pending Tickets
          </DialogTitle>

          {/* Search field & close icon on the right */}
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 2, ml: "auto" }}
          >
            <input
              type="search"
              className="form-control"
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearch}
              style={{ width: "200px" }}
            />

            <Box
              sx={{
                backgroundColor: "transparent",
                padding: "3px",
                borderRadius: "5px",
                color: "black",
                border: "1px solid black",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                marginRight: "20px",
              }}
              onClick={handleTicketDialogClose}
            >
              <CloseIcon />
            </Box>
          </Box>
        </Box>

        <DialogContent>
          <ValidatorForm onError={() => null}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Card sx={{ mt: 0 }}>
                <CardContent>
                  {/* <Grid container> */}
                  <Box width="100%" minHeight="18vh">
                    <TableContainer
                      component={Paper}
                      sx={{
                        borderTop: "2px solid wheat",
                        minHeight: "50vh",
                        borderRadius: "8px",
                        maxHeight: 350, // Set fixed height for the table
                        overflow: "auto", // Enable scrollbars
                        "& .MuiTable-root": {
                          tableLayout: "fixed", // This ensures the columns respect their widths
                        },
                      }}
                    >
                      {/* Table */}
                      <StyledTable>
                        <TableHead>
                          <TableRow>
                            <TableCell align="center" width="60">
                              S.No.
                            </TableCell>
                            {/* <TableCell align="center" width="120">Division</TableCell> */}
                            <TableCell align="center" width="150">
                              Ticket No.
                            </TableCell>
                            <TableCell align="center" width="380">
                              Incident Description
                            </TableCell>
                            <TableCell align="center" width="380">
                              Ticket Description
                            </TableCell>
                            <TableCell align="center" width="180">
                              Failure Category
                            </TableCell>
                            <TableCell align="center" width="180">
                              Failure SubCategory
                            </TableCell>
                            <TableCell align="center" width="180">
                              OEM Analysis
                            </TableCell>
                            <TableCell align="center" width="300">
                              Division Remarks
                            </TableCell>
                            <TableCell align="center" width="180">
                              Action
                            </TableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {tableLoading ? (
                            <TableRow>
                              <TableCell colSpan={7} align="center">
                                <CircularProgress />
                              </TableCell>
                            </TableRow>
                          ) : filteredData?.length > 0 ? (
                            filteredData
                              .slice(
                                page * rowsPerPage,
                                page * rowsPerPage + rowsPerPage
                              )
                              .map(
                                (
                                  {
                                    id,
                                    incidentTicket,
                                    possibleRootCause,
                                    rootCauseSubCategory,
                                    tripDate,
                                    briefDescription,
                                    rootCauseDescription,
                                    remark,
                                  },
                                  index
                                ) => {
                                  const currentDate = dayjs();
                                  const formattedTripDate = dayjs(tripDate);
                                  const diffInDays = currentDate.diff(
                                    formattedTripDate,
                                    "day"
                                  );
                                  const isRowRed =
                                    diffInDays > 10 && incidentTicket?.status;
                                  const isTicketClosed =
                                    incidentTicket?.status === false;

                                  return (
                                    <TableRow key={index}>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {page * rowsPerPage + index + 1}
                                      </TableCell>
                                      {/* <TableCell align="center" sx={{ border: '1px solid #ddd' }}>
                                                                            {division?.code}
                                                                        </TableCell> */}
                                      <TableCell
                                        align="center"
                                        sx={{
                                          border: "1px solid #ddd",
                                          cursor: "pointer",
                                        }}
                                        onClick={() => {
                                          if (!incidentTicket?.ticketNo) {
                                            return;
                                          }
                                        }}
                                      >
                                        {incidentTicket?.ticketNo ? (
                                          <Small
                                            bgcolor={
                                              isRowRed
                                                ? bgError
                                                : isTicketClosed
                                                ? bgSuccess
                                                : bgPrimary
                                            }
                                            sx={{ fontSize: "13px" }}
                                          >
                                            {incidentTicket.ticketNo}
                                          </Small>
                                        ) : (
                                          ""
                                        )}
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {briefDescription}
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {incidentTicket?.description}
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {possibleRootCause?.name}
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {rootCauseSubCategory?.name}
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {rootCauseDescription}
                                      </TableCell>
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        {remark}
                                      </TableCell>
                                      {/* <TableCell align="center" sx={{ border: '1px solid #ddd' }} >
                                                                            {incidentTicket?.assignTo === 'DIV'
                                                                                ? 'DIV'
                                                                                : incidentTicket?.assignedFirms
                                                                                    ? incidentTicket.assignedFirms.map(firm => firm.name).join(', ')
                                                                                    : ''
                                                                            }
                                                                        </TableCell> */}
                                      <TableCell
                                        align="center"
                                        sx={{ border: "1px solid #ddd" }}
                                      >
                                        <Button
                                          variant="contained"
                                          sx={{
                                            backgroundColor:
                                              clickedTicketId ===
                                              incidentTicket.id
                                                ? // ? "#2d3436"
                                                  "#303952"
                                                : "#833471",
                                            color: "white",
                                            transition:
                                              "background-color 0.3s ease-in-out",
                                            "&:hover": {
                                              backgroundColor:
                                                clickedTicketId ===
                                                incidentTicket.id
                                                  ? "#2d3436"
                                                  : "#6c2c6f",
                                            },
                                          }}
                                          onClick={() =>
                                            handleButtonClicked(
                                              incidentTicket.id,
                                              id,
                                              incidentTicket.ticketNo
                                            )
                                          }
                                        >
                                          Close Ticket
                                        </Button>
                                      </TableCell>
                                    </TableRow>
                                  );
                                }
                              )
                          ) : (
                            <TableRow>
                              <TableCell align="center" colSpan={7}>
                                No Data Available
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </StyledTable>
                    </TableContainer>

                    {/* Pagination */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        marginTop: "12px",
                      }}
                    >
                      <CustomTablePagination
                        rowsPerPageOptions={[6, 25, 50, 100]}
                        colSpan={3}
                        count={filteredData.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        slotProps={{
                          select: {
                            "aria-label": "Rows Per Page",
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
                </CardContent>
              </Card>
            </LocalizationProvider>
          </ValidatorForm>
        </DialogContent>
      </Dialog>
      <Dialog
        onClose={(event, reason) => {
          if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
            handleCloseTickets();
          }
        }}
        open={onOpen}
        maxWidth="sm"
        fullWidth
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <DialogTitle>Close Ticket</DialogTitle>
          </Box>
          <Box>
            <h4>{ticketNo}</h4>
          </Box>
          <Box
            sx={{
              marginRight: "20px",
              backgroundColor: "transparent",
              padding: "3px",
              borderRadius: "5px",
              color: "black",
              border: "1px solid black",
            }}
          >
            <CloseIcon
              onClick={handleCloseTickets}
              style={{ cursor: "pointer" }}
            />
          </Box>
        </Box>

        <DialogContent>
          <ValidatorForm onError={() => null}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Card sx={{ mt: 0 }}>
                <CardContent>
                  {/* <Grid container> */}
                  <Grid container>
                    {/* <Grid item lg={12} mb={2}>
                      <DateTimePicker
                        label="Closure DateTime"
                        name="closureDateTime"
                        value={closureDateTime ? dayjs(closureDateTime) : null} // Ensure valid parsing
                        onChange={(newValue) => {
                          if (newValue) {
                            const epochTime = dayjs(newValue).valueOf(); // Convert to milliseconds
                            setClosureDateTime(epochTime); // Store 13-digit epoch time
                          } else {
                            setClosureDateTime(null);
                          }
                        }}
                        sx={{
                          width: "100%", // Adjusted width to fit datetime
                          marginRight: "10px",
                        }}
                        textField={(params) => (
                          <TextField {...params} fullWidth required />
                        )}
                        format="DD-MM-YYYY HH:mm"
                        maxDateTime={dayjs()} // Restrict to past/current datetime
                      />
                    </Grid> */}
                    <Grid item lg={12} mb={2}>
                      <DateTimePicker
                        label="Closure DateTime"
                        name="closureDateTime"
                        value={closureDateTime ? dayjs(closureDateTime) : null}
                        onChange={(newValue) => {
                          if (newValue) {
                            const epochTime = dayjs(newValue).valueOf();
                            setClosureDateTime(epochTime);
                          } else {
                            setClosureDateTime(null);
                          }
                        }}
                        sx={{
                          width: "100%",
                          marginRight: "10px",
                        }}
                        textField={(params) => (
                          <TextField {...params} fullWidth required />
                        )}
                        format="DD-MM-YYYY HH:mm"
                        minDateTime={dayjs("2024-09-01T00:00")} // ⬅️ Start from 1st Sept 2023
                        maxDateTime={dayjs()} // ⬅️ Up to current date/time
                      />
                    </Grid>

                    <Grid item lg={12}>
                      <TextField
                        label="Remarks"
                        multiline
                        rows={4}
                        fullWidth
                        variant="outlined"
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)} 
                      />
                    </Grid>
                  </Grid>
                  <hr></hr>
                  <DialogActions>
                    <Stack
                      sx={{ display: "flex", justifyContent: "flex-end" }}
                      spacing={1}
                      direction="row"
                    >
                      <Button
                        variant="contained"
                        sx={{ backgroundColor: "#009432" }}
                        onClick={handleSubmit}
                      >
                        Close Ticket
                      </Button>
                    </Stack>
                  </DialogActions>
                  {/* </Grid> */}
                </CardContent>
              </Card>
            </LocalizationProvider>
          </ValidatorForm>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CloseTicket;
