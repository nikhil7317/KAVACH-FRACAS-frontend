import React, { useEffect, useState } from "react";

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
  Autocomplete,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { SimpleCard } from "app/components";
import FilterListIcon from "@mui/icons-material/FilterList";

import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";

import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import axios from "axios.js";
import XLSX from "xlsx";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";

const RepeatedIncidentsReport = () => {
  const [showFilterCard, setShowFilterCard] = useState(false);

  

  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const serviceToken = JSON.parse(localStorage.getItem("token"));
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));

  var role_name = sessionData.role.name;
  var user_id = sessionData.id;
  var divisionObj = sessionData.division;
  var zoneObj = sessionData.zone;
  var firmObj = sessionData.firm;

  useEffect(() => {
    if (role_name === "ROLE_DIVISION") {
      setDivision(divisionObj);
      setZone(zoneObj);
      setZoneDisable(true);
      setDivisionDisable(true);
    } else if (role_name === "ROLE_OEM") {
      setDivision(divisionObj);
      setZone(zoneObj);
      // setFirm(firmObj);
      setZoneDisable(true);
      setDivisionDisable(true);
    } else if (role_name === "ROLE_ZONE") {
      setZone(zoneObj);
      setZoneDisable(true);
    }
  }, []);

  //Pagination Variables

  const [page, setPage] = useState(0);
  const navigate = useNavigate();
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [data, setData] = useState([]);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  const [zone, setZone] = useState({ id: 0, code: "ALL" });
  const [zones, setZones] = useState([{ id: 0, code: "ALL" }]);

  

  //For fetching divisions
  const fetchZone = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/zone/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setZones([{ id: 0, code: "All" }, ...response.data.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  useEffect(() => {
    fetchZone();
    fetchStation();
    fetchDivision();
  }, []); // Empty dependency array to run effect only once when component mounts

  const handleZoneChange = async (event, newValue) => {
    if (newValue) {
      setZone(newValue);
      fetchDivisionByZone(newValue.id);
      fetchStationByZone(newValue.id);
    } else {
      setZone({ id: 0, code: "ALL" });
    }
  };

  const [division, setDivision] = useState({ id: 0, code: "ALL" });
  const [divisions, setDivisions] = useState([{ id: 0, code: "All" }]);

  //For fetching divisions
  const fetchDivision = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/division/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setDivisions([{ id: 0, code: "All" }, ...response.data.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const fetchDivisionByZone = async (zoneId) => {
    try {
      const response = await axios.get(
        `/division/getAllDivisionByZone/${zoneId}`,
        {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      setDivisions([{ id: 0, code: "All" }, ...response.data.data]);
      // setDivisions(response.data.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  // useEffect(() => {
  //     fetchDivisionByZone();
  // }, [zone]);

  const [station, setStation] = useState({ id: 0, code: "ALL" });
  const [stations, setStations] = useState([{ id: 0, code: "All" }]);

  // for fetching stations with divisions

  // useEffect(() => {
  //     fetchDivision();
  // }, []);

  const fetchStationByDivision = async (divisionId) => {
    try {
      const token = serviceToken;
      const response = await axios.get(
        `/station/getAllStationsByDivision/${divisionId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      // setStations(response.data.data);
      setStations([{ id: 0, code: "All" }, ...response.data.data]);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  // useEffect(() => {
  //     fetchStationByDivision();
  // }, [division]);

  const fetchStationByZone = async (zoneId) => {
    try {
      const response = await axios.get(
        `/station/getAllStationsByZone/${zoneId}`,
        {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      setStations([{ id: 0, code: "All" }, ...response.data.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const fetchStation = async (zoneId) => {
    try {
      const response = await axios.get(`/station/`, {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      setStations([{ id: 0, code: "All" }, ...response.data.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  // useEffect(() => {
  //     fetchStationByZone();
  // }, [zone]);

  const handleStationChange = async (event, newValue) => {
    setStation(newValue);
    if (newValue) {
      setStation(newValue);
    } else {
      setStation({ id: 0, code: "ALL" });
    }
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
    // getFilteredIncidents();
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
  };

  const handleDivisionChange = async (event, newValue) => {
    setDivision(newValue);
    if (newValue) {
      setDivision(newValue);
      fetchStationByDivision(newValue.id);
    } else {
      setDivision({ id: 0, code: "ALL" });
    }
  };

  //filter

  const handleFilterClick = () => {
    setShowFilterCard(!showFilterCard);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    getFilteredIncidents();
  };

  const handleFilterClose = () => {
    setShowFilterCard(false);
    setPage(0);
    setRowsPerPage(10);
  };

  const [firms, setFirms] = useState([]);
  //const [fromDate, setFromDate] = useState(dayjs().startOf('year').format('YYYY-MM-DD'));
  const [fromDate, setFromDate] = useState(() => {
    const currentDate = new Date();
    const firstDateOfMonth = new Date(
      Date.UTC(
        currentDate.getUTCFullYear(),
        currentDate.getUTCMonth() - 1,
        1, // First day of the month
        0,
        0,
        0 // Set time to 00:00:00
      )
    );
    return firstDateOfMonth;
  });
  const [currentDate, setCurrentDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [toDate, setToDate] = useState(dayjs().format("YYYY-MM-DD"));

  const handleDateFrom = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setFromDate(formattedDate);
  };
  const handleDateTo = (newDate) => {
    // Formatting the date to DD-MM-YYYY
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setToDate(formattedDate);
  };
  const [searchQuery, setSearchQuery] = useState("");

  // const handleSearch = (event) => {
  //     console.log(event.target.value)
  //     setSearchQuery(event.target.value);
  // };

  // Debounce the search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery); // Update only after user stops typing
    }, 500); // 500ms delay

    return () => {
      clearTimeout(handler); // Clear the timeout if the user types again
    };
  }, [searchQuery]);
  const handleSearch = (event) => {
    setSearchQuery(event.target.value); // Update searchQuery state on input
  };

  useEffect(() => {
    getFilteredIncidents();
  }, [page, rowsPerPage, searchQuery]); // Empty array ensures the effect runs only once on mount

  useEffect(() => {
    getFilteredIncidents();
  }, []); // Empty array ensures the effect runs only once on mount

  const getFilteredIncidents = async () => {
    // setLoading(true);

    const token = serviceToken;
    const url = `/report/getRepeatedIncidentsReport`;
    const params = {
      fromDate: fromDate,
      toDate: toDate,
      zoneId: zone.id,
      divisionId: division.id,
      stationId: station.id,
      page: page,
      size: rowsPerPage,
      searchQuery: debouncedSearchQuery.trim(),
    };

    try {
      const response = await axios.get(url, {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setData(response?.data?.data?.content);
      var pageData = response?.data?.data?.page;
      setTotalElements(pageData.totalElements);
      setTotalPages(pageData.totalPages);

      // setShowFilterCard(false);

      // Handle the response as needed
    } catch (error) {
      // setLoading(false);
      console.error("Error fetching filtered Incidents:", error.message);
    }
  };

  // Element Styles

  const Container = styled("div")(({ theme }) => ({
    margin: "30px",
    [theme.breakpoints.down("sm")]: { margin: "16px" },
    "& .breadcrumb": {
      marginBottom: "30px",
      [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
    },
  }));

  const StyledTable = styled(Table)(({ theme }) => ({
    whiteSpace: "pre",
    boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
    // overflow: 'hidden',
    borderRadius: "8px",
    "& thead th": {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.common.white,
      position: "sticky",
      top: 0,
      zIndex: 1,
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
          background-color: ${
            theme.palette.mode === "dark" ? grey[900] : "#fff"
          };
      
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

  // Styled Small Component
  const StyledSmall = styled("small")(({ theme, bgcolor }) => ({
    display: "inline-block",
    padding: "4px 8px", // Add padding for better appearance
    borderRadius: "12px", // Rounded corners
    backgroundColor: bgcolor || theme.palette.primary.main, // Background color
    color: theme.palette.common.white, // Text color
    fontSize: "0.8rem", // Font size for readability
    textAlign: "center", // Center align text
    cursor: "pointer", // Pointer cursor for clickability
    boxShadow: `0px 2px 5px ${theme.palette.grey[400]}`, // Optional shadow for depth
    "&:hover": {
      backgroundColor: theme.palette.primary.dark, // Change on hover
    },
  }));

  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;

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
const handleAnalysisOpen = (row) => {
  navigate("/analysisreport", {
    state: {
      issueCategory: row.issueCategory,
      possibleRootCause: row.possibleRootCause,
      rootCauseSubCategory: row.rootCauseSubCategory,
      fromDate,      
      toDate,        
      zoneId: zone?.id ?? 0,
      divisionId: division?.id ?? 0,
      station: row.station,
      locoNumber: row.locoId
    },
  });
};


  const fetchAllPages = async () => {
    const allData = [];
    let currentPage = 0;
    let totalPages = 1;

    const url = `/report/getRepeatedIncidentsReport`;

    while (currentPage < totalPages) {
      const response = await axios.get(url, {
        params: {
          fromDate: fromDate,
          toDate: toDate,
          zoneId: zone.id,
          divisionId: division.id,
          stationId: station.id,

          size: 1000, // Fetch 1000 rows per page
          searchQuery: searchQuery,
        },
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      const data = response?.data?.data?.content || [];
      allData.push(...data);

      // console.log('Total Content:', response?.data?.data);
      // console.log('Total Pages:', response?.data?.data?.page?.totalPages);
      // console.log('Total Elements:', response?.data?.data?.page?.totalElements);

      totalPages = response?.data?.data?.page?.totalPages || 1; // Update totalPages from the response
      currentPage += 1; // Move to the next page
    }

    return allData;
  };

  const exportToExcel = async () => {
    setExcelDownloadLoading(true);

    try {
      let today = new Date();

      // Custom date format: YYYY/dd/mm HH:mm:ss
      let date =
        today.getFullYear() +
        "/" +
        ("0" + today.getDate()).slice(-2) +
        "/" +
        ("0" + (today.getMonth() + 1)).slice(-2) +
        " " +
        ("0" + today.getHours()).slice(-2) +
        ":" +
        ("0" + today.getMinutes()).slice(-2) +
        ":" +
        ("0" + today.getSeconds()).slice(-2);

      date = date.replace(/\//g, "-");

      const allData = await fetchAllPages(); // Fetch all pages

      const tableData = allData.map((item, index) => [
        item.issueCategory,
        item.possibleRootCause,
        item.rootCauseSubCategory,
        item.count,
      ]);
      const dataToExport = [
        // Include the table header data
        ["Issue Category", "Failure Catogery", "Failure Cause Sub Category", "Count"],
        ...tableData,
      ];

      const sessionData = JSON.parse(localStorage.getItem("sessionData"));
      const customer_name = sessionData.name;

      const ws = XLSX.utils.aoa_to_sheet(dataToExport);

      //Styling

      // Calculate maximum column width for all columns
      const columnWidths = dataToExport[0].map((_, colIndex) => {
        if (
          colIndex === 12 ||
          colIndex === 17 ||
          colIndex === 22 ||
          colIndex === 23
        ) {
          // Fix column index 12 to a specific width
          return 50; // Width in characters (wch units; approximately maps to pixel width)
        }
        // Dynamically calculate widths for other columns
        return Math.max(
          ...dataToExport.map((row) =>
            row[colIndex] ? row[colIndex].toString().length : 0
          )
        );
      });

      // Set the column widths
      ws["!cols"] = columnWidths.map((width) => ({ wch: width + 2 })); // Add padding to calculated widths

      // Enable wrapping for column 12
      const range = XLSX.utils.decode_range(ws["!ref"]); // Get worksheet range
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
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

      XLSX.writeFile(wb, `Repeated Incident List ${date}.xlsx`);
    } catch (error) {
      setExcelDownloadLoading(false);
      console.error("Error exporting data:", error);
    } finally {
      setExcelDownloadLoading(false);
    }
  };

  return (
    <Container>
      <SimpleCard title="Repeated Incidents Report">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            mb: 2,
          }}
        >
          {/* Left-aligned Box */}
          <Box sx={{ display: "flex", justifyContent: "flex-start" }}></Box>

          {/* Right-aligned Box */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 1,
            }}
          >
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

            <Tooltip title="Filter">
              <Button
                color="warning"
                onClick={handleFilterClick}
                variant="outlined"
                startIcon={<FilterListIcon />}
                sx={{ textTransform: "none" }}
              >
                Filter
              </Button>
            </Tooltip>
            {/* <input type="search" className='form-control' placeholder='Search' onChange={handleSearch} value={searchQuery} style={{ width: '200px' }} /> */}
          </Box>
        </Box>

        <Box width="100%">
          <Box width="100%" minHeight="50vh">
            <TableContainer
              component={Paper}
              sx={{
                borderTop: "2px solid wheat",
                minHeight: "50vh",
                maxHeight: 600, // Set fixed height for the table
                overflow: "auto", // Enable scrollbars
              }}
            >
              <StyledTable>
                <TableHead>
                  <TableRow>
                    <TableCell
                      align="center"
                      width="200"
                      sx={{ border: "1px solid black" }}
                    >
                      Issue Category
                    </TableCell>
                    {/* <TableCell align="center" width="50" sx={{ border: '1px solid black' }} >Possible Issue</TableCell> */}
                    <TableCell
                      align="center"
                      width="200"
                      sx={{ border: "1px solid black" }}
                    >
                      Failure Catogery
                    </TableCell>
                    <TableCell
                      align="center"
                      width="400"
                      sx={{ border: "1px solid black" }}
                    >
                      Failure Cause Sub Category
                    </TableCell>
                    <TableCell
                      align="center"
                      width="200"
                      sx={{ border: "1px solid black" }}
                    >
                      Count
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data && data.length > 0 ? (
                    data.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row.issueCategory}
                        </TableCell>
                        {/* <TableCell align="center" sx={{ border: '1px solid black' }}>
                                                        {row.possibleIssue}
                                                    </TableCell> */}
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row.possibleRootCause}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row.rootCauseSubCategory}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black", cursor: "pointer" }}
                        >
                          <Small
                            bgcolor={bgPrimary} // Pass background color dynamically
                             onClick={() => handleAnalysisOpen(row)}
                          >
                            {row.count}
                          </Small>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        {/* <CircularProgress /> */}
                        No Data Available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </StyledTable>
            </TableContainer>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end", // Aligns pagination to the right
              width: "100%",
              padding: "10px", // Adds 5px margin at the top
            }}
          >
            <CustomTablePagination
              rowsPerPageOptions={[10, 25, 50, 100]}
              colSpan={3}
              count={totalElements}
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
      </SimpleCard>
      <Dialog
        open={showFilterCard}
        aria-labelledby="form-dialog-title"
        maxWidth="md"
      >
        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmit} onError={() => null}>
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs="auto">
                    <Autocomplete
                      options={zones}
                      getOptionLabel={(option) => option.code}
                      name="zoneId"
                      value={
                        zones.find((option) => option.id === zone.id) ||
                        zones[0]
                      }
                      isOptionEqualToValue={(option, value) =>
                        option.id === value.id
                      }
                      onChange={handleZoneChange}
                      disabled={zoneDisable}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Zone"
                          placeholder="Zone"
                          fullWidth
                        />
                      )}
                      sx={{ width: 170 }}
                    />
                  </Grid>
                  <Grid item xs="auto">
                    <Autocomplete
                      options={divisions}
                      getOptionLabel={(option) => option.code}
                      name="divisionId"
                      value={
                        divisions.find((option) => option.id === division.id) ||
                        divisions[0]
                      }
                      isOptionEqualToValue={(option, value) =>
                        option.id === value.id
                      }
                      onChange={handleDivisionChange}
                      disabled={divisionDisable}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Division"
                          placeholder="Division"
                          fullWidth
                        />
                      )}
                      sx={{ width: 170 }}
                    />
                  </Grid>
                  <Grid item xs="auto">
                    <Autocomplete
                      options={stations}
                      getOptionLabel={(option) => option.code}
                      name="stationId"
                      value={
                        stations.find((option) => option.id === station.id) ||
                        stations[0]
                      }
                      isOptionEqualToValue={(option, value) =>
                        option.id === value.id
                      }
                      onChange={handleStationChange}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Station"
                          placeholder="Station"
                          fullWidth
                        />
                      )}
                      sx={{ width: 170 }}
                    />
                  </Grid>
                  <Grid item xs="auto">
                    <FormControl sx={{ width: 170 }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="From Date"
                          value={fromDate ? dayjs(fromDate) : null}
                          onChange={handleDateFrom}
                          format="DD-MM-YYYY"
                          renderInput={(params) => (
                            <TextField {...params} required />
                          )}
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>
                  <Grid item xs="auto">
                    <FormControl sx={{ width: 170 }}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="To Date"
                          value={toDate ? dayjs(toDate) : null}
                          onChange={handleDateTo}
                          format="DD-MM-YYYY"
                          renderInput={(params) => (
                            <TextField {...params} required />
                          )}
                        />
                      </LocalizationProvider>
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
                      <Button
                        variant="contained"
                        className="btn btn-primary"
                        type="submit"
                      >
                        Submit
                      </Button>
                    </Grid>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </ValidatorForm>
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default RepeatedIncidentsReport;
