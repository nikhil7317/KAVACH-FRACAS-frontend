import {
  Box,
  Tooltip,
  Icon,
  IconButton,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableContainer,
  Paper,
  TableRow,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Stack,
  Fab,
  CircularProgress,
  Autocomplete,
  useTheme,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Tab,
  Divider,
} from "@mui/material";
import dayjs from "dayjs";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import Swal from "sweetalert2";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import html2pdf from "html2pdf.js";
import DownloadIcon from "@mui/icons-material/Download";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Backdrop from "@mui/material/Backdrop";
import Fade from "@mui/material/Fade";

import TimelineIcon from "@mui/icons-material/Timeline";
import FilterListIcon from "@mui/icons-material/FilterList";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import NextPlanIcon from "@mui/icons-material/NextPlan";
import RedoIcon from "@mui/icons-material/Redo";
import { Span } from "app/components/Typography";
import { useState, useEffect, useCallback } from "react";
// import CustomerForm from './CustomerForm';
// import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from "axios.js";
import { format, sub } from "date-fns"; // Import date-fns for date formatting
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
// import dayjs from 'dayjs';
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import * as React from "react";
import { useRef } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import XLSX from "xlsx";
import "./style.css";
import CMSABNForm from "./CMSABNForm";
import { tr } from "date-fns/locale";
import useLoading from "app/utils/useLoading";
import { LoadingButton } from "@mui/lab";
import e from "cors";
import { useSearchParams } from "react-router-dom";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import RootCauseSubCategoryList from "app/RootCauseSubCategory/RootCauseSubCategoryList";
dayjs.extend(utc);
dayjs.extend(timezone);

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
    // fontSize: '14px'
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

const TextField_6 = styled(TextValidator)(() => ({
  width: "100%",
  marginBottom: "0px",
}));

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

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  bgcolor: "background.paper",
  borderRadius: "8px",
  boxShadow: 24,
  p: 4,
};

// InfoRow component for displaying label-value pairs in the details dialog
const InfoRow = ({ label, value }) => (
  <Grid item xs={12} sm={6} md={4}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body1" fontWeight="600" color="text.primary">
      {value || "—"}
    </Typography>
  </Grid>
);

// DescriptionRow component for displaying label-value pairs in the description & remarks section
const DescriptionRow = ({ label, value }) => (
  <Grid item xs={12}>
    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
      {label}
    </Typography>
    <Typography
      variant="body1"
      fontWeight={500}
      sx={{
        wordBreak: "break-word",
        whiteSpace: "pre-wrap",
        color: "text.primary",
        maxWidth: "100%",
        backgroundColor: "#f5f5f5",
        padding: 1,
        borderRadius: 1,
      }}
    >
      {value || "—"}
    </Typography>
  </Grid>
);

