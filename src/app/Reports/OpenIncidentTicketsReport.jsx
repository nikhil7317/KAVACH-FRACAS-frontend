import React, { useEffect, useState } from "react";
import { SimpleCard } from "app/components";
import {
  Box,
  CircularProgress,
  styled,
  TableCell,
  useTheme,
  TableRow,
  TableHead,
  Table,
  TableBody,
  Button,
  Icon,
  DialogActions,
  DialogTitle,
  Dialog,
  DialogContent,
  Stack,
  Tooltip,
  Card,
  CardContent,
  TableContainer,
  Paper,
  Grid,
  Autocomplete,
  FormControl,
  MenuItem,
  InputLabel,
  Typography,
  Select,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import IconButton from "@mui/material/IconButton";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import axios from "axios.js";
import { ToastContainer, toast } from "react-toastify";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import "react-toastify/dist/ReactToastify.css"; // Import the CSS for toast notifications
import { DataGrid } from "@mui/x-data-grid";
import XLSX from "xlsx";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import { LoadingButton } from "@mui/lab";
import "./style.css";
import { Span } from "app/components/Typography";
import { formatEpochDate } from "app/utils/utils";
import OpenIncidentPieChart from "./OpenIncidentPieChart";
import { useSearchParams } from "react-router-dom";
import CloseDetailDialog from "app/CloseTicket/CloseDetailDialog";

const Container = styled("div")(({ theme }) => ({
  // margin: '30px',
  marginLeft: "30px",
  marginRight: "30px",
  marginTop: "20px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "5px",
    [theme.breakpoints.down("sm")]: { marginBottom: "10px" },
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

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  marginRight: ".5rem",
  textTransform: "capitalize",
}));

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

const TextField_6 = styled(TextValidator)(() => ({
  width: "100%",
  marginBottom: "0px",
}));

const OpenIncidentTicketsReport = () => {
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

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [openForm, setOpenForm] = useState(false); // Manage form visibility
  const [detailOpen, setDetailOpen] = useState(false);
  const [openTicketData, setOpenTicketData] = useState([]);
  const [data, setData] = useState([]);

  const open = Boolean(anchorEl);
  const [filteredData, setFilteredData] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [loading, setLoading] = useState(false);
  // const sessionData = localStorage.getItem('token');
  const [totalRecords, setTotalRecords] = useState(0);
  const [tableLoading, setTableLoading] = useState(true);
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [fromDate, setFromDate] = useState(
    dayjs().startOf("year").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(dayjs().format("YYYY-MM-DD"));

  const [zone, setZone] = useState({ id: 10, code: "SCR" });
  const [zoneList, setZoneList] = useState({ id: 0, code: "All" });
  const [zoneId, setZoneId] = useState(null);

  const [division, setDivision] = useState({ id: 0, code: "All" });
  const [divisionList, setDivisionList] = useState({ id: 0, code: "All" });
  const [divisionId, setDivisionId] = useState(null);

  const [station, setStation] = useState(null);
  const [stationList, setStationList] = useState([]);
  const [stationId, setStationId] = useState(null);

  const [firm, setFirm] = useState({ id: 0, code: "All" });
  const [firmList, setFirmList] = useState([]);
  const [firmId, setFirmId] = useState(0);

  const [loco, setLoco] = useState({ id: 0, locoNo: "All" });
  const [locoList, setLocoList] = useState({ id: 0, locoNo: "All" });
  const [locoId, setLocoId] = useState(null);

  const [firmDisable, setFirmDisable] = useState(false);
  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);

  const [issueCategoryId, setIssueCategoryId] = useState(0);
  const [issueCategoryList, setIssueCategoryList] = useState([]);

  const [rootCauseCategoryId, setRootCauseCategoryId] = useState(0);
  const [rootCauseCategoryList, setRootCauseCategoryList] = useState([]);

  const [rootCauseSubCategoryId, setRootCauseSubCategoryId] = useState(0);
  const [rootCauseSubCategoryList, setRootCauseSubCategoryList] = useState([]);

  const serviceToken = JSON.parse(localStorage.getItem("token"));
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));

  var role_name = sessionData.role?.name;
  var user_id = sessionData.id;
  var division_id = sessionData.division?.id;
  var zone_id = sessionData.zone?.id;
  var firm_id = sessionData.firm?.id;

  const [searchParams] = useSearchParams();

  const allColumns = [
    { key: "zone", label: "Zone" },
    { key: "division", label: "Division" },
    { key: "ticketNo", label: "Ticket No" },
    { key: "issue", label: "Issue" },
    { key: "rootCause", label: "Failure Category" },
    { key: "subCategory", label: " Sub Category" },
    { key: "incidentsOccured", label: "Incidents Occured" },
    { key: "incidentDescription", label: "Incident Description" },
    // { key: "ticketDescription", label: "Ticket Description" },
    { key: "firstIncidentDate", label: "First Incident Date" },
    { key: "assignedTo", label: "Assigned To"},

  ];
  const [selectedColumns, setSelectedColumns] = useState(
    allColumns.map((col) => col.key) // all shown by default
  );

  const [openColumnFilter, setOpenColumnFilter] = useState(false);

  useEffect(() => {
    if (role_name === "ROLE_DIVISION") {
      setDivisionId(division_id);
      setZoneId(zone_id);
      setZoneDisable(true);
      setDivisionDisable(true);
    } else if (role_name === "ROLE_OEM") {
      setDivisionId(division_id);
      setZoneId(zone_id);
      setFirmId(firm_id);
      setFirmDisable(true);
      setZoneDisable(true);
      setDivisionDisable(true);
    } else if (role_name === "ROLE_ZONE") {
      setZoneId(zone_id);
      setZoneDisable(true);
    }

    loadDataOnlyOnce();
  }, []);

  const loadDataOnlyOnce = () => {
    getOpenIncidentData();
    fetchDivision();
    fetchStation();
    fetchLoco();
    fetchZone();
    fetchRootCauseCategory();
    fetchRootCauseSubCategory();
    fetchIssueCategory();
  };

  // Fetch data using Axios within useEffect
  const fetchRootCauseCategory = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/possibleRootCause/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setRootCauseCategoryList(response.data.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };
  // Fetch data using Axios within useEffect
  const fetchRootCauseSubCategory = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/rootCauseSubCategory/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setRootCauseSubCategoryList(response.data.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };


  useEffect(() => {
  const lowercasedSearchTerm = searchQuery.toLowerCase();
  const filtered = data.filter(item =>
    Object.values(item).some(
      value =>
        value &&
        value.toString().toLowerCase().includes(lowercasedSearchTerm)
    )
  );
  setFilteredData(filtered);
}, [searchQuery, data]);

  // Fetch data using Axios within useEffect
  const fetchIssueCategory = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/issueCategory/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setIssueCategoryList(response.data.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const handleClickOpen = () => {
    setDetailOpen(true);
  };

  const handleClose = () => {
    setDetailOpen(false);
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchFirms = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/firm/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setFirmList(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchFirms();
  }, []); // Empty dependency array to run effect only once when component mounts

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
        border-color: ${theme.palette.mode === "dark" ? grey[600] : grey[300]};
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
        border-color: ${theme.palette.mode === "dark" ? grey[600] : grey[300]};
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

  
  async function getOpenIncidentData() {
    try {
      setTableLoading(true);
      setLoading(true);

      axios
        .get("/report/getOpenTicketReport", {
          params: {
            zoneId: zoneId,
            divisionId: divisionId,
            firmId: firmId,
            issueCategoryId,
            rootCauseCategoryId,
            rootCauseSubCategoryId,
            page: page,
            size: rowsPerPage,
            searchQuery
          },
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          if (response.status === 200) {
            const response_data = response.data.data;
            setData(response_data.content);
            setFilteredData(response_data.content);
            setTableLoading(false);
            setLoading(false);
            setTotalRecords(response_data.page.totalElements);
          }
        })
        .catch((error) => {
          setTableLoading(false);
          setLoading(false);
          console.error("LocoRepeated API call failed:", error);
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getFilteredOpenIncidentData() {
   let paramRootCauseSubCategoryId = rootCauseSubCategoryId;

const rawParam = searchParams.get("rootCauseSubCategoryId");
if (rawParam && rawParam !== "undefined") {
  paramRootCauseSubCategoryId = parseInt(rawParam, 10);
  setRootCauseSubCategoryId(paramRootCauseSubCategoryId);
} else {
  paramRootCauseSubCategoryId = 0; 
  setRootCauseSubCategoryId(0);
}

    try {
      axios
        .get("/report/getOpenTicketReport", {
          params: {
            zoneId,
            divisionId,
            firmId,
            rootCauseSubCategoryId: paramRootCauseSubCategoryId,
            page,
            size: rowsPerPage,
            searchQuery: searchQuery
          },
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            console.log(
              "Open Ticket Incident Report API call successful:",
              response_data
            );
            setData(response_data.content);
            setFilteredData(response_data.content);
            setTableLoading(false);
            setLoading(false);
            setTotalRecords(response_data.page.totalElements);
          }
        })
        .catch((error) => {
          setTableLoading(false);
          setLoading(false);
          // Handle error
          console.error("Open Ticket Incident Report API call failed:", error);
          if (error.response) {
            console.error(
              "Open Ticket Incident Report Error data:",
              error.response.data
            );
            console.error(
              "Open Ticket Incident Report Error status:",
              error.response.status
            );
            console.error(
              "Open Ticket Incident Report Error headers:",
              error.response.headers
            );
          } else if (error.request) {
            console.error(
              "Open Ticket Incident Report No response received:",
              error.request
            );
          } else {
            console.error(
              "Open Ticket Incident Report Error message:",
              error.message
            );
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    // alert(searchParams);
    if (searchParams.get("rootCauseSubCategoryId")) {
      getFilteredOpenIncidentData();
    } else {
      getOpenIncidentData();
    }
  }, [page, rowsPerPage, searchQuery]);

  useEffect(() => {
    const OpenTicketChartData = async () => {
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear();

      const url = "/report/getStationRelatedAndLocoRelatedOpenTicket";
      try {
        const token = serviceToken;
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setOpenTicketData(response?.data?.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    OpenTicketChartData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    // setPage(0);
  };

  const handleFilterClick = () => {
    setIncidentFilter(true);
  };

  const handleDateFrom = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setFromDate(formattedDate);
  };

  const handleDateTo = (newDate) => {
    // Formatting the date to DD-MM-YYYY
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setToDate(formattedDate);
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const fetchAllPages = async () => {
    const allData = [];
    let currentPage = 0;
    let totalPages = 1;

    const url = `/report/getOpenTicketReport`;

    while (currentPage < totalPages) {
      const response = await axios.get(url, {
        params: {
          zoneId,
          divisionId,
          firmId,
          page: currentPage,
          size: 1000, // Fetch 1000 rows per page
          searchQuery: searchQuery
        },
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      const data = response?.data?.data?.content || [];
      allData.push(...data);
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
        index + 1, // S.No.
        item.zoneCode,
        item.divisionCode,
        item.ticketNo,
        item.issue?.name,
        item.rootCause?.name,
        item.rootCauseSubCategory?.name,
        item.incidentCount,
        item.ticketDescription,
        formatEpochDate(item.firstIncidentDate),
        item.assignTo,
      ]);

      const dataToExport = [
        // Include the table header data
        [
          "SNo",
          "Zone",
          "Division",
          "TicketNo",
          "Issue",
          "Failure Category",
          " Sub Category",
          "Incidents Occured",
          "Description",
          "First Incident Date",
          "Assigned To",
        ],
        ...tableData,
      ];

      const sessionData = JSON.parse(localStorage.getItem("sessionData"));
      const customer_name = sessionData.name;

      const ws = XLSX.utils.aoa_to_sheet(dataToExport);
      // const wb = XLSX.utils.book_new();
      // XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

      // XLSX.writeFile(wb, `${customer_name} - LOCO Based Repeated Incident Report ${date}.xlsx`);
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

      XLSX.writeFile(
        wb,
        `${customer_name} - Open Incident Ticket Report ${date}.xlsx`
      );
    } catch (error) {
      setExcelDownloadLoading(false);
      console.error("Error exporting data:", error);
    } finally {
      setExcelDownloadLoading(false);
    }
  };

  const handleFilterSubmit = async (event) => {
    setLoading(true);
    setTableLoading(true);
    setIncidentFilter(false);
    getOpenIncidentData();
    setPage(0);
  };

  const handleFilterClose = () => {
    setIncidentFilter(false);
  };

  const handleFromDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setFromDate(formattedDate);
    if (toDate && dayjs(newDate).isAfter(toDate)) {
      setToDate(null); // Reset To Date if it's before From Date
    }
  };

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DDTHH:mm");
    setToDate(formattedDate);
  };

  const handleDivisionChange = async (event, newValue) => {
    // console.log(newValue)
    if (newValue === null) {
      // Clear the selected value
      setDivision(null);
      setDivisionId(null);
    } else {
      setDivision({ id: 0, code: "ALL" });
      setDivision(newValue);
      setDivisionId(newValue.id);
    }
  };

  const handleIssueCategoryChange = async (event, newValue) => {
    if (newValue) {
      setIssueCategoryId(newValue?.id); // Update selected value
    } else {
      setIssueCategoryId(0); // Default to "All" if cleared
    }
  };

  const handleRootCauseCategoryChange = async (event, newValue) => {
    if (newValue) {
      setRootCauseCategoryId(newValue.id); // Update selected value
    } else {
      setRootCauseCategoryId(0); // Default to "All" if cleared
    }
  };

  const handleSubCategoryChange = async (event, newValue) => {
    if (newValue) {
      setRootCauseSubCategoryId(newValue?.id); // Update selected value
    } else {
      setRootCauseSubCategoryId(0); // Default to "All" if cleared
    }
  };

  const fetchDivision = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/division/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      // setDivisionList(response.data.data);
      setDivisionList([{ id: 0, code: "All" }, ...response?.data?.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const handleStationChange = async (event, newValue) => {
    // console.log(newValue)
    if (newValue === null) {
      // Clear the selected value
      setStation(null);
      setStationId(null);
    } else {
      setStation(newValue);
      setStationId(newValue.id);
    }
  };

  const fetchStation = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/station/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setStationList(response?.data?.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const handleLocoChange = async (event, newValue) => {
    // console.log(newValue)
    if (newValue === null) {
      // Clear the selected value
      setLoco(null);
      setLocoId(null);
    } else {
      setLoco({ id: 0, locoNo: "ALL" });
      setLoco(newValue);
      setLocoId(newValue.id);
    }
  };

  const fetchLoco = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/loco/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      // setLocoList(response.data.data);
      setLocoList([{ id: 0, locoNo: "All" }, ...response?.data?.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const handleZoneChange = async (event, newValue) => {
    // console.log(newValue)
    if (newValue === null) {
      // Clear the selected value
      setZone(null);
      setZoneId(null);
    } else {
      setZone({ id: 0, code: "ALL" });
      setZone(newValue);
      setZoneId(newValue?.id);
    }
  };

  const fetchZone = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/zone/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setZoneList([{ id: 0, code: "All" }, ...response?.data?.data]);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  return (
    <Container>
      <Grid container spacing={1}>
        {openTicketData?.map((item, index) => (
          <Grid item xs={12} sm={6} lg={6} key={index} mb={1}>
            <Card sx={{ px: 2, py: 2, height: "110%" }}>
              <OpenIncidentPieChart
  data={item}
  chartId={index}
  fromDate={fromDate}
  toDate={toDate}
/>

            </Card>
          </Grid>
        ))}
      </Grid>
      {/* <br /> */}

      <SimpleCard>
        {/* <Button variant='contained'>Open Ticket</Button> */}
        
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <h4>Open Incident Tickets Report</h4>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CloseDetailDialog />
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setOpenColumnFilter(true)}
            >
              Column Filter
            </Button>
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

            <Button
              color="warning"
              onClick={handleFilterClick}
              variant="outlined"
              startIcon={<FilterListIcon />}
              sx={{ textTransform: "none" }}
            >
              Filter
            </Button>

            <input
              type="search"
              className="form-control"
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearch}
              style={{ width: "200px", marginLeft: "10px" }}
            />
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
                      width="40"
                      sx={{ border: "1px solid black" }}
                    >
                      SNo
                    </TableCell>
                    {selectedColumns.includes("zone") && (
                      <TableCell
                        align="center"
                        width="60"
                        sx={{ border: "1px solid black" }}
                      >
                        Zone
                      </TableCell>
                    )}
                    {selectedColumns.includes("division") && (
                      <TableCell
                        align="center"
                        width="60"
                        sx={{ border: "1px solid black" }}
                      >
                        Division
                      </TableCell>
                    )}
                    {selectedColumns.includes("ticketNo") && (
                      <TableCell
                        align="center"
                        width="150"
                        sx={{ border: "1px solid black" }}
                      >
                        Ticket No
                      </TableCell>
                    )}
                     {selectedColumns.includes("issue") && (
                      <TableCell
                        align="center"
                        width="150"
                        sx={{ border: "1px solid black" }}
                      >
                        Issue
                      </TableCell>
                    )}
                    {selectedColumns.includes("rootCause") && (
                      <TableCell
                        align="center"
                        width="180"
                        sx={{ border: "1px solid black" }}
                      >
                        Failure Category
                      </TableCell>
                    )}
                    {selectedColumns.includes("rootCause") && (
                      <TableCell
                        align="center"
                        width="160"
                        sx={{ border: "1px solid black" }}
                      >
                         Sub Category
                      </TableCell>
                    )}
                     {selectedColumns.includes("incidentsOccured") && (
                      <TableCell
                        align="center"
                        width="110"
                        sx={{ border: "1px solid black" }}
                      >
                        Incidents Occured
                      </TableCell>
                    )}
                   {selectedColumns.includes("incidentDescription") && (
                      <TableCell
                        align="center"
                        width="700"
                        sx={{ border: "1px solid black" }}
                      >
                        Incident Description
                      </TableCell>
                    )}
                    {selectedColumns.includes("ticketDescription") && (
                      <TableCell
                        align="center"
                        width="700"
                        sx={{ border: "1px solid black" }}
                      >
                        Ticket Description
                      </TableCell>
                    )}
                    {selectedColumns.includes("firstIncidentDate") && (
                      <TableCell
                        align="center"
                        width="120"
                        sx={{ border: "1px solid black" }}
                      >
                        First Incident Date
                      </TableCell>
                    )}
                    {selectedColumns.includes("assignedTo") && (
                      <TableCell
                        align="center"
                        width="120"
                        sx={{ border: "1px solid black" }}
                      >
                        Assigned To
                      </TableCell>
                    )}
                    {/* <TableCell align="center" width="100" sx={{ border: '1px solid black' }}>Days Pending</TableCell>
                    <TableCell align="center" width="100" sx={{ border: '1px solid black' }}>Target Date</TableCell> */}
                  </TableRow>
                </TableHead>
                <TableBody height="auto" width="100%">
                  {tableLoading ? (
                    <TableRow>
                      <TableCell colSpan={11} align="center">
                        <CircularProgress />
                      </TableCell>
                    </TableRow>
                  ) : filteredData && filteredData.length > 0 ? (
                    filteredData.map((row, index) => {
                      // Add logic to determine if the row should be red
                      const isRowRed = row.daysPending > 10; // Condition for marking row red

                      return (
                        <TableRow key={index}>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid black" }}
                          >
                            {index + 1 + page * rowsPerPage}
                          </TableCell>
                          {selectedColumns.includes("zone") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.zoneCode}
                            </TableCell>
                          )}

                          {selectedColumns.includes("division") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.divisionCode}
                            </TableCell>
                          )}
                          {selectedColumns.includes("ticketNo") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.ticketNo ? (
                                <Small
                                  bgcolor={
                                    isRowRed
                                      ? bgError // Red for rows marked as red
                                      : bgPrimary // Default background color
                                  }
                                  sx={{ fontSize: "13px" }}
                                >
                                  {row.ticketNo}
                                </Small>
                              ) : (
                                ""
                              )}
                            </TableCell>
                          )}
                          {selectedColumns.includes("issue") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                             {row.issue?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes("rootCause") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                             {row.rootCause?.name}
                            </TableCell>
                          )}
                          {selectedColumns.includes("subCategory") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                             {row.rootCauseSubCategory?.name}
                            </TableCell>
                          )}
                          {selectedColumns.includes("incidentsOccured") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.incidentCount}
                            </TableCell>
                          )}
                          {selectedColumns.includes("incidentDescription") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.incidentDescription}
                            </TableCell>
                          )}
                          {/* {selectedColumns.includes("ticketDescription") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.ticketDescription}
                            </TableCell>
                          )} */}
                          {selectedColumns.includes("firstIncidentDate") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {formatEpochDate(row.firstIncidentDate)}
                            </TableCell>
                          )}
                          {selectedColumns.includes("assignedTo") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid black" }}
                            >
                              {row.assignTo}
                            </TableCell>
                          )}
                          
                          
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell
                        align="center"
                        sx={{ border: "1px solid black" }}
                        colSpan={11}
                      >
                        No Data Available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </StyledTable>
            </TableContainer>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "10px",
          }}
        >
          <CustomTablePagination
            rowsPerPageOptions={[7, 25, 50, 100]}
            colSpan={3}
            count={totalRecords}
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
      </SimpleCard>

      {/* filter column dailog */}

      <Dialog
        open={openColumnFilter}
        onClose={() => setOpenColumnFilter(false)}
      >
        <DialogTitle>Select Columns to Display</DialogTitle>
        <DialogContent>
          <FormGroup>
            {allColumns.map((col) => (
              <FormControlLabel
                key={col.key}
                control={
                  <Checkbox
                    checked={selectedColumns.includes(col.key)}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setSelectedColumns((prev) =>
                        checked
                          ? [...prev, col.key]
                          : prev.filter((key) => key !== col.key)
                      );
                    }}
                  />
                }
                label={col.label}
              />
            ))}
          </FormGroup>
        </DialogContent>
      </Dialog>

      <Dialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={detailOpen}
        maxWidth="md"
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          Open Incident Ticket Summary
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <Paper
            sx={{
              padding: "5px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: 2,
              boxShadow: 2,
              mb: 1,
            }}
          >
            <Table style={{ width: "100%" }}>
              <TableRow>
                <TableCell style={{ borderBottom: "none" }}>
                  Zone <strong>SCR</strong>
                </TableCell>
                <TableCell style={{ borderBottom: "none" }}>
                  Division : <strong>HYB</strong>
                </TableCell>
                <TableCell style={{ borderBottom: "none" }}>
                  Ticket No: <strong>HYB/24/12/9/2</strong>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell style={{ borderBottom: "none" }}>
                  Incident Occured <strong>1</strong>
                </TableCell>
                <TableCell style={{ borderBottom: "none" }}>
                  Ticket Description :{" "}
                  <strong>
                    SC communication again established after reading J-Tag
                  </strong>
                </TableCell>
                <TableCell style={{ borderBottom: "none" }}>
                  First Incident Date: <strong>09-12-2024</strong>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell style={{ borderBottom: "none" }}>
                  Assigned To <strong>Medha</strong>
                </TableCell>
                <TableCell style={{ borderBottom: "none" }}>
                  Days Pending : <strong>17</strong>
                </TableCell>
                <TableCell style={{ borderBottom: "none" }}>
                  Target Date: <strong>09-12-2024</strong>
                </TableCell>
              </TableRow>
            </Table>
          </Paper>
          <Typography
            id="transition-modal-title"
            variant="h5"
            component="h2"
            sx={{ marginBottom: "10px" }}
          >
            Open Incident Ticket Tracker
          </Typography>
          <div class="row">
            <div class="col-xl-12 mb-4 mb-xl-0">
              <ul class="timeline timeline-dashed mt-3 bill_timeline">
                <li class="timeline-item timeline-item-primary mb-4">
                  <span class="timeline-point timeline-point-primary"></span>
                  <div class="timeline-event">
                    <div class="timeline-header mb-3">
                      {/* <h6 class="mb-0">{formatDateTime(item?.createdDateTime)}</h6> */}
                      <h6 class="mb-0">04/12/2024 05:19 PM</h6>
                      <small class="text-muted"></small>
                    </div>
                    <div class="d-flex justify-content-between flex-wrap mb-2">
                      <div>
                        <>
                          <span> By</span>
                          <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                        </>
                        <span style={{ fontWeight: "bold" }}>
                          {/* {item?.user?.name} ({item?.user?.designation?.name}) */}
                          Medha
                        </span>
                      </div>
                      <div>
                        <span class="text-muted"></span>
                      </div>
                    </div>
                  </div>
                </li>

                <li class="timeline-end-indicator">
                  <i class="fa-regular fa-circle-check"></i>
                </li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={incidentFilter}
        aria-labelledby="form-dialog-title"
        maxWidth="md"
      >
        <Box py="0px" />

        <DialogContent>
          <ValidatorForm
            onSubmit={handleFilterSubmit}
            onClose={handleFilterClose}
            onError={() => null}
          >
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="zone-autocomplete"
                      options={zoneList}
                      getOptionLabel={(option) => option?.code}
                      value={zone || null} // Ensure division is not undefined
                      onChange={handleZoneChange}
                      disabled={zoneDisable}
                      renderInput={(params) => (
                        <TextField_6
                          {...params}
                          label="Select Zone"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="division-autocomplete"
                      options={divisionList}
                      getOptionLabel={(option) => option?.code}
                      value={division || null} // Ensure division is not undefined
                      onChange={handleDivisionChange}
                      disabled={divisionDisable}
                      renderInput={(params) => (
                        <TextField_6
                          {...params}
                          label="Select Division"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="firm-label">Select OEM</InputLabel>
                      <Select
                        labelId="firm-label"
                        id="firmId"
                        value={firmId}
                        onChange={(e) => setFirmId(e.target.value)}
                        label="Select OEM"
                        fullWidth
                        disabled={firmDisable}
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {firmList.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="issueCategory-autocomplete"
                      options={[{ id: 0, name: "All" }, ...issueCategoryList]}
                      getOptionLabel={(option) => option?.name}
                      //value={rootCauseSubCategoryId || null}
                      value={
                        [{ id: 0, name: "All" }, ...issueCategoryList].find(
                          (item) => item.id === parseInt(issueCategoryId, 10)
                        ) || null
                      } // Match the selected value or default to null
                      onChange={handleIssueCategoryChange}
                      renderInput={(params) => (
                        <TextField_6
                          {...params}
                          label="Select Category"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="rootCauseCategory-autocomplete"
                      options={[
                        { id: 0, name: "All" },
                        ...rootCauseCategoryList,
                      ]}
                      getOptionLabel={(option) => option.name}
                      //value={rootCauseSubCategoryId || null}
                      value={
                        [{ id: 0, name: "All" }, ...rootCauseCategoryList].find(
                          (item) =>
                            item.id === parseInt(rootCauseCategoryId, 10)
                        ) || null
                      } // Match the selected value or default to null
                      onChange={handleRootCauseCategoryChange}
                      renderInput={(params) => (
                        <TextField_6
                          {...params}
                          label="Select Failure Category"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item lg={6}>
                    <Autocomplete
                      id="rootCauseSubCategory-autocomplete"
                      options={[
                        { id: 0, name: "All" },
                        ...rootCauseSubCategoryList,
                      ]}
                      getOptionLabel={(option) => option.name}
                      //value={rootCauseSubCategoryId || null}
                      value={
                        [
                          { id: 0, name: "All" },
                          ...rootCauseSubCategoryList,
                        ].find(
                          (item) =>
                            item.id === parseInt(rootCauseSubCategoryId, 10)
                        ) || null
                      } // Match the selected value or default to null
                      onChange={handleSubCategoryChange}
                      renderInput={(params) => (
                        <TextField_6
                          {...params}
                          label="Select Failure Sub Category"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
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
                      <LoadingButton
                        color="primary"
                        variant="contained"
                        type="submit"
                        loading={loading}
                      >
                        <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                          Submit
                        </Span>
                      </LoadingButton>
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

export default OpenIncidentTicketsReport;