const CMSABNTable = (props) => {
  const { palette } = useTheme();

  const { loading, startLoading, stopLoading } = useLoading();
  const [addBtnEnable, setAddBtnEnable] = useState(true);
  const [locoId, setLocoId] = useState(0);
  const [subHead, setSubHead] = useState("All");

  //Pagination Variables
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [rootCauseCategory, setRootCauseCategory] = useState(0);
  const [divisions, setDivisions] = useState([]);
  const [zones, setZones] = useState([]);
  const [locolist, setlocolist] = useState([]);
  const [stationId, setStationId] = useState(0);
  const [divisionId, setDivisionId] = useState(0);
  const [zoneId, setZoneId] = useState(0);
  const [zoneDisable, setZoneDisable] = useState(false);
  const [stations, setStations] = useState([]);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const [ticketStatus, setTicketStatus] = useState("All");
  const [possibleRootCause1, settpossibleRootCause1] = useState([]);
  const currentDate = dayjs();
  const startingDate = dayjs("2024-09-01");
  const printRef = useRef();
  const firstDayOfMonth = currentDate.startOf("month");

  //const [fromDate, setFromDate] = useState(startingDate); // Default to the 1st of the current month
  //To Do
  // const [fromDate, setFromDate] = useState(dayjs().startOf('month').hour(0).minute(0).second(0));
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
     // return '2024-09-01';
   });
  const [toDate, setToDate] = useState(dayjs().format("YYYY-MM-DD"));// Default to the current date and time
  const [abnType, setAbnType] = useState("All");
  const [stcasLtcas, setStcasLtcas] = useState("All");
  // const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [status, setStatus] = useState("All");
  const [currentRemarks, setCurrentRemarks] = useState([]);

  const [openDialog, setOpenDialog] = useState(false);
  const [failedRows, setFailedRows] = useState(null);
  const [failedRowCount, setFailedRowCount] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [loadingUpload, setLoading] = useState(false);
  const [searchParams] = useSearchParams();

    const [cmsRemark, setCMSRemark] = useState("");
      const [open1, setOpen1] = useState(false);
        const [remarkincident, setRemarkIncident] = useState("");
         const [reloadChild, setReloadChild] = useState(false);

  const allColumns = [
    { key: "abnId", label: "ABN.ID" },
    // { key: "abnType", label: "ABN.TYPE" },
    { key: "subhead", label: "SUBHEAD" },
    { key: "reportStn", label: "REPORTSTTN" },
    { key: "from", label: "FROM" },
    { key: "to", label: "TO" },
    { key: "cliId", label: "CREW/CLIID" },
    { key: "cliName", label: "CREW/CLINAME" },
    { key: "desig", label: "DESIG" },
    { key: "abnDateTime", label: "ABNDATETIME" },
    { key: "fromKm", label: "From KM" },
    { key: "toKm", label: "TO KM" },
    // { key: "status", label: "STATUS" },
    // { key: "filledBy", label: "FILLEDBY" },
    { key: "loco", label: "LOCO" },
    { key: "train", label: "TRAIN" },
    // // { key: "smsTo", label: "SMSTO LP" },
    // { key: "frwdByLoc", label: "FrwdByLoc" },
    // { key: "frwdByUser", label: "FrwdByUser" },
    // { key: "frwdDateTime", label: "FrwdDateTime" },
    // { key: "frwdByAuth", label: "FrwdByAuth" },
    { key: "div", label: "Div" },
    // { key: "remStts", label: "RemStts" },
    { key: "detail", label: "Detail" },
    // { key: "closingRemarks", label: "Closing Remarks" },
    // { key: "forwardingRemarks", label: "Forwarding Remarks" },
    { key: "appRemarks", label: "Initial Closure Remarks" },
    { key: "appRemarksDate", label: "Initial Closure Remark DateTime" },
    { key: "finalRemarks", label: "Final Closure Remarks" },
    { key: "finalRemarksDate", label: "Final Closure Remark DateTime" },
    { key: "reportingDate", label: "Reporting Date" },
    { key: "action", label: "Action" },
  ];
  const [selectedColumns, setSelectedColumns] = useState(
    allColumns.map((col) => col.key) // all shown by default
  );

  const [openColumnFilter, setOpenColumnFilter] = useState(false);

  const handleActionClick = (row) => {
    setSelectedRow(row);
    setDialogOpen(true);
  };

  const handleEdtBtnClick = (incident) => {
    setCMSAbnToEdit(incident);
    setButtonFormState(true);
    // setReloadChild(false);
    setIncidentFormTitle("Update CMS ABN");
  };

   const handleOpenIncident = (id) => {
    var ticketId = id;
    setCMSRemark(id);
    setOpen1(true);
  };

  const handleDeleteBtnClick = (row) => {
    const incidentId = row;

    // Show confirmation dialog
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        // Proceed with API call if confirmed
        axios
          .delete(`/cmsAbn/${incidentId}`, {
            headers: {
              Authorization: `Bearer ${serviceToken}`,
              "Content-Type": "application/json",
            },
          })
          .then((response) => {
            if (response.status === 200) {
              Swal.fire("Deleted!", "Your record has been deleted.", "success");
              setFilteredData((prevData) =>
                prevData.filter((item) => item.id !== incidentId)
              );
            } else {
              Swal.fire(
                "Error!",
                "There was a problem deleting the record.",
                "error"
              );
            }
          })
          .catch((error) => {
            Swal.fire(
              "Error!",
              "Failed to delete. Please try again later.",
              "error"
            );
            console.error(error);
          });
      } else {
        Swal.fire("Cancelled", "Your record is safe :)", "info");
      }
    });
  };

   const handleTicketRemarkSubmit = async () => {
  const data = {
    id: cmsRemark,
    appRemarks: remarkincident,
  };

  try {
    const token = serviceToken;
    const response = await axios.post(
      "/cmsAbn/addCMSAbnRemark",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const responseVar = response.data;

    if (responseVar.status === 200) {
      setOpen1(false);
      setCMSRemark("");
      setRemarkIncident("");

      Swal.fire("Remarks Added!", "Your remarks have been added.", "success");

      setFilteredData((prevData) =>
        prevData.map((item) =>
          item.id === cmsRemark
            ? { ...item, appRemarks: remarkincident }
            : item
        )
      );

      setReloadChild(true);
    } else {
      Swal.fire("Failed!", "Something Went Wrong.", "error");
    }
  } catch (error) {
    if (error.response) {
      Swal.fire("Error!", error.response.data.message, "error");
    } else {
      Swal.fire("Error!", "An unexpected error occurred.", "error");
    }
  }
};


 const handleRemarkChange = (event) => {
    setRemarkIncident(event.target.value);
  };

   const handleCloseIncident = () => {
    setOpen1(false);
  };

   

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("excelSheet", file);

    setLoading(true);
    try {
      const token = serviceToken;

      const response = await axios.post("/cmsAbn/import/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = response.data;

      if (result.status === 200) {
        const { data } = result;
        const { rowInserted, rowFailed, failedRows } = data;

        if (rowInserted > 0) {
          setTableData((prevData) => [...prevData, ...(data.content || [])]);
        }

        if (rowFailed > 0) {
          setFailedRows(failedRows);
          setFailedRowCount(rowFailed);
          setOpenDialog(true);
        }
        await fetchloco();
      } else {
        alert("Failed to upload file.");
      }
    } catch (error) {
      console.error("Upload failed:", error.response?.data || error);
      alert(
        `Upload failed: ${error.response?.data?.message || "Unknown error"}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
    // getFilteredIncidents();
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
  };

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

  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  var role_name = sessionData.role.name;
  const [buttonFormState, setButtonFormState] = useState(false);
  const [tableReload, setTableReload] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [cmsAbnToEdit, setCMSAbnToEdit] = useState(null);
  const [incidentFormTitle, setIncidentFormTitle] = useState(
    "Add New CMS Abnormality"
  );
  

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedRow(null);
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

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const serviceToken = JSON.parse(localStorage.getItem("token"));

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setTableReload(data.table);
     const table_reload = data.table;
    if (table_reload) {
      getFilteredIncidents();
    }
  };

  const handleFromDateChange = (newDate) => {
      const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
      setFromDate(formattedDate);
  
      // Optional: Reset toDate if it's earlier than the new fromDate
      if (toDate && dayjs(toDate).isBefore(dayjs(formattedDate))) {
        setToDate(null);
      }
    };

   const handleToDateChange = (newDate) => {
      const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
      setToDate(formattedDate);
    };  

  const handleButtonClick = () => {
    setIncidentFormTitle("Add CMSABN");
    setCMSAbnToEdit(null);
    setButtonFormState(true);
    setReloadChild(false);
  };

  // Call getFilteredIncidents only once after the page is loaded (on component mount)
  useEffect(() => {
    var dt = tableReload;
    if (tableReload) {
      getFilteredIncidents();
    }
  }, [tableReload]); // Empty array ensures the effect runs only once on mount

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchpossibleRootCause = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/possibleRootCause/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        settpossibleRootCause1(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchpossibleRootCause();
  }, []);

  // Define fetchloco so it can be used elsewhere
  const fetchloco = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/loco/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setlocolist(response.data.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  useEffect(() => {

    fetchloco();
  }, []); 
  const locoOptions = [{ id: 0, locoNo: "All" }, ...locolist];

  useEffect(() => {
    const fetchDivision = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/division/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        setDivisions(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchDivision();
  }, []); 

  useEffect(() => {
    const fetchZone = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/zone/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        setZones(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchZone();
  }, []); 

  useEffect(() => {
    const fetchDivisionByZone = async () => {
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
        setDivisions(response.data.data);
        setStationId(0); // Reset stationId when zoneId changes
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    fetchDivisionByZone();

    const fetchStationByZone = async () => {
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

        setStations(response.data.data);

        // setDivisionId(0); // Reset divisionId when zoneId changes 
        setStationId(0); // Reset stationId when zoneId changes
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    fetchStationByZone();
  }, [zoneId]);

  useEffect(() => {
    const fetchDivisionAndStations = async () => {
      try {
        const stationsResponse = await axios.get(
          `/station/getAllStationsByDivision/${divisionId}`,
          {
            headers: {
              Authorization: `Bearer ${serviceToken}`,
              "Content-Type": "application/json",
            },
          }
        );
        setStations(stationsResponse.data.data);

        setStationId(0); // Reset stationId when divisionId changes
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    fetchDivisionAndStations();
  }, [divisionId]);

  const fetchStation = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/station/`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setStations(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  useEffect(() => {
    fetchStation();
  }, []);

  const handleStatusChange = (event) => {
    setTicketStatus(event.target.value);
  };



  const formatDateFromEpochMillis = (epochMillis) => {
    if (!epochMillis) {
      return "";
    }

    const date = new Date(epochMillis);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const formatDateTime = (dateTime) => {
    return dayjs(dateTime).format("DD/MM/YYYY hh:mm A");
  };
  const handleFilterClick = () => {
    // setShowFilterCard(!showFilterCard);
    setIncidentFilter(true);
  };

  

  const handleFilterClose = () => {
    // setShowFilterCard(!showFilterCard);
    setIncidentFilter(false);
  };

  const getFilteredIncidents = async () => {
    setIsLoading(true);

     const filters = {
      zoneId,
      divisionId,
      stationId,
      fromDate,
      toDate,
      locoId,
      subHead,
      status,
      stcasLtcas,
      abnType,
      page: page,
      size: rowsPerPage,
      searchQuery,
    };

    try {
      // Call the API with filters

      const response = await axios.get("/cmsAbn/getFilteredCMSAbns", {
        params: {
          ...filters,    
        },
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });
      console.log("response : ", response);
      // Handle response
      setFilteredData(response?.data?.data?.content || []);
      setData(response?.data?.data?.content || [])
      const pageData = response?.data?.data?.page;
      setTotalElements(pageData.totalElements || 0);
      setTotalPages(pageData.totalPages || 0);
      setIncidentFilter(false);
    } catch (error) {
      console.error("Error fetching filtered incidents 1:", error.message);
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  // Handle form submission
  const handleFilterSubmit = async (event) => {
    event.preventDefault();
    getFilteredIncidents();
    setPage(0);
  };

  useEffect(() => {
    if (
      searchParams &&
      (searchParams.get("zoneId") ||
        searchParams.get("divisionId") ||
        searchParams.get("stationId"))
    ) {
      getFilteredIncidentsFromOutside();
    } else {
      getFilteredIncidents(); // Load full data
    }
  }, [page, rowsPerPage, searchQuery]);

  const getFilteredIncidentsFromOutside = async () => {
    var status1 = ticketStatus;
    {
      const cardName = searchParams.get("cardName") || ticketStatus;
      // alert(cardName);

      if (cardName === "total_abns") {
        status1 = ticketStatus;
      } else {
        status1 = cardName;
      }

      setTicketStatus(status1);
    }

    var paramFromDate = fromDate;
    let isoStringFrom;
   {
         paramFromDate = searchParams.get("fromDate") || fromDate;
         if (paramFromDate) {
           const [dayFrom, monthFrom, yearFrom] = paramFromDate.split("-");
           const dateObjectFrom = new Date(
             Date.UTC(yearFrom, monthFrom - 1, dayFrom)
           );
           isoStringFrom = dateObjectFrom.toISOString();
           const formattedDateFrom = dayjs(dateObjectFrom).format("YYYY-MM-DD");
           setFromDate(formattedDateFrom);
         }
       }

    var paramToDate = toDate;
    let isoStringTo;
    {
          paramToDate = searchParams.get("toDate") || toDate;
          if (paramToDate) {
            const [dayTo, monthTo, yearTo] = paramToDate.split("-");
            const dateObjectTo = new Date(Date.UTC(yearTo, monthTo - 1, dayTo));
            isoStringTo = dateObjectTo.toISOString();
            const formattedDateTo = dayjs(dateObjectTo).format("YYYY-MM-DD");
            setToDate(formattedDateTo);
          }
        }

    var paramStationId = stationId;
    {
      paramStationId = searchParams.get("stationId") || 0;
      if (paramStationId) {
        setStationId(paramStationId);
      }
    }

    var paramLocoId = locoId;
    {
      paramLocoId = searchParams.get("locoId") || 0;
      if (paramLocoId) {
        setLocoId(paramLocoId);
      }
    }

    var paramRootCauseCategory = rootCauseCategory;
    {
      paramRootCauseCategory = searchParams.get("rootCauseCategory") || 0;
      if (paramRootCauseCategory) {
        setRootCauseCategory(paramRootCauseCategory);
      }
    }

    var paramDivisionId = divisionId;
    {
      paramDivisionId = searchParams.get("divisionId") || 0;
      if (paramDivisionId) {
        setDivisionId(paramDivisionId);
      }
    }

    setIsLoading(true); 

    const filters = {
      zoneId,
      divisionId: paramDivisionId,
      stationId: paramStationId,
      fromDate: isoStringFrom,
      toDate: isoStringTo,
      locoId: paramLocoId,
      subHead,
      status,
      abnType,
      stcasLtcas,
      rootCauseCategory: paramRootCauseCategory,
      page: page,
      size: rowsPerPage,
      searchQuery,
    };

    try {
      // Call the API with filters

      const response = await axios.get("/cmsAbn/getFilteredCMSAbns", {
        params: {
          ...filters,
        },
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      // Handle response
      setFilteredData(response?.data?.data?.content || []);
      setData(response?.data?.data?.content || [])
      const pageData = response?.data?.data?.page;
      setTotalElements(pageData.totalElements || 0);
      setTotalPages(pageData.totalPages || 0);
      setIncidentFilter(false);
    } catch (error) {
      console.error("Error fetching filtered incidents 2:", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAllPages = async () => {
    const allData = [];
    let currentPage = 0;
    let totalPages = 1;

    const url = `/cmsAbn/getFilteredCMSAbns`;

    while (currentPage < totalPages) {
      try {
        const response = await axios.get(url, {
          params:{
            zoneId,
      divisionId,
      stationId,
      fromDate,
      toDate,
      locoId,
      subHead,
      status,
      stcasLtcas,
      abnType,
      page: page,
      size: rowsPerPage,
            searchQuery: searchQuery
          

          },
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        });

        const data = response?.data?.data?.content || [];
        allData.push(...data);

        totalPages = response?.data?.data?.page?.totalPages || 1;
        currentPage += 1; // Move to the next page
      } catch (error) {
        console.error("Error fetching data:", error);
        break; // Exit the loop if an error occurs
      }
    }

    return allData;
  };

  const handleDownload = () => {
    setIsDownloading(true);

    setTimeout(() => {
      const element = printRef.current;
      const opt = {
        margin: 0.5,
        filename: `CMSSummary_${
          selectedRow?.incidentTag || "CMSabnormalities_Details"
        }.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      };

      html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
          setIsDownloading(false);
        });
    }, 0); // slight delay ensures re-render without buttons
  };

  const exportToExcel = async () => {
    setExcelDownloadLoading(true);

    try {
      // debugger;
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
      console.log("All data", allData);

      const tableData = allData.map((item, index) => [
        item?.abnId,
        item?.abnType,
        item?.subHead,
        item?.faultyStation?.code,
        item?.fromStation?.code,
        item?.toStation?.code,
        item?.cliId,
        item?.cliName,
        item?.cliDesig,
        formatDateFromEpochMillis(item?.abnDateTime),
        item?.fromKm,
        item?.toKm,
        item?.status,
        item?.filledBy,
        item?.loco?.locoNo,
        item?.train,
        item?.smsToLp,
        item?.frwdByLoc,
        item?.frwdByUser,
        formatDateFromEpochMillis(item?.frwdDateTime),
        item?.frwdByAuth,
        item?.division?.code,
        item?.remStts,
        item?.description,
        item?.initialClosingRemark,
        item?.fwrdRemarks,
        item?.appRemarks,
        formatDateFromEpochMillis(item?.appRmrkDateTime),
        formatDateFromEpochMillis(item?.rprtDateTime),
      ]);
      const dataToExport = [
        // Include the table header data
        [
          "ABN.ID",
          // "ABN.TYPE",
          "SUBHEAD",
          "REPORTSTTN",
          "FROM",
          "TO",
          "CREW/CLIID",
          "CREW/CLINAME",
          "DESIG",
          "ABN Date Time",
          "From KM",
          "To KM",
          // "STATUS",
          // "FILLEDBY",
          "LOCO",
          "TRAIN",
          // "SMSTO LP",
          // "FrwdByLoc",
          // "FrwdByUser",
          // "FrwdDateTime",
          // "FrwdByAuth",
          "Div",
          // "RemStts",
          "Detail",
          "Initial Closure Remarks",
          "Initial Closure Remark DateTime",
          "Final Closure Remarks",
          "Final Closure Remark DateTime",
          "Reporting Date",
        ],
        ...tableData,
      ];

      const sessionData = JSON.parse(localStorage.getItem("sessionData"));
      const customer_name = sessionData.name;

      const ws = XLSX.utils.aoa_to_sheet(dataToExport);

      //Styling

      const LONG_TEXT_COLUMNS = [22, 23, 24, 25, 26];

      const columnWidths = dataToExport[0].map((_, colIndex) => {
        const maxLen = Math.max(
          ...dataToExport.map((row) =>
            row[colIndex] ? row[colIndex].toString().length : 0
          )
        );
        const wch = Math.min(
          maxLen + 2,
          LONG_TEXT_COLUMNS.includes(colIndex) ? 40 : 30
        );
        return { wch };
      });
      ws["!cols"] = columnWidths;

      const range = XLSX.utils.decode_range(ws["!ref"]);

      for (let R = range.s.r; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
          if (!ws[cellAddress]) continue;

          // Header row: bold + center
          if (R === 0) {
            ws[cellAddress].s = {
              font: { bold: true },
              alignment: {
                horizontal: "center",
                vertical: "center",
                wrapText: true,
              },
            };
          } else {
            // Wrap text for long text columns
            ws[cellAddress].s = {
              alignment: {
                wrapText: LONG_TEXT_COLUMNS.includes(C),
                vertical: "top",
              },
            };
          }
        }
      }

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

      XLSX.writeFile(wb, `${customer_name} - CMS ABN List ${date}.xlsx`);
    } catch (error) {
      setExcelDownloadLoading(false);
      console.error("Error exporting data:", error);
    } finally {
      setExcelDownloadLoading(false);
    }
  };
  // Helper function to format date and time from epoch

  return (
    <>
      <Box>
        <CMSABNForm
          buttonFormState={buttonFormState}
          func={pull_data}
          incident={cmsAbnToEdit}
          title={incidentFormTitle}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            width: "100%",
            mb: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 1,
            }}
          >
            {addBtnEnable && (
                          <Tooltip title="Add CMSABN Report" arrow>
                            <Fab
                              size="small"
                              color="secondary"
                              aria-label="Add"
                              className="button"
                              onClick={handleButtonClick}
                              sx={{ padding: 0, minWidth: "auto", mx: 0.5 }}
                            >
                              <Icon>add</Icon>
                            </Fab>
                          </Tooltip>
                        )}
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setOpenColumnFilter(true)}
            >
              Column Filter
            </Button>
            {/* Upload Excel */}
            <Button
              color="primary"
              component="label"
              variant="outlined"
              startIcon={<Icon>upload_file</Icon>}
              sx={{ textTransform: "none" }}
            >
              Upload
              <input
                type="file"
                hidden
                accept=".xlsx,.xls"
                onChange={handleFileUpload}
              />
            </Button>

            {/* Export to Excel */}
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

            {/* Filter Button */}
            <Button
              color="warning"
              onClick={handleFilterClick}
              variant="outlined"
              startIcon={<FilterListIcon />}
              sx={{ textTransform: "none" }}
            >
              Filter
            </Button>

            {/* Search Input */}
            <input
              type="search"
              className="form-control"
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearch}
              style={{ width: "200px", marginLeft: "8px", height: "36px" }}
            />
          </Box>
        </Box>
      </Box>

      {/* filter column dailog */}

      <Dialog
        open={openColumnFilter}
        onClose={() => setOpenColumnFilter(false)}
        sx={{ "& .MuiDialog-paper": { width: 300 } }}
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

      {/* file upload dialog */}

      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        fullWidth
        maxWidth="lg"
      >
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
          Failed Records
        </DialogTitle>

        <DialogContent dividers>
          <Typography variant="subtitle1" gutterBottom>
            Total Failed Rows: <strong>{failedRowCount}</strong>
          </Typography>

          <TableContainer
            component={Paper}
            sx={{
              maxHeight: "70vh",
              overflow: "auto",
              border: "1px solid black",
              borderRadius: 0,
            }}
          >
            <Table
              stickyHeader
              sx={{ minWidth: 1000 }}
              aria-label="failed rows table"
            >
              <TableHead>
                <TableRow>
                  {[
                    "ABN.ID",
                    "ABN.TYPE",
                    "SUBHEAD",
                    "ZONE",
                    "DIVISION",
                    "From",
                    "To",
                    "REPORTSTTN",
                    "ABN DATE   TIME",
                    "From KM",
                    "To KM",
                    "Status",
                    "Reason",
                  ].map((header) => (
                    <TableCell
                      key={header}
                      sx={{
                        fontWeight: "bold",
                        backgroundColor: "#FF8A8A",
                        border: "1px solid black",
                        py: 1,
                        alignItems: "center",
                        textAlign: "center",
                        position: "sticky",
                        top: 0,
                        zIndex: 1,
                      }}
                    >
                      {header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {failedRows &&
                  Object.entries(failedRows).map(
                    ([failureReason, row], index) => (
                      <TableRow
                        key={index}
                        sx={{
                          "&:nth-of-type(odd)": { backgroundColor: "#f9f9f9" },
                        }}
                      >
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.abnId}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.abnType}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.subHead}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.division?.zone?.code}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.division?.code}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.fromStation?.code}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.toStation?.code}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.faultyStation?.code}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {formatDateFromEpochMillis(row?.abnDateTime)}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.fromKm}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.toKm}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {row.status}
                        </TableCell>
                        <TableCell
                          sx={{
                            border: "1px solid black",
                            py: 1,
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                        >
                          {failureReason || "N/A"}
                        </TableCell>
                      </TableRow>
                    )
                  )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="contained" onClick={handleDialogClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <Box width="100%">
        <Box width="100%" minHeight="50vh">
          <TableContainer
            component={Paper}
            sx={{
              borderTop: "2px solid wheat",
              maxHeight: 600, // Set fixed height for the table
              minHeight: "50vh",
              overflow: "auto", // Enable scrollbars
            }}
          >
            <StyledTable>
              <TableHead>
                <TableRow>
                  <TableCell
                    align="center"
                    width="60"
                    sx={{ border: "1px solid black" }}
                  >
                    S. No
                  </TableCell>
                  {selectedColumns.includes("abnId") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      ABN.ID
                    </TableCell>
                  )}
                  {selectedColumns.includes("abnType") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid black" }}
                    >
                      ABN.TYPE
                    </TableCell>
                  )}
                  {selectedColumns.includes("subhead") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      SUBHEAD
                    </TableCell>
                  )}
                  {selectedColumns.includes("reportStn") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      REPORTSTTN
                    </TableCell>
                  )}
                  {selectedColumns.includes("from") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      FROM
                    </TableCell>
                  )}
                  {selectedColumns.includes("to") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      TO
                    </TableCell>
                  )}
                  {selectedColumns.includes("cliId") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      CREW/CLIID
                    </TableCell>
                  )}
                  {selectedColumns.includes("cliName") && (
                    <TableCell
                      align="center"
                      width="180"
                      sx={{ border: "1px solid black" }}
                    >
                      CREW/CLINAME
                    </TableCell>
                  )}
                  {selectedColumns.includes("desig") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      DESIG
                    </TableCell>
                  )}
                  {/* {selectedColumns.includes("abnDateTime") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      ABNDATETIME
                    </TableCell>
                  )} */}

                  {selectedColumns.includes("fromKm") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      FROM KM
                    </TableCell>
                  )}
                  {selectedColumns.includes("toKm") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      TO KM
                    </TableCell>
                  )}
                  {selectedColumns.includes("status") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      STATUS
                    </TableCell>
                  )}
                  {selectedColumns.includes("filledBy") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      FILLEDBY
                    </TableCell>
                  )}
                  {selectedColumns.includes("loco") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      LOCO
                    </TableCell>
                  )}
                  {selectedColumns.includes("train") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      TRAIN
                    </TableCell>
                  )}
                  {selectedColumns.includes("smsTo") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid black" }}
                    >
                      SMSTO LP
                    </TableCell>
                  )}
                  {selectedColumns.includes("frwdByLoc") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      FrwdByLoc
                    </TableCell>
                  )}
                  {selectedColumns.includes("frwdByUser") && (
                    <TableCell
                      align="center"
                      width="100"
                      sx={{ border: "1px solid black" }}
                    >
                      FrwdByUser
                    </TableCell>
                  )}
                  {selectedColumns.includes("frwdDateTime") && (
                    <TableCell
                      align="center"
                      width="100"
                      sx={{ border: "1px solid black" }}
                    >
                      FrwdDateTime
                    </TableCell>
                  )}
                  {selectedColumns.includes("frwdByAuth") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      FrwdByAuth
                    </TableCell>
                  )}

                  {selectedColumns.includes("div") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      Div
                    </TableCell>
                  )}
                  {selectedColumns.includes("remStts") && (
                    <TableCell
                      align="center"
                      width="70"
                      sx={{ border: "1px solid black" }}
                    >
                      RemStts
                    </TableCell>
                  )}
                  {selectedColumns.includes("detail") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Detail
                    </TableCell>
                  )}
                  {selectedColumns.includes("closingRemarks") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Closing Remarks
                    </TableCell>
                  )}
                  {selectedColumns.includes("forwardingRemarks") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Forwarding Remarks
                    </TableCell>
                  )}
                  {selectedColumns.includes("appRemarks") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Initial Closure Remarks
                    </TableCell>
                  )}
                  {/* {selectedColumns.includes("appRemarksDate") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Initial Closure Remark DateTime
                    </TableCell>
                  )} */}
                  {/* {selectedColumns.includes("finalRemarks") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Final Closure Remarks
                    </TableCell>
                  )} */}
                  {/* {selectedColumns.includes("finalRemarksDate") && (
                    <TableCell
                      align="center"
                      width="500"
                      sx={{ border: "1px solid black" }}
                    >
                      Final Closure Remark DateTime
                    </TableCell>
                  )} */}
                  {/* {selectedColumns.includes("reportingDate") && (
                    <TableCell
                      align="center"
                      width="180"
                      sx={{ border: "1px solid black" }}
                    >
                      Reporting Date
                    </TableCell>
                  )} */}
                  {selectedColumns.includes("action") && (
                    <TableCell
                      align="center"
                      width="160"
                      sx={{
                        // position: "sticky",
                        // right: 0,
                        backgroundColor: "white",
                        // zIndex: 1,
                        border: "1px solid black",
                      }}
                    >
                      Action
                    </TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell align="center" colSpan={30}>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : filteredData && filteredData.length > 0 ? (
                  filteredData.map((row, index) => (
                    <TableRow key={row.id}>
                      <TableCell
                        align="center"
                        sx={{ border: "1px solid black" }}
                      >
                        {index + 1}
                      </TableCell>
                      {selectedColumns.includes("abnId") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.abnId}
                        </TableCell>
                      )}
                      {selectedColumns.includes("abnType") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.abnType}
                        </TableCell>
                      )}
                      {selectedColumns.includes("subhead") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.subHead}
                        </TableCell>
                      )}
                      {selectedColumns.includes("reportStn") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.faultyStation?.code}
                        </TableCell>
                      )}
                      {selectedColumns.includes("from") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.fromStation?.code}
                        </TableCell>
                      )}
                      {selectedColumns.includes("to") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.toStation?.code}
                        </TableCell>
                      )}

                      {selectedColumns.includes("cliId") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.cliId}
                        </TableCell>
                      )}
                      {selectedColumns.includes("cliName") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.cliName}
                        </TableCell>
                      )}
                      {selectedColumns.includes("desig") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.cliDesig}
                        </TableCell>
                      )}
                      {/* {selectedColumns.includes("abnDateTime") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {formatDateFromEpochMillis(row?.abnDateTime)}
                        </TableCell>
                      )} */}

                      {selectedColumns.includes("fromKm") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.fromKm}
                        </TableCell>
                      )}

                      {selectedColumns.includes("toKm") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.toKm}
                        </TableCell>
                      )}
                      {selectedColumns.includes("status") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.status}
                        </TableCell>
                      )}
                      {selectedColumns.includes("filledBy") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.filledBy}
                        </TableCell>
                      )}
                      {selectedColumns.includes("loco") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.loco?.locoNo}
                        </TableCell>
                      )}
                      {selectedColumns.includes("train") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.train}
                        </TableCell>
                      )}
                      {selectedColumns.includes("smsTo") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.smsToLp}
                        </TableCell>
                      )}
                      {selectedColumns.includes("frwdByLoc") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.frwdByLoc}
                        </TableCell>
                      )}
                      {selectedColumns.includes("frwdByUser") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.frwdByUser}
                        </TableCell>
                      )}
                      {selectedColumns.includes("frwdDateTime") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {formatDateFromEpochMillis(row?.frwdDateTime)}
                        </TableCell>
                      )}
                      {selectedColumns.includes("frwdByAuth") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.frwdByAuth}
                        </TableCell>
                      )}
                      {selectedColumns.includes("div") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.division?.code}
                        </TableCell>
                      )}
                      {selectedColumns.includes("remStts") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.remStts}
                        </TableCell>
                      )}
                      {selectedColumns.includes("detail") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.description}
                        </TableCell>
                      )}
                      {selectedColumns.includes("closingRemarks") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.initialClosingRemark}
                        </TableCell>
                      )}
                      {selectedColumns.includes("forwardingRemarks") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.fwrdRemarks}
                        </TableCell>
                      )}
                      {selectedColumns.includes("appRemarks") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.appRemarks}
                        </TableCell>
                      )}
                      {/* {selectedColumns.includes("appRemarksDate") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.appRmrkDateTime}
                        </TableCell>
                      )} */}
                      {/* {selectedColumns.includes("finalRemarks") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.finalClosingRemark}
                        </TableCell>
                      )}
                      {selectedColumns.includes("finalRemarksDate") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.finalClosingRemarkDateTime}
                        </TableCell>
                      )} */}
                      {/* {selectedColumns.includes("reportingDate") && (
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {row?.rprtDateTime}
                        </TableCell>
                      )} */}
                      {selectedColumns.includes("action") && (
                        <TableCell
                          align="center"
                          sx={{
                            border: "1px solid black",
                            // position: "sticky",
                            right: 0,
                            background: "white",
                          }}
                        >
                          {/* Always visible for all roles */}
                          <IconButton
                            onClick={() => handleActionClick(row)}
                            sx={{ paddingLeft: "0", paddingRight: "3" }}
                          >
                            <Tooltip title="View">
                              <RemoveRedEyeIcon sx={{ color: "blue" }} />
                            </Tooltip>
                          </IconButton>
                          {role_name !== "ROLE_SUPER_USER" && (
                            <>
                            <IconButton
                              onClick={() => handleEdtBtnClick(row)}
                              sx={{ paddingLeft: "0", paddingRight: "3" }}
                            >
                              <Tooltip title="Edit">
                                <Icon color="success">edit</Icon>
                              </Tooltip>
                            </IconButton>

                             {row &&
                            row?.status &&
                            role_name !== "ROLE_OEM" && (
                              <IconButton
                                onClick={() =>
                                  handleOpenIncident(row.id)
                                }
                              >
                                <img
                                  src="/assets/images/remark_icon.png"
                                  alt="Remark Icon"
                                  style={{ width: 24, height: 24 }}
                                />
                              </IconButton>
                            )}                         

                          {role_name !== "ROLE_SUPER_USER" &&
                            role_name !== "ROLE_OEM" && (
                              <IconButton
                                onClick={() => handleDeleteBtnClick(row.id)}
                                sx={{ paddingLeft: "0", paddingRight: "3" }}
                              >
                                <Tooltip title="Delete">
                                  <Icon color="error">delete</Icon>
                                </Tooltip>
                              </IconButton>
                            )}
                            </>
                            )}
                        </TableCell>
                      )}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell align="center" colSpan={30}>
                      No data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </StyledTable>
          </TableContainer>
        </Box>
      </Box>


<Dialog
          open={open1}
          onClose={handleCloseDialog}
          maxWidth="md" // Set the max width to 'md'
          fullWidth
        >
          <DialogTitle>Add Remark</DialogTitle>
          <DialogContent>
            <TextField
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              value={remarkincident}
              onChange={handleRemarkChange}
            />
          </DialogContent>
          <DialogActions>
            <Grid item container justifyContent="flex-end">
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleCloseIncident}
                sx={{ mx: 0.5 }}
              >
                Cancel
              </Button>

              <LoadingButton
                color="primary"
                variant="contained"
                type="button" // Not 'submit' since we use handleSubmit explicitly
                onClick={handleTicketRemarkSubmit}
              >
                <Icon>send</Icon>
                <Span sx={{ pl: 1, textTransform: "capitalize" }}>Submit</Span>
              </LoadingButton>
            </Grid>
          </DialogActions>
        </Dialog>

      <Box
        sx={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}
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

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={dialogOpen}
        onClose={handleCloseDialog}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={dialogOpen}>
          <Box sx={{ ...style, maxHeight: "90vh", overflowY: "auto" }}>
            <div ref={printRef}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h6" gutterBottom color="primary.main">
                  CMS Abnormalities Details
                </Typography>
                <Stack direction="row" spacing={1.5} mr={1}>
                  {isDownloading ? (
                    <CircularProgress size={24} />
                  ) : (
                    <>
                      <Tooltip title="Download">
                        <DownloadIcon
                          onClick={handleDownload}
                          style={{ cursor: "pointer" }}
                        />
                      </Tooltip>
                      <CloseIcon onClick={handleCloseDialog} 
                      style={{ background: "bisque", color: "black" }}/>
                      
                    </>
                  )}
                </Stack>
              </Box>

              <Divider sx={{ mb: 2 }} />

              {selectedRow && (
                <>
                  <Paper
                    elevation={4}
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      backgroundColor: "#f9f9fb",
                      border: "1px solid #e0e0e0",
                      mb: 2,
                    }}
                  >
                    <Grid container spacing={3}>
                      <InfoRow label="Abn ID" value={selectedRow?.abnId} />
                      <InfoRow label="Abn Type" value={selectedRow?.abnType} />
                      <InfoRow label="SUBHEAD" value={selectedRow?.subHead} />
                      <InfoRow
                        label="REPORTSTTN"
                        value={selectedRow?.faultyStation?.code}
                      />
                      <InfoRow
                        label="FROM"
                        value={selectedRow?.fromStation?.code}
                      />
                      <InfoRow
                        label="TO"
                        value={selectedRow?.toStation?.code}
                      />
                      <InfoRow label="CREW/CLIID" value={selectedRow?.cliId} />
                      <InfoRow
                        label="CREW/CLINAME"
                        value={selectedRow?.cliName}
                      />
                      <InfoRow label="DESIG" value={selectedRow?.cliDesig} />
                      <InfoRow
                        label="ABNDATETIME"
                        value={formatDateFromEpochMillis(
                          selectedRow?.abnDateTime
                        )}
                      />
                      <InfoRow label="FROM KM" value={selectedRow?.fromKm} />
                      <InfoRow label="TO KM" value={selectedRow?.toKm} />
                      <InfoRow label="STATUS" value={selectedRow?.status} />
                      <InfoRow label="FILLEDBY" value={selectedRow?.filledBy} />
                      <InfoRow label="LOCO" value={selectedRow?.loco?.locoNo} />
                      <InfoRow label="TRAIN" value={selectedRow?.train} />
                      <InfoRow label="SMSTO LP" value={selectedRow?.smsToLp} />
                      <InfoRow
                        label="FrwdByLoc"
                        value={selectedRow?.frwdByLoc}
                      />
                      <InfoRow
                        label="FrwdByUser"
                        value={selectedRow?.frwdByUser}
                      />
                      <InfoRow
                        label="FrwdDateTime"
                        value={formatDateFromEpochMillis(
                          selectedRow?.frwdDateTime
                        )}
                      />
                      <InfoRow
                        label="FrwdByAuth"
                        value={selectedRow?.frwdByAuth}
                      />
                      <InfoRow
                        label="Div"
                        value={selectedRow?.division?.code}
                      />
                      <InfoRow label="RemStts" value={selectedRow?.train} />
                      <InfoRow
                        label="App Remarks Date"
                        value={selectedRow?.appRmrkDateTime}
                      />
                      <InfoRow
                        label="Reporting Date"
                        value={selectedRow?.rprtDateTime}
                      />
                    </Grid>
                  </Paper>

                  <Paper
                    elevation={4}
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      backgroundColor: "#fff",
                      border: "1px solid #e0e0e0",
                      mb: 2,
                    }}
                  >
                    <Typography variant="h6" color="primary.main" gutterBottom>
                      Description & Remarks
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Grid container spacing={3}>
                      <DescriptionRow
                        label="Description"
                        value={selectedRow?.description}
                      />
                      <DescriptionRow
                        label="Closing Remarks"
                        value={selectedRow?.initialClosingRemark}
                      />
                      <DescriptionRow
                        label="Forwarding Remarks"
                        value={selectedRow?.fwrdRemarks}
                      />
                      <DescriptionRow
                        label="App Remarks"
                        value={selectedRow?.appRemarks}
                      />
                    </Grid>
                  </Paper>
                </>
              )}

              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: "#fff",
                  border: "1px solid #e0e0e0",
                  mb: 3,
                }}
              >
                <Typography variant="h6" color="primary.main" gutterBottom>
                  CMS Abnormality Tracker
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <div className="row">
                  <div className="col-xl-12 mb-4 mb-xl-0">
                    <ul className="timeline timeline-dashed mt-3 bill_timeline">
                      <li className="timeline-item timeline-item-primary mb-4">
                        <span className="timeline-point timeline-point-primary"></span>
                        <div className="timeline-event">
                          <div className="timeline-header mb-3">
                            <h6 className="mb-0">
                              {formatDateTime(selectedRow?.createdDateTime)}
                            </h6>
                          </div>
                          <div className="d-flex justify-content-between flex-wrap mb-2">
                            <div>
                              <span>CMS Abnormality Created By</span>
                              <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                              <span style={{ fontWeight: "bold" }}>
                                Loco Pilot
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>

                      {/* Final Status Icon Logic */}
                      <li className="timeline-item timeline-item-primary mb-4">
                        {(() => {
                          const incidentDate = new Date(
                            selectedRow?.abnDateTime || 0
                          );
                          const today = new Date();
                          const diffInDays =
                            (today - incidentDate) / (1000 * 3600 * 24);

                          const isRowRed =
                            diffInDays > 10 && selectedRow?.status === "Open";
                          const isTicketClosed = selectedRow?.status === "Close";

                          let backgroundColor = null;
                          let iconClass = "";
                          let IconComponent = null;

                          if (isRowRed) {
                            backgroundColor = "#f44336";
                            IconComponent = CloseIcon;
                          } else if (isTicketClosed) {
                            backgroundColor = "#4caf50";
                            IconComponent = CheckIcon;
                          }

                          if (!backgroundColor || !IconComponent) return null;

                          return (
                            <span
                              className="timeline-point"
                              style={{
                                backgroundColor,
                                width: "25px",
                                height: "25px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: "50%",
                                marginLeft: "-6px",
                              }}
                            >
                              <IconComponent
                                style={{ color: "white", fontSize: "16px" }}
                              />
                            </span>
                          );
                        })()}
                      </li>
                    </ul>
                  </div>
                </div>
              </Paper>
            </div>
          </Box>
        </Fade>
      </Modal>

      <Dialog
        open={incidentFilter}
        aria-labelledby="form-dialog-title"
        fullWidth
        maxWidth="md"
      >
        <DialogContent>
          <ValidatorForm
            onSubmit={handleFilterSubmit}
            onClose={handleFilterClose}
            onError={() => null}
          >
            <Grid container spacing={2}>
              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="division-label">Select Zone</InputLabel>
                  <Select
                    labelId="zone-label"
                    id="zoneId"
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                    label="Select Division"
                    fullWidth
                    disabled={zoneDisable}
                  >
                    <MenuItem value={0}>All</MenuItem>
                    {zones.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="division-label">Select Division</InputLabel>
                  <Select
                    labelId="division-label"
                    id="divisionId"
                    value={divisionId}
                    onChange={(e) => setDivisionId(e.target.value)}
                    label="Select Division"
                    fullWidth
                    disabled={divisionDisable}
                  >
                    <MenuItem value={0}>All</MenuItem>
                    {divisions.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="division-label">Select Station</InputLabel>
                  <Select
                    labelId="division-label"
                    id="stationId"
                    value={stationId}
                    onChange={(e) => setStationId(e.target.value)}
                    label="Select Station"
                    fullWidth
                  >
                    <MenuItem value={0}>All</MenuItem>
                    {stations.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.code}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="ticketStatus-label">Select Status</InputLabel>
                  <Select
                    labelId="ticketStatus-label"
                    id="ticketStatus"
                    name="Status"
                    onChange={(e) => setStatus(e.target.value)}
                    label="Select Ticket Status"
                    fullWidth
                    value={status}
                  >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="YS">YS</MenuItem>
                    <MenuItem value="PN">PN</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="rolesubhead-label"> SubHead</InputLabel>
                  <Select
                    labelId="rolesubhead-label"
                    name="Subhead"
                    onChange={(e) => setSubHead(e.target.value)}
                    label="Role SubHead"
                    fullWidth
                    value={subHead}
                  >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                    <MenuItem value="Kavach">Kavach</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <Autocomplete
                    id="locoId"
                    options={locoOptions}
                    getOptionLabel={(option) => option.locoNo}
                    value={
                      locoOptions.find((option) => option.id === locoId) ||
                      locoOptions[0]
                    }
                    onChange={(event, newValue) => {
                      setLocoId(newValue ? newValue.id : 0);
                    }}
                    renderInput={(params) => (
                      <TextField {...params} label="Select Loco No" fullWidth />
                    )}
                  />
                </FormControl>
              </Grid>

              <Grid item lg={4}>
                <FormControl fullWidth sx={{ minWidth: 170 }}>
                  <InputLabel id="demo-multiple-name-label">
                    Kavach/Non Kavach
                  </InputLabel>
                  <Select
                    labelId="demo-multiple-name-label"
                    label="Kavach/Non Kavach"
                    name="abnType"
                    value={abnType}
                    onChange={(e) => setAbnType(e.target.value)}
                  >
                    <MenuItem value="All">All</MenuItem>
                    <MenuItem value="Kavach">Other</MenuItem>
                    <MenuItem value="Non Kavach">Kavach</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="CMSABN DateTime (From)"
                      renderInput={(props) => <TextField {...props} required />}
                      value={fromDate ? dayjs(fromDate) : null}
                      name="fromDate"
                      format="DD-MM-YYYY"
                       onChange={handleFromDateChange}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
              <Grid item lg={4}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="CMSABN Time (To)"
                      renderInput={(props) => (
                        <TextField_6 {...props} required />
                      )}
                      value={toDate ? dayjs(toDate) : null}
                      name="toDate"
                      format="DD-MM-YYYY"
                      onChange={handleToDateChange}
                    />
                  </LocalizationProvider>
                </FormControl>
              </Grid>
            </Grid>
          </ValidatorForm>
        </DialogContent>
        <DialogActions>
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
              onClick={handleFilterSubmit}
              loading={isLoading}
              disabled={isLoading}
            >
              <Icon>send</Icon>
              <span style={{ paddingLeft: 8, textTransform: "capitalize" }}>
                Submit
              </span>
            </LoadingButton>
          </Grid>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CMSABNTable;
