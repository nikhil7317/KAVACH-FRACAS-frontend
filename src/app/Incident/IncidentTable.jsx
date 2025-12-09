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
  TableContainer,
  Paper,
  useTheme,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Divider,
} from "@mui/material";
import dayjs from "dayjs";
import DownloadingIcon from "@mui/icons-material/Downloading";
import { formatEpochDateTime, formatEpochTime } from "../utils/dateUtlis";
import html2pdf from "html2pdf.js";
import DownloadIcon from "@mui/icons-material/Download";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Backdrop from "@mui/material/Backdrop";
import Fade from "@mui/material/Fade";
import CloseIcon from "@mui/icons-material/Close";
import AddTask from "@mui/icons-material/AddTask";
import FilterListIcon from "@mui/icons-material/FilterList";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import NextPlanIcon from "@mui/icons-material/NextPlan";
import RedoIcon from "@mui/icons-material/Redo";
import { Span } from "app/components/Typography";
import { useState, useEffect, useCallback } from "react";
// import CustomerForm from './CustomerForm';
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import axios from "axios.js";
import { format } from "date-fns"; // Import date-fns for date formatting
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
// import dayjs from 'dayjs';
import { useRef } from "react";
import TimelineIcon from "@mui/icons-material/Timeline";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import XLSX from "xlsx";
import "./style.css";
import { LoadingButton } from "@mui/lab";
import Swal from "sweetalert2";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import IncidentFormMulti from "./IncidentFormMulti";
import { useSearchParams } from "react-router-dom";
import { fontSize } from "@mui/system";
import CheckIcon from "@mui/icons-material/Check";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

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

const TextField_6 = styled(TextValidator)(() => ({
  width: "100%",
  marginBottom: "0px",
}));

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

// Inline styles
const screenHidePrintShowStyle = {
  display: "none",
};

const printOnlyStyle = `
    @media print {
      .print-only {
        display: block !important;
      }
    }
    @media screen {
      .print-only {
        display: none !important;
      }
    }
  `;

const IncidentTable = (props) => {
  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;

  const printRef = useRef();
  //Pagination Variables

  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [searchParams] = useSearchParams();

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
    // getFilteredIncidents();
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
  };

  const currentDate = new Date();
  const firstDateOfMonth = new Date(
    Date.UTC(
      currentDate.getUTCFullYear(),
      currentDate.getUTCMonth(),
      1, // First day of the month
      0,
      0,
      0 // Set time to 00:00:00
    )
  );

  const [IncidentData, setIncidentData] = useState({});
  const [id, setId] = useState();
  const [IncidentId, setIncidentId] = useState(null);
  const [rows, setRows] = useState([]);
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

  const [toDate, setToDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [withIssue, setWithIssue] = useState("with_issue");
  const [ticketStatus, setTicketStatus] = useState("All");
  const [assignFirmId, setAssignFirmId] = useState(0);
  const [issueCategoryId, setIssueCategoryId] = useState(0);
  const [locoId, setLocoId] = useState(0);
  const [statusClose, setStatusClose] = useState("");
  const [firmId, setFirmId] = useState(0);
  const [possibleIssueId, setPossibleIssueId] = useState(0);
  const [possibleRootCauseId, setPossibleRootCauseId] = useState(0);
  const [rootCauseSubCategoryId, setRootCauseSubCategoryId] = useState(0);
  const [rootCauseSubCategoryList, setRootCauseSubCategoryList] = useState([]);
  const [locoTypeId, setLocoTypeId] = useState(0);
  const [locoVersion, setLocoVersion] = useState("All");
  const [locoCondemned, setLocoCondemned] = useState("All");

  const [divisionId, setDivisionId] = useState(0);
  const [zoneId, setZoneId] = useState(0);

  const [sectionId, setSectionId] = useState(0);
  const [stationId, setStationId] = useState(0);
  const [sections, setSections] = useState([]);
  const [stations, setStations] = useState([]);
  const [trackData, setTrackData] = useState([]);
  const [remark, setRemark] = useState("");
  const [issueCategory1, setIssueCategory1] = useState([]);
  const [possibleIssue1, setpossibleIssue1] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [zones, setZones] = useState([]);
  const [firm1, setfirm1] = useState([]);
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [existingText, setExistingText] = useState();
  const [possibleRootCause1, settpossibleRootCause1] = useState([]);
  const [locolist, setlocolist] = useState([]);
  const [locoVersions, setLocoVersions] = useState([]);
  const [locoTypes, setLocoTypes] = useState([]);
  const [buttonThresholdState, setButtonThresholdState] = useState(false);
  const [buttonProvisioningState, setButtonProvisioningState] = useState(false);
  const [buttonDisableState, setButtonDisableState] = useState(false);
  const [buttonReallocationState, setButtonReallocationState] = useState(false);
  const [open2, setOpen2] = React.useState(false);
  const [open3, setOpen3] = React.useState(false);
  const [remarkOpen, setRemarkOpen] = useState(false);
  const [incidentFilter, setIncidentFilter] = useState(false);
  const [remarkClose, setRemarkClose] = useState(false);
  const [userId, setUserId] = useState();
  const [smsThreshold, setSmsThreshold] = useState();
  const [smsProvisioning, setSmsProvisioning] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [successAlertText, setSuccessAlertText] = useState();
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [disableText, setDisableText] = useState();

  const [openAssignOEM, setOpenAssignOEM] = useState(false);
  const [assignOEM, setAssignOEM] = useState("");
  const [assignOEMUser, setAssignOEMUser] = useState("");
  const [openAssignRDSO, setOpenAssignRDSO] = useState(false);
  const [assignRDSO, setAssignRDSO] = useState("");
  const [oemList, setOEMList] = useState([]);
  const [oemUserList, setOEMUserList] = useState([]);
  const [rdsoUserList, setRDSOUserList] = useState([]);
  const [openOEMAction, setOpenOEMAction] = useState(false);
  const [oemAction, setOEMAction] = useState("");
  const [oemActionRemark, setOEMActionRemark] = useState("");

  const [roleName, setRoleName] = useState("");
  const [currentTrackerRoleName, setCurrentTrackerRoleName] = useState("");

  const [incidentTag, setIncidentTag] = useState("");
  const [rdsoRemark, setRDSORemark] = useState("");
  const [oemRemark, setOEMRemark] = useState("");
  const [oemRemarkType, setOEMRemarkType] = useState("");

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);

  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  const [account_status, setAccountStatus] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const base_url = "https://kavachapp.railiotcloud.com";

  const handleRemarkClose = () => {
    setRemark("");
    setRemarkOpen(false);
  };

  const handleCloseRemark = () => {
    setRemarkClose(false);
  };

  const handleOpen = () => {
    setRemarkClose(true);
  };

  const [open1, setOpen1] = useState(false); // State to control dialog open/close
  const [remarkincident, setRemarkIncident] = useState(""); // State to hold the remark text
  const [firmDisable, setFirmDisable] = useState(false);
  const [zoneDisable, setZoneDisable] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const [ticketIdForRemark, setTicketIdForRemark] = useState("");
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));

  const allColumns = [
    { key: "tripNo", label: "Trip No." },
    { key: "zone", label: "Zone" },
    { key: "division", label: "Division" },
    { key: "tripDate", label: "Trip Date" },
    { key: "incidentTime", label: "Incident Time" },
    { key: "ticketNo", label: "Ticket No" },
    { key: "trainNo", label: "Train No." },
    { key: "locoNo", label: "Loco No" },
    { key: "locoKavachOEM", label: "Loco Kavach OEM" },
    { key: "locoType", label: "Loco Type" },
    { key: "locoVersion", label: "Loco Version" },
    { key: "locoCondemned", label: "Loco Condemned" },
    { key: "station", label: "Station" },
    { key: "stationKavachOEM", label: "Station Kavach OEM" },
    { key: "briefDescription", label: "Brief Description" },
    { key: "kAVACH/Non-KAVACH", label: "KAVACH/Non-KAVACH" },
    { key: "signalNonCorrespondance", label: "Signal Non-Correspondance" },
    { key: "category", label: "Category" },
    { key: "subCategory", label: "Sub Category" },
    { key: "oemAnalysis", label: "OEM Analysis" },
    { key: "failureCategory", label: "Failure Category" },
    { key: "failureSubCategory", label: "Failure Sub Category" },
    { key: "criticalityLevel", label: "Criticality Level" },
    // { key: "ticketDescription", label: "Ticket Description" },
    { key: "divisionRemarks", label: "Division Remarks" },
    { key: "assignment", label: "Assignment" },
    { key: "assignedOEM", label: "Assigned OEM" },
    { key: "targetDate", label: "Target Date" },
    { key: "status", label: "Status" },
    { key: "closureDateTime", label: "Closure DateTime" },
    { key: "action", label: "Action" },
  ];

  const [selectedColumns, setSelectedColumns] = useState(
    allColumns.map((col) => col.key) // all shown by default
  );

  const [openColumnFilter, setOpenColumnFilter] = useState(false);

  const handleOpenIncident = (id) => {
    var ticketId = id;
    setTicketIdForRemark(id);
    setOpen1(true);
  };

  const handleTrackOpen = async (id) => {
    try {
      const serviceToken = JSON.parse(localStorage.getItem("token"));

      // First API call to fetch Incident details
      const response1 = await axios.get(`/tcasBreakingInspection/${id}`, {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      // setStatusClose(response1?.data?.data?.status);
      var incidentTicket = response1?.data?.data?.incidentTicket;

      if (incidentTicket) {
        // Second API call to track Incident status
        const incidentTicketTracks = await axios.get(
          `/incidentTicketTrack/getAllTracksByIncidentTicketId/${incidentTicket.id}`,
          {
            headers: {
              Authorization: `Bearer ${serviceToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        var data = incidentTicketTracks?.data?.data;

        setTrackData(Array.isArray(data) ? data : [data]);
        setTableLoading(false);
      } else {
        setTrackData([]);
      }

      setTrackOpen(true); // Opening another modal or updating state to show Incident logs
    } catch (error) {
      console.error("Error tracking Incident:", error);
    }
  };
  const handleTrackerClose = () => {
    setTrackOpen(false);
  };
  const handleCloseIncident = () => {
    setOpen1(false);
  };

  const handleRemarkChange = (event) => {
    setRemarkIncident(event.target.value);
  };

  const handleTicketRemarkSubmit = async () => {
    // Handle the submit action, e.g., save the remark

    // Prepare data for the API call
    const data = {
      incidentTicket: { id: ticketIdForRemark },
      remarks: remarkincident,
    };

    try {
      // Make the API call to add the remark
      const token = serviceToken;
      const response = await axios.post(
        "/incidentTicketTrack/addIncidentTicketRemark/",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // If the response is successful, show a success message
      // setSuccess(response.data.message);

      var responseVar = response.data;

      if (responseVar.status === 200) {
        setOpen1(false); 
        setTicketIdForRemark("");
        setRemarkIncident("");

        Swal.fire("Remarks Added!", "Your remarks has been added.", "success");

        setReloadChild(true);
      } else {
        Swal.fire("Failed!", "Something Went Wrong.", "error");
      }
    } catch (error) {
      // If the API call fails, handle the error
      if (error.response) {
        // Handle known errors returned from the backend
      } else {
        // Handle any other errors
      }
    }
  };

  var role_name = sessionData.role.name;
  var user_id = sessionData.id;
  var division_id = sessionData.division?.id;
  var zone_id = sessionData.zone?.id;
  var firm_id = sessionData.firm?.id;
  var openPermission = sessionData.openPermission;

  const [addBtnEnable, setAddBtnEnable] = useState(false);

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
      setAssignFirmId(firm_id);
      setFirmDisable(true);
      setZoneDisable(true);
      setDivisionDisable(true);
    } else if (role_name === "ROLE_ZONE") {
      setZoneId(zone_id);
      setZoneDisable(true);
    }

    setAddBtnEnable(openPermission);
    // alert(reloadChild);
    if (reloadChild) {
      getFilteredIncidents();
    }
  }, [reloadChild]);

  const handleEdtBtnClick = (incident) => {
    const incidentToEdit = incident;
    setIncidentToEdit(incident);
    setButtonState(true);
    setReloadChild(false);
    setIncidentFormTitle("Update Kavach Incident");
  };
  const handleDeleteBtnClick = (id) => {
    const incidentId = id;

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
          .delete(`/tcasBreakingInspection/${incidentId}`, {
            headers: {
              Authorization: `Bearer ${serviceToken}`,
              "Content-Type": "application/json",
            },
          })
          .then((response) => {
            if (response.status === 200) {
              Swal.fire("Deleted!", "Your record has been deleted.", "success");
              setFilteredData((prevData) =>
                prevData.filter((item) => item.id !== id)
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

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchIssueCategory = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/issueCategory/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setIssueCategory1(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchIssueCategory();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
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
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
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
  }, []); // Empty dependency array to run effect only once when component mounts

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

        // setDivisionId(0); // Reset divisionId when zoneId changes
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

        // const dashboardstationName = searchParams.get('station')||null;
        // if (dashboardstationName) {
        //   const chartStation = stationsResponse.data.data.find((item) => item.code.trim().toLowerCase() === dashboardstationName.trim().toLowerCase());
        //   if (chartStation) {
        //     setStationId(chartStation.id);
        //   } else {
        //     setStationId(0); // Reset stationId when divisionId changes
        //     console.error("Station not found for the given text:", dashboardstationName, stationsResponse.data.data);
        //   }
        // }
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    fetchDivisionAndStations();
  }, [divisionId]);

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
    fetchRootCauseSubCategory();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchLocoVersions = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/loco/getLocoVersions/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const filteredVersions = response.data.data.filter(
          (version) => version && version.trim() !== ""
        );

        setLocoVersions(filteredVersions);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchLocoVersions();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchLocoTypes = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/locoType/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setLocoTypes(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchLocoTypes();
  }, []); // Empty dependency array to run effect only once when component mounts

  const fetchPossibleIssueByIssueCategory = async (issueCategoryId) => {
    try {
      const token = serviceToken;
      const response = await axios.get(
        `/possibleIssue/getAllByIssueCategory/${issueCategoryId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setpossibleIssue1(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  const fetchRootCauseSubCategoryByRootCause = async (rootCauseId) => {
    try {
      const token = serviceToken;
      const response = await axios.get(
        `/rootCauseSubCategory/getAllByRootCause/${rootCauseId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setRootCauseSubCategoryList(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  const [buttonFormState, setButtonState] = useState(false);
  const [reloadChild, setReloadChild] = useState(false);
  const [incidentFormTitle, setIncidentFormTitle] = useState(
    "Add Kavach Incidents"
  );

  const [incidentToEdit, setIncidentToEdit] = useState(null);

  const pull_data = (data) => {
    setButtonState(data.form);
    setReloadChild(data.table);
    const table_reload = data.table;
    if (table_reload) {
      getFilteredIncidents();
    }
  };

  const handleButtonClick = () => {
    setIncidentFormTitle("Add Kavach Incident");
    setIncidentToEdit(null);
    setButtonState(true);
    setReloadChild(false);
  };

  const trackIncident = async (id) => {
    try {
      setIncidentId(id);
      const serviceToken = JSON.parse(localStorage.getItem("token"));

      // First API call to fetch Incident details
      const response1 = await axios.get(`/tcasBreakingInspection/${id}`, {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      setIncidentData(response1?.data?.data);
      // setStatusClose(response1?.data?.data?.status);
      var incidentTicket = response1?.data?.data?.incidentTicket;

      if (incidentTicket) {
        // Second API call to track Incident status
        const incidentTicketTracks = await axios.get(
          `/incidentTicketTrack/getAllTracksByIncidentTicketId/${incidentTicket.id}`,
          {
            headers: {
              Authorization: `Bearer ${serviceToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        var data = incidentTicketTracks?.data?.data;

        setRows(Array.isArray(data) ? data : [data]);
      } else {
        setRows([]);
      }

      setOpen3(true); // Opening another modal or updating state to show Incident logs
    } catch (error) {
      console.error("Error tracking Incident:", error);
    }
  };

  const handleOpenRemark = (IncidentId) => {
    // console.log('remarkid', IncidentId);
    setRemarkOpen(true);
  };

 

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  useEffect(() => {
    // loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {};

  

  const handleClose2 = () => setOpen2(false);

  const handleClose3 = () => setOpen3(false);

  const formatDateTime = (dateTime) => {
    return dayjs(dateTime).format("DD/MM/YYYY hh:mm A");
  };

  const serviceToken = JSON.parse(localStorage.getItem("token"));

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchlocoFirm = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/firm/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setfirm1(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchlocoFirm();
  }, []);

  const fetchpossibleIssue = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get("/possibleIssue/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setpossibleIssue1(response.data.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };
  useEffect(() => {
    fetchpossibleIssue();
  }, []); // Empty dependency array to run effect only once when component mounts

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
  }, []); // Empty dependency array to run effect only once when component mounts

  const handleFilterClick = () => {
    // setShowFilterCard(!showFilterCard);
    setIncidentFilter(true);
  };

  const handleFilterClose = () => {
    // setShowFilterCard(!showFilterCard);
    setIncidentFilter(false);
  };

  const handleStatusChange = (event) => {
    setTicketStatus(event.target.value);
  };

  // Call getFilteredIncidents only once after the page is loaded (on component mount)
  useEffect(() => {
    // alert(searchParams);
    if (
      searchParams &&
      (searchParams.get("cardName") ||
        searchParams.get("stationId") ||
        searchParams.get("locoId") ||
        searchParams.get("rootCauseId") ||
        searchParams.get("issueCategoryId") ||
        searchParams.get("possibleIssueId") ||
        searchParams.get("rootCauseSubCategoryId") ||
        searchParams.get("divisionId"))
    ) {
      getFilteredIncidentsFromOutside();
    } else {
      getFilteredIncidents();
    }
  }, [page, rowsPerPage, searchQuery]); // Empty array ensures the effect runs only once on mount

  const getFilteredIncidents = async () => {
    setLoading(true);

    const token = serviceToken;
    const url = `/tcasBreakingInspection/getFilteredInspections`;
    const params = {
      fromDate,
      toDate,
      status: ticketStatus,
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
      page: page,
      size: rowsPerPage,
      // sort:'tripDate,desc',
      searchQuery: searchQuery,
    };

    try {
      const response = await axios.get(url, {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setLoading(false);
      setTableLoading(false);

      setFilteredData(response?.data?.data?.content);
      var pageData = response?.data?.data?.page;
      setTotalElements(pageData.totalElements);
      setTotalPages(pageData.totalPages);

      setIncidentFilter(false);

      // Handle the response as needed
    } catch (error) {
      setLoading(false);
      console.error("Error fetching filtered Incidents:", error.message);
    }
  };

  // Handle form submission
  const handleFilterSubmit = async (event) => {
    event.preventDefault();
    getFilteredIncidents();
    setPage(0);
  };

  // useEffect(() => {

  //   if (searchParams && searchParams.get('cardName')) {
  //     getFilteredIncidentsFromOutside();
  //   }

  // }, [searchParams]);

  const getFilteredIncidentsFromOutside = async () => {
    // const dashboardTicketStatus = searchParams.get('status') || ticketStatus;

    var status = ticketStatus;
    {
      const cardName = searchParams.get("cardName") || ticketStatus;
      // alert(cardName);

      if (cardName === "total_incidents") {
        status = ticketStatus;
      } else {
        status = cardName;
      }

      setTicketStatus(status);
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

    var paramRootCauseId = possibleRootCauseId;
    {
      paramRootCauseId = searchParams.get("rootCauseId") || 0;
      if (paramRootCauseId) {
        setPossibleRootCauseId(paramRootCauseId);
      }
    }

    var paramDivisionId = divisionId;
    {
      paramDivisionId = searchParams.get("divisionId") || 0;
      if (paramDivisionId) {
        setDivisionId(paramDivisionId);
      }
    }

    var paramIssueCategoryId = issueCategoryId;
    {
      paramIssueCategoryId = searchParams.get("issueCategoryId") || 0;
      if (paramIssueCategoryId) {
        setIssueCategoryId(paramIssueCategoryId);
      }
    }

    var paramPossibleIssueId = possibleIssueId;
    {
      paramPossibleIssueId = searchParams.get("possibleIssueId") || 0;
      if (paramPossibleIssueId) {
        setPossibleIssueId(paramPossibleIssueId);
      }
    }

    var paramRootCauseSubCategoryId = rootCauseSubCategoryId;
    {
      paramRootCauseSubCategoryId =
        searchParams.get("rootCauseSubCategoryId") || 0;
      if (paramRootCauseSubCategoryId) {
        setRootCauseSubCategoryId(paramRootCauseSubCategoryId);
      }
    }

    var paramZoneId = 10;

    var paramAssignFirmId = firm_id === null ? 0 : firm_id;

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

    setLoading(true);

    const token = serviceToken;
    const url = `/tcasBreakingInspection/getFilteredInspections`;
    const params = {
      fromDate: isoStringFrom,
      toDate: isoStringTo,
      status,
      issueCategoryId: paramIssueCategoryId,
      locoId: paramLocoId,
      locoTypeId,
      locoVersion,
      locoCondemned,
      firmId,
      possibleIssueId: paramPossibleIssueId,
      possibleRootCauseId: paramRootCauseId,
      rootCauseSubCategoryId: paramRootCauseSubCategoryId,
      stationId: paramStationId,
      zoneId: paramZoneId,
      divisionId: paramDivisionId,
      withIssue,
      assignFirmId: paramAssignFirmId,
      page: page,
      size: rowsPerPage,
      // sort:'tripDate,desc',
      searchQuery: searchQuery,
    };

    try {
      const response = await axios.get(url, {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setLoading(false);
      setTableLoading(false);
      setFilteredData(response?.data?.data?.content);
      var pageData = response?.data?.data?.page;
      setTotalElements(pageData.totalElements);
      setTotalPages(pageData.totalPages);

      setIncidentFilter(false);

      // Handle the response as needed
    } catch (error) {
      setLoading(false);
      console.error("Error fetching filtered Incidents:", error.message);
    }
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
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
    fetchloco();
  }, []); // Empty dependency array to run effect only once when component mounts

  // const handleFromDateChange = (newDate) => {
  //   // Formatting the date to YYYY-MM-DD
  //   const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
  //   setFromDate(formattedDate);
  // };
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

  const handleSubmitClose = async () => {
    setLoading(true);

    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const remarkData = {
        tcasBreakingInspection: {
          id: IncidentId,
        },
        remarks: remark,
      };

      const response = await axios.post(
        "/tcasBreakingInspection/closeInspectionIssue/",
        remarkData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setLoading(false);
      setSuccessStatus("Remark closed Successfully.");
      setOpenSuccessAlert(true);
      setRemarkClose(false);
      trackIncident(IncidentId);
      setRemark("");
    } catch (error) {
      setLoading(false);
      console.error("Error submitting remark:", error);
      setOpenErrorAlert(true);
    }
  };

  const handleRemarkSubmit = async () => {
    setLoading(true);
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const remarkData = {
        tcasBreakingInspection: {
          id: IncidentId,
        },
        remarks: remark,
        status: "Remark Added",
      };
      const response = await axios.post(
        "/status/tcasbreakinginspection/",
        remarkData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setLoading(false);
      setSuccessStatus("Remark Added Successfully.");
      setOpenSuccessAlert(true);
      setRemarkOpen(false);
      trackIncident(IncidentId);
      setRemark("");
    } catch (error) {
      setLoading(false);

      console.error("Error submitting remark:", error);
      setOpenErrorAlert(true);
    }
  };

  const fetchAllPages = async () => {
    const allData = [];
    let currentPage = 0;
    let totalPages = 1;

    const url = `/tcasBreakingInspection/getFilteredInspections`;

    while (currentPage < totalPages) {
      const response = await axios.get(url, {
        params: {
          fromDate,
          toDate,
          status: ticketStatus,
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
          page: currentPage,
          size: 1000, 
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

      const tableData = allData.map((item, index) => {
        // Map criticalityLevel to its corresponding text
        let criticalityLevel_text = "Low";
        if (item.criticalityLevel === 1) {
          criticalityLevel_text = "Medium";
        } else if (item.criticalityLevel === 2) {
          criticalityLevel_text = "High";
        }

        return [
          item.tripNo,
          item.division?.zone?.code,
          item.division?.code,
          formatEpochDate(item.tripDate),
          formatEpochDate(item.tripDate),
          item.incidentTicket?.ticketNo,
          item.trainNo,
          item.loco?.locoNo,
          item.loco?.firm?.name,
          item.loco?.locoType?.name,
          item.loco?.version,
          item.loco?.condemned,
          item.faultyStation?.code,
          item.faultyStation?.firm?.name,
          item.briefDescription,
          item.tcas?.name,
          item.signalCorrespondence,
          item.issueCategory?.name,
          item.possibleIssue?.name,
          item.rootCauseDescription,
          item.possibleRootCause?.name,
          item.rootCauseSubCategory?.name,
          criticalityLevel_text, // Use the transformed criticalityLevel_text
          // item.incidentTicket?.ticketNo,
          item.incidentTicket?.description,
          item.remark,
          item.incidentTicket?.assignTo,
          item.incidentTicket?.assignedFirms
            ? item.incidentTicket.assignedFirms
                .map((firm) => firm.name)
                .join(", ")
            : "",
          formatEpochDate(item.incidentTicket?.targetDate),
          item.incidentTicket?.status === null ||
          item.incidentTicket?.status === undefined
            ? ""
            : item.incidentTicket.status
            ? "Open"
            : "Close",
          formatEpochDateTime(item.incidentTicket?.closureDateTime),
        ];
      });

      const dataToExport = [
        // Include the table header data
        [
          "Trip No",
          "Zone",
          "Division",
          "Trip Date",
          "Incident Time",
          "Ticket No",
          "Train No",
          "Loco No",
          "Loco Kavach OEM",
          "Loco Type",
          "Loco Version",
          "Loco Condemned",
          "Station",
          "Station Kavach OEM",
          "Brief Description",
          "Kavach/Non-Kavach",
          "Signal Non - Correspondance",
          "Category",
          "Sub Category",
          "OEM Analysis",
          "Failure Category",
          "Failure Sub Category",
          "Criticality Level",
          // 'Ticket No',
          "Ticket Description",
          "Division Remarks",
          "Assignment",
          "Assigned OEM",
          "Target Date",
          "Status",
          "Closure Date Time",
        ],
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

      XLSX.writeFile(wb, `Incident List ${date}.xlsx`);
    } catch (error) {
      setExcelDownloadLoading(false);
    } finally {
      setExcelDownloadLoading(false);
    }
  };

  const locoOptions = [{ id: 0, locoNo: "All" }, ...locolist];

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleExistingClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenExistingAlert(false);
  };

  const handleOpenAssignOEM = (incidentTag) => {
    setIncidentTag(incidentTag.incidentTag);
    getFirmList();
    setOpenAssignOEM(true);
  };

  const handleCloseAssignOEM = () => {
    // Logic to handle the dialog close
    setOpenAssignOEM(false);
  };

  // Define this function at the top of your component
  const getStatusColor = (status) => {
    if (status === "Closed") return "red";
    if (status === "Open") return "green";
    return "gray";
  };

  const handleSubmitAssignOEM = async () => {
    setLoading(true);

    const data = {
      assignedFromUser: {
        id: userId,
      },
      assignedToUser: {
        id: assignOEMUser,
      },
      incidentTag: incidentTag,
      remark: oemRemark,
      remarkType: 1,
    };

    //console.log(data);

    await axios
      .post(
        "/assignedIncident/",
        { ...data },
        {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        setLoading(false);

        if (response.data.status === 200) {
          setOpenAssignOEM(false);
          setSuccessStatus("Incident Assigned to OEM");
          setOpenSuccessAlert(true);
          // getIncidentList();
        } else {
          setOpenErrorAlert(true);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error:", error);
      });
  };

  const handleOpenAssignRDSO = (incidentTag) => {
    setIncidentTag(incidentTag.incidentTag);
    getRDSOUserList();
    setOpenAssignRDSO(true);
  };

  const handleCloseAssignRDSO = () => {
    // Logic to handle the dialog close
    setOpenAssignRDSO(false);
  };

  const handleSubmitAssignRDSO = async () => {
    setLoading(true);
    const data = {
      assignedFromUser: {
        id: userId,
      },
      assignedToUser: {
        id: assignRDSO,
      },
      incidentTag: incidentTag,
      remark: rdsoRemark,
      remarkType: 1,
    };

    //console.log(data);

    await axios
      .post(
        "/assignedIncident/",
        { ...data },
        {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        setLoading(false);

        if (response.data.status === 200) {
          setOpenAssignRDSO(false);
          setSuccessStatus("Incident Forwarded to RDSO");
          setOpenSuccessAlert(true);
          // getIncidentList();
        } else {
          setOpenErrorAlert(true);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error:", error);
      });
  };

  async function getFirmList() {
    const token = serviceToken;

    try {
      const response = await axios.get("/firm/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      //console.log('OEM List', response.data.data)
      if (
        response.data.status === "400" ||
        response.data.status === undefined
      ) {
        setOEMList({});
      } else {
        setOEMList(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getRDSOUserList() {
    const token = serviceToken;

    try {
      const response = await axios.get(`/user/getUserByRoleName/RDSO`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (
        response.data.status === "400" ||
        response.data.status === undefined
      ) {
        setRDSOUserList({});
      } else {
        setRDSOUserList(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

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

  const handleOEMChange = (event) => {
    const oemId = event.target.value;
    setAssignOEM(oemId);
    getOEMUserList(oemId);
  };

  async function getOEMUserList(oemId) {
    const token = serviceToken;

    try {
      const response = await axios.get(`/user/getUserByFirmId/${oemId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      if (response.data.status !== 200) {
        setOEMUserList({});
      } else {
        //console.log('OEM User List', response.data.data);
        setOEMUserList(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleOpenOEMAction = (incidentTag) => {
    setIncidentTag(incidentTag.incidentTag);
    setOpenOEMAction(true);
  };

  const handleCloseOEMAction = () => {
    // Logic to handle the dialog close
    setOpenOEMAction(false);
  };

  const handleSubmitOEMAction = async () => {
    setLoading(true);

    const data = {
      assignedFromUser: {
        id: userId,
      },
      assignedToUser: {
        id: 0,
      },
      incidentTag: incidentTag,
      remark: oemActionRemark,
      remarkType: oemAction,
    };

    await axios
      .post(
        "/assignedIncident/",
        { ...data },
        {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((response) => {
        setLoading(false);

        if (response.data.status === 200) {
          setOpenOEMAction(false);
          setSuccessStatus("Action Performed to Incident");
          setOpenSuccessAlert(true);
          // getIncidentList();
        } else {
          setOpenErrorAlert(true);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error:", error);
      });
  };

  const formatEpochDate = (epoch) => {
    if (!epoch) {
      return "";
    }

    const date = new Date(epoch);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formatEpochDateTime = (epoch) => {
    if (!epoch) {
      return "";
    }

    const date = new Date(epoch);
    // Convert to IST by adding the IST offset (+5:30)
    // const ISTOffset = 5 * 60 * 60 * 1000 + 30 * 60 * 1000; // IST is UTC+5:30
    const ISTDate = new Date(date.getTime());

    const day = String(ISTDate.getDate()).padStart(2, "0");
    const month = String(ISTDate.getMonth() + 1).padStart(2, "0");
    const year = ISTDate.getFullYear();

    const hours = String(ISTDate.getHours()).padStart(2, "0");
    const minutes = String(ISTDate.getMinutes()).padStart(2, "0");
    const seconds = String(ISTDate.getSeconds()).padStart(2, "0");

    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
  };

  // const handleDownload = () => {
  //   const element = printRef.current;
  //   const opt = {
  //     margin: 0.5,
  //     filename: `IncidentSummary_${
  //       IncidentData?.incidentTag || "incident"
  //     }.pdf`,
  //     image: { type: "jpeg", quality: 0.98 },
  //     html2canvas: { scale: 2 },
  //     jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  //   };

  //   html2pdf().set(opt).from(element).save();
  // };

  const handleDownload = () => {
    setIsDownloading(true);

    setTimeout(() => {
      const element = printRef.current;
      const opt = {
        margin: 0.5,
        filename: `IncidentSummary_${
          IncidentData?.incidentTag || "incident"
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
  // Add this dedicated handler for issue category changes
  // const handleIssueCategoryChange = (event) => {
  //   var issueCategoryId = event.target.value;
  //   setIssueCategoryId(issueCategoryId);
  //   if (issueCategoryId && issueCategoryId > 0) {
  //     fetchPossibleIssueByIssueCategory(issueCategoryId);
  //   } else {
  //     fetchpossibleIssue();
  //   }
  // };
  const handleIssueCategoryChange = (event, newValue) => {
    const issueCategoryId = newValue ? newValue.id : 0;
    setIssueCategoryId(issueCategoryId);

    if (issueCategoryId && issueCategoryId > 0) {
      fetchPossibleIssueByIssueCategory(issueCategoryId);
    } else {
      fetchpossibleIssue();
    }
  };

  // // Add this dedicated handler for possible root cause changes
  // const handleChangePossibleRootCauseId = (event) => {
  //   var rootCauseId = event.target.value;
  //   setPossibleRootCauseId(rootCauseId);
  //   if (rootCauseId && rootCauseId > 0) {
  //     fetchRootCauseSubCategoryByRootCause(rootCauseId);
  //   } else {
  //     fetchRootCauseSubCategory();
  //   }
  // };
  const handleChangePossibleRootCauseId = (rootCauseId) => {
    setPossibleRootCauseId(rootCauseId);
    if (rootCauseId && rootCauseId > 0) {
      fetchRootCauseSubCategoryByRootCause(rootCauseId);
    } else {
      fetchRootCauseSubCategory();
    }
  };

  return (
    <>
      <Box>
        <IncidentFormMulti
          buttonFormState={buttonFormState}
          func={pull_data}
          title={incidentFormTitle}
          incident={incidentToEdit}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            mb: 2,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
            <h4>KAVACH Incident Report</h4>
          </Box>
          {/* Right-aligned Box */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 1,
            }}
          >
            {addBtnEnable && (
              <Tooltip title="Add Kavach Incidents" arrow>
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

            <Tooltip title="Refresh">
              <Button
                color="primary"
                type="submit"
                sx={{ padding: 0, minWidth: "auto", mx: 0.5 }}
                onClick={getFilteredIncidents}
              >
                <Icon>refresh</Icon>
              </Button>
            </Tooltip>

            <input
              type="search"
              className="form-control"
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearch}
              style={{ width: "200px" }}
            />
          </Box>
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
                  {selectedColumns.includes("tripNo") && (
                    <TableCell
                      align="center"
                      width="60"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Trip No.
                    </TableCell>
                  )}
                  {selectedColumns.includes("zone") && (
                    <TableCell
                      align="center"
                      width="50"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Zone
                    </TableCell>
                  )}
                  {selectedColumns.includes("division") && (
                    <TableCell
                      align="center"
                      width="60"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Division
                    </TableCell>
                  )}
                  {selectedColumns.includes("tripDate") && (
                    <TableCell
                      align="center"
                      width="100"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Trip Date
                    </TableCell>
                  )}
                  {selectedColumns.includes("incidentTime") && (
                    <TableCell
                      align="center"
                      width="100"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Incident Time
                    </TableCell>
                  )}
                  {selectedColumns.includes("ticketNo") && (
                    <TableCell
                      align="center"
                      width="150"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Ticket No
                    </TableCell>
                  )}
                  {selectedColumns.includes("trainNo") && (
                    <TableCell
                      align="center"
                      width="60"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Train No.
                    </TableCell>
                  )}
                  {selectedColumns.includes("locoNo") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Loco No
                    </TableCell>
                  )}
                  {selectedColumns.includes("locoKavachOEM") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Loco Kavach OEM
                    </TableCell>
                  )}
                  {selectedColumns.includes("locoType") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Loco Type
                    </TableCell>
                  )}
                  {selectedColumns.includes("locoVersion") && (
                    <TableCell
                      align="center"
                      width="90"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Loco Version
                    </TableCell>
                  )}
                  {selectedColumns.includes("locoCondemned") && (
                    <TableCell
                      align="center"
                      width="90"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Loco Condemned
                    </TableCell>
                  )}
                  {selectedColumns.includes("station") && (
                    <TableCell
                      align="center"
                      width="60"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Station
                    </TableCell>
                  )}
                  {selectedColumns.includes("stationKavachOEM") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Station Kavach OEM
                    </TableCell>
                  )}
                  {selectedColumns.includes("briefDescription") && (
                    <TableCell
                      align="center"
                      width="600"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Brief Description
                    </TableCell>
                  )}
                  {selectedColumns.includes("kAVACH/Non-KAVACH") && (
                    <TableCell
                      align="center"
                      width="100"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      KAVACH/Non-KAVACH
                    </TableCell>
                  )}

                  {selectedColumns.includes("signalNonCorrespondance") && (
                    <TableCell
                      align="center"
                      width="130"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Signal Non-Correspondance
                    </TableCell>
                  )}
                  {selectedColumns.includes("category") && (
                    <TableCell
                      align="center"
                      width="150"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Category
                    </TableCell>
                  )}
                  {selectedColumns.includes("subCategory") && (
                    <TableCell
                      align="center"
                      width="120"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Sub Category
                    </TableCell>
                  )}
                  {selectedColumns.includes("oemAnalysis") && (
                    <TableCell
                      align="center"
                      width="200"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      OEM Analysis
                    </TableCell>
                  )}
                  {selectedColumns.includes("failureCategory") && (
                    <TableCell
                      align="center"
                      width="170"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Failure Category
                    </TableCell>
                  )}
                  {selectedColumns.includes("failureSubCategory") && (
                    <TableCell
                      align="center"
                      width="170"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Failure Sub Category
                    </TableCell>
                  )}
                  {selectedColumns.includes("criticalityLevel") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Criticality Level
                    </TableCell>
                  )}
                  {/* {selectedColumns.includes("ticketDescription") && (
                    <TableCell
                      align="center"
                      width="400"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Ticket Description
                    </TableCell>
                  )} */}
                  {selectedColumns.includes("divisionRemarks") && (
                    <TableCell
                      align="center"
                      width="400"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Division Remarks
                    </TableCell>
                  )}
                  {selectedColumns.includes("assignment") && (
                    <TableCell
                      align="center"
                      width="95"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Assignment
                    </TableCell>
                  )}
                  {selectedColumns.includes("assignedOEM") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Assigned OEM
                    </TableCell>
                  )}
                  {selectedColumns.includes("targetDate") && (
                    <TableCell
                      align="center"
                      width="80"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Target Date
                    </TableCell>
                  )}
                  {selectedColumns.includes("status") && (
                    <TableCell
                      align="center"
                      width="150"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Status
                    </TableCell>
                  )}
                  {selectedColumns.includes("closureDateTime") && (
                    <TableCell
                      align="center"
                      width="150"
                      sx={{ border: "1px solid #ddd" }}
                    >
                      Closure DateTime
                    </TableCell>
                  )}
                  {selectedColumns.includes("action") && (
                    <TableCell
                      align="center"
                      width="200"
                      sx={{
                        position: "sticky",
                        right: 0,
                        backgroundColor: "white",
                        zIndex: 1,
                        border: "1px solid #ddd",
                      }}
                    >
                      Action
                    </TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRow>
                    <TableCell colSpan={10} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : filteredData && filteredData.length > 0 ? (
                  filteredData.map(
                    (
                      {
                        id,
                        createdDateTime,
                        incidentTag,
                        incidentTicket,
                        tripNo,
                        tripDate,
                        incidentDateTime,
                        trainNo,
                        loco,
                        division,
                        faultyStation,
                        briefDescription,
                        tcas,
                        signalCorrespondence,
                        issueCategory,
                        possibleIssue,
                        rootCauseDescription,
                        possibleRootCause,
                        rootCauseSubCategory,
                        criticalityLevel,
                        remark,
                      },
                      index
                    ) => {
                      const currentDate = dayjs(); // Current date
                      const formattedTripDate = dayjs(tripDate); // Ensure tripDate is a Day.js object
                      const diffInDays = currentDate.diff(
                        formattedTripDate,
                        "day"
                      ); // Calculate difference in days
                      const isRowRed =
                        diffInDays > 10 && incidentTicket?.status; // Condition for marking row red

                      const isTicketClosed = incidentTicket?.status === false;

                      var criticalityLevel_text = "Low";

                      if (criticalityLevel === 0) {
                        criticalityLevel_text = "Low";
                      } else if (criticalityLevel === 1) {
                        criticalityLevel_text = "Medium";
                      } else if (criticalityLevel === 2) {
                        criticalityLevel_text = "High";
                      }

                      return (
                        <TableRow key={index}>
                          {selectedColumns.includes("tripNo") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {tripNo}
                            </TableCell>
                          )}
                          {selectedColumns.includes("zone") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {division?.zone?.code}
                            </TableCell>
                          )}
                          {selectedColumns.includes("division") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {division?.code}
                            </TableCell>
                          )}
                          {selectedColumns.includes("tripDate") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {formatEpochDate(tripDate)}
                            </TableCell>
                          )}
                          {selectedColumns.includes("incidentTime") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {formatEpochTime(incidentDateTime)}
                            </TableCell>
                          )}
                          {selectedColumns.includes("ticketNo") && (
                            <TableCell
                              align="center"
                              sx={{
                                border: "1px solid #ddd",
                                cursor: "pointer",
                              }}
                              onClick={() => {
                                if (incidentTicket?.ticketNo) trackIncident(id);
                              }}
                            >
                              {incidentTicket?.ticketNo && (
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
                              )}
                            </TableCell>
                          )}
                          {selectedColumns.includes("trainNo") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {trainNo}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoNo") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {loco?.locoNo}
                            </TableCell>
                          )}

                          {selectedColumns.includes("locoKavachOEM") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {loco?.firm?.name ? (
                                <Small bgcolor={bgPrimary}>
                                  {loco.firm.name}
                                </Small>
                              ) : (
                                ""
                              )}
                            </TableCell>
                          )}

                          {selectedColumns.includes("locoType") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {loco?.locoType?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes("locoVersion") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {loco?.version}
                            </TableCell>
                          )}

                          {selectedColumns.includes("locoCondemned") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {loco?.condemned}
                            </TableCell>
                          )}

                          {selectedColumns.includes("station") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {faultyStation?.code}
                            </TableCell>
                          )}

                          {selectedColumns.includes("stationKavachOEM") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {faultyStation?.firm?.name ? (
                                <Small bgcolor={bgSecondaryDark}>
                                  {faultyStation.firm.name}
                                </Small>
                              ) : (
                                ""
                              )}
                            </TableCell>
                          )}

                          {selectedColumns.includes("briefDescription") && (
                            <TableCell
                              align="left"
                              sx={{
                                border: "1px solid #ddd",
                                fontSize: "small",
                              }}
                            >
                              {briefDescription}
                            </TableCell>
                          )}

                          {selectedColumns.includes("kAVACH/Non-KAVACH") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {tcas?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes(
                            "signalNonCorrespondance"
                          ) && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {signalCorrespondence}
                            </TableCell>
                          )}

                          {selectedColumns.includes("category") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {issueCategory?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes("subCategory") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {possibleIssue?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes("oemAnalysis") && (
                            <TableCell
                              align="left"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {rootCauseDescription}
                            </TableCell>
                          )}

                          {selectedColumns.includes("failureCategory") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {possibleRootCause?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes("failureSubCategory") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {rootCauseSubCategory?.name}
                            </TableCell>
                          )}

                          {selectedColumns.includes("criticalityLevel") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {criticalityLevel_text}
                            </TableCell>
                          )}

                          {selectedColumns.includes("ticketDescription") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {incidentTicket?.description}
                            </TableCell>
                          )}

                          {selectedColumns.includes("divisionRemarks") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {remark}
                            </TableCell>
                          )}

                          {selectedColumns.includes("assignment") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {incidentTicket?.assignTo}
                            </TableCell>
                          )}

                          {selectedColumns.includes("assignedOEM") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {incidentTicket?.assignedFirms
                                ?.map((firm) => firm.name)
                                .join(", ")}
                            </TableCell>
                          )}

                          {selectedColumns.includes("targetDate") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {formatEpochDate(incidentTicket?.targetDate)}
                            </TableCell>
                          )}

                          {selectedColumns.includes("status") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {incidentTicket?.status === null ||
                              incidentTicket?.status === undefined
                                ? ""
                                : incidentTicket.status
                                ? "Open"
                                : "Close"}
                            </TableCell>
                          )}

                          {selectedColumns.includes("closureDateTime") && (
                            <TableCell
                              align="center"
                              sx={{ border: "1px solid #ddd" }}
                            >
                              {formatEpochDateTime(
                                incidentTicket?.closureDateTime
                              )}
                            </TableCell>
                          )}

                          {selectedColumns.includes("action") && (
                            <TableCell
                              align="center"
                             sx={{
                            border: "1px solid #ddd",
                            position: "sticky",
                            right: 0,
                            background: "white",
                          }}
                            >
                              {/* Always visible for all roles */}
                              <IconButton
                                onClick={() => trackIncident(id)}
                                sx={{ paddingLeft: "0", paddingRight: "3" }}
                              >
                                <Tooltip title="View">
                                  <RemoveRedEyeIcon sx={{ color: "blue" }} />
                                </Tooltip>
                              </IconButton>

                              <IconButton onClick={() => handleTrackOpen(id)}>
                                <Tooltip title="track">
                                  <TimelineIcon style={{ color: "#273c75" }} />
                                </Tooltip>
                              </IconButton>

                              {/* Show only if NOT ROLE_SUPER_USER */}
                              {role_name !== "ROLE_SUPER_USER" && (
                                <>
                                  {/* Edit Icon */}
                                  <IconButton
                                    onClick={() =>
                                      handleEdtBtnClick(filteredData[index])
                                    }
                                    sx={{
                                      paddingLeft: "0",
                                      paddingRight: "3",
                                    }}
                                  >
                                    <Tooltip title="Edit">
                                      <Icon color="success">edit</Icon>
                                    </Tooltip>
                                  </IconButton>

                                  {/* Remark Icon */}
                                  {incidentTicket &&
                                    incidentTicket?.status &&
                                    role_name !== "ROLE_OEM" && (
                                      <IconButton
                                        onClick={() =>
                                          handleOpenIncident(incidentTicket.id)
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
                                        onClick={() => handleDeleteBtnClick(id)}
                                        sx={{
                                          paddingLeft: "0",
                                          paddingRight: "3",
                                        }}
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
                      );
                    }
                  )
                ) : (
                  <TableRow>
                    <TableCell align="center" colSpan={12}>
                      No Data Available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </StyledTable>
          </TableContainer>
        </Box>

        <Dialog
          open={open1}
          onClose={handleCloseIncident}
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
          sx={{
            display: "flex",
            justifyContent: "flex-end", // Aligns pagination to the right
            width: "100%",
            padding: "10px", // Adds 5px margin at the top
          }}
        >
          <CustomTablePagination
            rowsPerPageOptions={[6, 25, 50, 100]}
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

      <Dialog
        open={openOEMAction}
        onClose={handleCloseOEMAction}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title" sx={{ color: "black" }}>
          OEM Action
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmitOEMAction} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 100 }} fullWidth>
                  <InputLabel id="demo-select-small-label">
                    {" "}
                    Select Action
                  </InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="oemAction"
                    value={oemAction || ""}
                    label="Select Action"
                    onChange={(e) => setOEMAction(e.target.value)}
                    fullWidth
                  >
                    <MenuItem value="2">Preventive Action</MenuItem>
                    <MenuItem value="3">Corrective Action</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="oemActionRemark"
                  label="Remarks"
                  multiline
                  rows={4}
                  onChange={(e) => setOEMActionRemark(e.target.value)}
                  value={oemActionRemark || ""}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                />
              </Grid>

              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleCloseOEMAction}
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
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                    Submit
                  </Span>
                </LoadingButton>
              </Grid>
            </Grid>

            {/* </form> */}
          </ValidatorForm>
        </DialogContent>
      </Dialog>

      <Dialog
        open={openAssignRDSO}
        onClose={handleCloseAssignRDSO}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title" sx={{ color: "black" }}>
          Forward Incident to RDSO
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmitAssignRDSO} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="demo-select-small-label">
                    {" "}
                    Select RDSO User
                  </InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="assignRDSO"
                    value={assignRDSO || ""}
                    label="Select RDSO"
                    onChange={(e) => setAssignRDSO(e.target.value)}
                    fullWidth
                  >
                    {rdsoUserList.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="rdsoRemark"
                  label="Remarks"
                  onChange={(e) => setRDSORemark(e.target.value)}
                  value={rdsoRemark || ""}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                />
              </Grid>

              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleCloseAssignRDSO}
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
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                    Submit
                  </Span>
                </LoadingButton>
              </Grid>
            </Grid>

            {/* </form> */}
          </ValidatorForm>
        </DialogContent>
      </Dialog>

      <Dialog
        open={openAssignOEM}
        onClose={handleCloseAssignOEM}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title" sx={{ color: "black" }}>
          Assign Incident to OEM
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmitAssignOEM} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 100 }} fullWidth>
                  <InputLabel id="demo-select-small-label">
                    {" "}
                    Select OEM
                  </InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="assignOEM"
                    value={assignOEM || ""}
                    label="Select OEM"
                    onChange={handleOEMChange}
                    fullWidth
                  >
                    {oemList.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={12}>
                <FormControl sx={{ minWidth: 100 }} fullWidth>
                  <InputLabel id="demo-select-small-label">
                    {" "}
                    Select User
                  </InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    name="assignOEMUser"
                    value={assignOEMUser || ""}
                    label="Select User"
                    onChange={(e) => setAssignOEMUser(e.target.value)}
                    fullWidth
                  >
                    {oemUserList.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="oemRemark"
                  label="Remarks"
                  onChange={(e) => setOEMRemark(e.target.value)}
                  value={oemRemark || ""}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                />
              </Grid>

              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleCloseAssignOEM}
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
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                    Submit
                  </Span>
                </LoadingButton>
              </Grid>
            </Grid>

            {/* </form> */}
          </ValidatorForm>
        </DialogContent>
      </Dialog>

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
                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, code: "All" }, ...zones]} 
                      getOptionLabel={(option) => option.code || ""}
                      value={
                        zones.find((item) => item.id === zoneId) || {
                          id: 0,
                          code: "All",
                        }
                      }
                      onChange={(event, newValue) => {
                        setZoneId(newValue ? newValue.id : 0);
                      }}
                      disabled={zoneDisable}
                      renderInput={(params) => (
                        <TextField {...params} label="Select Zone" fullWidth />
                      )}
                    />
                  </Grid>

                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, code: "All" }, ...divisions]} 
                      getOptionLabel={(option) => option.code || ""}
                      value={
                        divisions.find((item) => item.id === divisionId) || {
                          id: 0,
                          code: "All",
                        }
                      }
                      onChange={(event, newValue) => {
                        setDivisionId(newValue ? newValue.id : 0);
                      }}
                      disabled={divisionDisable}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Division"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>

                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, code: "All" }, ...stations]} 
                      getOptionLabel={(option) => option.code || ""}
                      value={
                        stations.find((item) => item.id === stationId) || {
                          id: 0,
                          code: "All",
                        }
                      }
                      onChange={(event, newValue) => {
                        setStationId(newValue ? newValue.id : 0);
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Station"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>

                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, name: "All" }, ...firm1]} // Adding "All" option dynamically
                      getOptionLabel={(option) => option.name || ""}
                      value={
                        firm1.find((item) => item.id === firmId) || {
                          id: 0,
                          name: "All",
                        }
                      }
                      onChange={(event, newValue) => {
                        setFirmId(newValue ? newValue.id : 0);
                      }}
                      disabled={firmDisable}
                      renderInput={(params) => (
                        <TextField {...params} label="Select OEM" fullWidth />
                      )}
                    />
                  </Grid>

                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, name: "All" }, ...issueCategory1]}
                      getOptionLabel={(option) => option.name || ""}
                      value={
                        issueCategory1.find(
                          (item) => item.id === issueCategoryId
                        ) || { id: 0, name: "All" }
                      }
                      onChange={(event, newValue) => {
                        setIssueCategoryId(newValue ? newValue.id : 0);
                        handleIssueCategoryChange(event, newValue);
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Category"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>

                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, name: "All" }, ...possibleIssue1]}
                      getOptionLabel={(option) => option.name || ""}
                      value={
                        possibleIssue1.find(
                          (item) => item.id === possibleIssueId
                        ) || { id: 0, name: "All" }
                      }
                      onChange={(event, newValue) => {
                        setPossibleIssueId(newValue ? newValue.id : 0);
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Sub Category"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>

                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, name: "All" }, ...possibleRootCause1]}
                      getOptionLabel={(option) => option.name || ""}
                      value={
                        [{ id: 0, name: "All" }, ...possibleRootCause1].find(
                          (item) => item.id === possibleRootCauseId
                        ) || { id: 0, name: "All" }
                      }
                      onChange={(event, newValue) => {
                        handleChangePossibleRootCauseId(
                          newValue ? newValue.id : 0
                        );
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Failure Category"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>

                  {/* Searchable Root Cause Sub Category Dropdown */}
                  <Grid item lg={4}>
                    <Autocomplete
                      options={[
                        { id: 0, name: "All" },
                        ...rootCauseSubCategoryList,
                      ]}
                      getOptionLabel={(option) => option.name || ""}
                      value={
                        rootCauseSubCategoryList.find(
                          (item) => item.id === rootCauseSubCategoryId
                        ) || { id: 0, name: "All" }
                      }
                      onChange={(event, newValue) => {
                        setRootCauseSubCategoryId(newValue ? newValue.id : 0);
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Failure Sub Category"
                          fullWidth
                        />
                      )}
                    />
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
                          <TextField
                            {...params}
                            label="Select Loco No"
                            fullWidth
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="locoType-label">
                        Select Loco Type
                      </InputLabel>
                      <Select
                        labelId="locoType-label"
                        id="locoTypeId"
                        value={locoTypeId}
                        onChange={(e) => setLocoTypeId(e.target.value)}
                        label="Select Loco Type"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {locoTypes.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="locoVersion-label">
                        Select Loco Version
                      </InputLabel>
                      <Select
                        labelId="locoVersion-label"
                        id="locoVersion"
                        value={locoVersion}
                        onChange={(e) => setLocoVersion(e.target.value)}
                        label="Select Loco Version"
                        fullWidth
                      >
                        <MenuItem value="All">All</MenuItem>
                        {locoVersions.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="locoCondemned-label">
                        Select Loco Condemned
                      </InputLabel>
                      <Select
                        labelId="locoCondemned-label"
                        id="locoCondemned"
                        value={locoCondemned}
                        onChange={(e) => setLocoCondemned(e.target.value)}
                        label="Select Loco Condemned"
                        fullWidth
                      >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="Yes">Yes</MenuItem>
                        <MenuItem value="No">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="withwithoutissue-label">
                        Select With / Without Issue
                      </InputLabel>
                      <Select
                        labelId="withwithoutissue-label"
                        id="withwithoutissue"
                        value={withIssue}
                        onChange={(e) => setWithIssue(e.target.value)}
                        label="Select With / Without Issue"
                        fullWidth
                      >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="with_issue">With Issue</MenuItem>
                        <MenuItem value="without_issue">Without Issue</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="ticketStatus-label">
                        Select Ticket Status
                      </InputLabel>
                      <Select
                        labelId="ticketStatus-label"
                        id="ticketStatus"
                        value={ticketStatus}
                        onChange={handleStatusChange}
                        label="Select Ticket Status"
                        fullWidth
                      >
                        <MenuItem value="All">All</MenuItem>
                        <MenuItem value="incidents_with_attached_ticket">
                          Incidents with Attached Ticket
                        </MenuItem>
                        <MenuItem value="incidents_without_attached_ticket">
                          Incidents without Attached Ticket
                        </MenuItem>
                        <MenuItem value="unique_tickets_generated">
                          Unique Tickets Generated
                        </MenuItem>
                        <MenuItem value="open">Open Unique Tickets</MenuItem>
                        <MenuItem value="close">Closed Unique Tickets</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="firmAssign-label">Select OEM Assigned for Ticket</InputLabel>
                      <Select
                        labelId="firmAssign-label"
                        id="firmAssignId"
                        value={assignFirmId}
                        onChange={(e) => setAssignFirmId(e.target.value)}
                        label="Select OEM Assigned for Ticket"
                        fullWidth
                        disabled={firmDisable}
                      >

                        <MenuItem value={0}>All</MenuItem>
                        {firm1.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}

                      </Select>
                    </FormControl>
                  </Grid> */}
                  <Grid item lg={4}>
                    <Autocomplete
                      options={[{ id: 0, name: "All" }, ...firm1]}
                      getOptionLabel={(option) => option.name || ""}
                      value={
                        firm1.find((item) => item.id === assignFirmId) || {
                          id: 0,
                          name: "All",
                        }
                      }
                      onChange={(event, newValue) => {
                        setAssignFirmId(newValue ? newValue.id : 0);
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select OEM Assigned for Ticket"
                          fullWidth
                        />
                      )}
                      disabled={firmDisable}
                    />
                  </Grid>

                  <Grid item xs={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="Trip Date (From)"
                          renderInput={(props) => (
                            <TextField_6 {...props} required />
                          )}
                          // value={tripDate || ''}
                          value={fromDate ? dayjs(fromDate) : null}
                          // value={fromDate || ''}
                          onChange={handleFromDateChange}
                          // onChange={(e) => setFromDate(e.target.value)}

                          name="fromDate"
                          format="DD-MM-YYYY"
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>

                  
                  <Grid item xs={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="Trip Date (To)"
                          value={toDate ? dayjs(toDate) : null}
                          onChange={handleToDateChange}
                          name="toDate"
                          format="DD-MM-YYYY"
                          minDate={fromDate ? dayjs(fromDate) : undefined} // Disable earlier dates
                          renderInput={(props) => (
                            <TextField_6 {...props} required />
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
                      {/* <Button variant="contained" className="btn btn-primary" type="submit">
                        Submit
                      </Button> */}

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

      {/* Track dialog */}
      <Dialog
        open={trackOpen}
        onClose={handleTrackerClose}
        aria-labelledby="form-dialog-title"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle id="form-dialog-title" sx={{ color: "black" }}>
          Incident Ticket Tracker
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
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
                        width="300"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Details
                      </TableCell>
                      <TableCell
                        align="center"
                        width="280"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Created By
                      </TableCell>

                      <TableCell
                        align="center"
                        width="280"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        DateTime
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {tableLoading ? (
                      <TableRow>
                        <TableCell colSpan={10} align="center">
                          <CircularProgress />
                        </TableCell>
                      </TableRow>
                    ) : trackData && trackData.length > 0 ? (
                      trackData.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {item.status}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {item?.user?.name}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {formatDateTime(item?.createdDateTime)}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell align="center" colSpan={12}>
                          No Data Available
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </StyledTable>
              </TableContainer>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            onClick={handleTrackerClose}
            style={{ backgroundColor: "#d63031" }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={remarkOpen}
        onClose={handleRemarkClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title" sx={{ color: "black" }}>
          Add Remark
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleRemarkSubmit} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="remarks"
                  label="Remark"
                  // onChange={handleChange}
                  onChange={(e) => setRemark(e.target.value)}
                  value={remark || ""}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                  multiline
                  rows={6} // You can adjust the number of rows as needed
                />
              </Grid>

              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleRemarkClose}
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
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                    Submit
                  </Span>
                </LoadingButton>
              </Grid>
            </Grid>

            {/* </form> */}
          </ValidatorForm>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          {successStatus}
        </Alert>
      </Snackbar>

      <Snackbar
        open={openErrorAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: "100%" }}>
          Error Occurred!
        </Alert>
      </Snackbar>

      <Dialog
        open={remarkClose}
        onClose={handleCloseRemark}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title" sx={{ color: "black" }}>
          Close Remark
        </DialogTitle>

        <Box py="0px" />

        <DialogContent>
          <ValidatorForm onSubmit={handleSubmitClose} onError={() => null}>
            {/* <form onSubmit={handleFormSubmit}> */}
            <Grid container spacing={2}>
              <Grid item lg={12}>
                <TextField_6
                  type="text"
                  name="remark"
                  label="Remark"
                  // onChange={handleChange}
                  onChange={(e) => setRemark(e.target.value)}
                  value={remark || ""}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                  multiline
                  rows={6} // You can adjust the number of rows as needed
                />
              </Grid>

              <Grid item container justifyContent="flex-end">
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleCloseRemark}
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
                  <Icon>send</Icon>
                  <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                    Submit
                  </Span>
                </LoadingButton>
              </Grid>
            </Grid>

            {/* </form> */}
          </ValidatorForm>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={openExistingAlert}
        autoHideDuration={3000}
        onClose={handleExistingClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleExistingClose}
          severity="error"
          sx={{ width: "100%" }}
        >
          {existingText}
        </Alert>
      </Snackbar>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open3}
        onClose={handleClose3}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={open3}>
          <Box sx={style} style={{ maxHeight: "90vh", overflowY: "auto" }}>
            <div ref={printRef}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h6" gutterBottom color="primary.main">
                  Incident Details Summary
                </Typography>

                <Stack direction="row" spacing={1.5} mr={1}>
                  {isDownloading ? (
                    <CircularProgress size={24} />
                  ) : (
                    <>
                      <DownloadIcon onClick={handleDownload} />
                      <CloseIcon
                        onClick={handleClose3}
                        style={{ background: "bisque", color: "black" }}
                      />
                    </>
                  )}
                </Stack>
              </Box>
              <Divider sx={{ mb: 2 }} />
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
                  <InfoRow label="Trip Number" value={IncidentData?.tripNo} />
                  <InfoRow
                    label="Zone"
                    value={IncidentData?.division?.zone?.code}
                  />
                  <InfoRow
                    label="Division"
                    value={IncidentData?.division?.code}
                  />
                  <InfoRow
                    label="Trip Date"
                    value={formatEpochDate(IncidentData?.tripDate)}
                  />
                  <InfoRow
                    label="Ticket No"
                    value={IncidentData?.incidentTicket?.ticketNo}
                  />
                  <InfoRow
                    label="Status"
                    value={
                      IncidentData?.incidentTicket?.status == null
                        ? ""
                        : IncidentData?.incidentTicket.status
                        ? "Open"
                        : "Close"
                    }
                  />
                  <InfoRow label="Train No" value={IncidentData?.trainNo} />
                  <InfoRow label="Loco No" value={IncidentData?.loco?.locoNo} />
                  <InfoRow
                    label="LTCAS OEM"
                    value={IncidentData?.loco?.firm?.name}
                  />
                  <InfoRow
                    label="Loco Type"
                    value={IncidentData?.loco?.locoType?.name}
                  />
                  <InfoRow
                    label="Loco Version"
                    value={IncidentData?.loco?.version}
                  />
                  <InfoRow
                    label="Loco Condemned"
                    value={IncidentData?.signalCorrespondence}
                  />
                  <InfoRow
                    label="Station"
                    value={IncidentData?.faultyStation?.code}
                  />
                  <InfoRow
                    label="STCAS OEM"
                    value={IncidentData?.faultyStation?.firm?.name}
                  />
                  <InfoRow
                    label="Kavach/Non Kavach"
                    value={IncidentData?.tcas?.name}
                  />
                  <InfoRow
                    label="Signal Non-Correspondence"
                    value={IncidentData?.signalCorrespondence}
                  />
                  <InfoRow
                    label="Category"
                    value={IncidentData?.issueCategory?.name}
                  />
                  <InfoRow
                    label="Sub Category"
                    value={IncidentData?.possibleIssue?.name}
                  />
                  <InfoRow
                    label="Target Date"
                    value={formatEpochDate(
                      IncidentData?.incidentTicket?.targetDate
                    )}
                  />
                  <InfoRow
                    label="Failure Category"
                    value={IncidentData?.possibleRootCause?.name}
                  />
                  <InfoRow
                    label="Sub Failure Category"
                    value={IncidentData?.rootCauseSubCategory?.name}
                  />
                  <InfoRow
                    label="Criticality Level"
                    value={
                      IncidentData?.criticalityLevel === 0
                        ? "Low"
                        : IncidentData?.criticalityLevel === 1
                        ? "Medium"
                        : IncidentData?.criticalityLevel === 2
                        ? "High"
                        : "Unknown"
                    }
                  />
                  <InfoRow
                    label="Assignment"
                    value={IncidentData?.incidentTicket?.assignTo}
                  />
                  <InfoRow
                    label="Assignment OEM"
                    value={
                      IncidentData?.incidentTicket?.assignedFirms
                        ?.map((firm) => firm?.name)
                        .join(", ") || ""
                    }
                  />
                  <InfoRow
                    label="Closure DateTime"
                    value={formatEpochDateTime(
                      IncidentData?.incidentTicket?.closureDateTime
                    )}
                  />
                  <InfoRow
                    label="Incident Time"
                    value={formatEpochTime(IncidentData?.incidentDateTime)}
                  />
                </Grid>
              </Paper>

              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: "#ffffff",
                  border: "1px solid #e0e0e0",
                  mb: 3,
                }}
              >
                <Typography variant="h6" color="primary.main" gutterBottom>
                  Description & Remarks
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Grid container spacing={3}>
                  <DescriptionRow
                    label="Brief Description"
                    value={IncidentData?.briefDescription}
                  />
                  <DescriptionRow
                    label="OEM Analysis"
                    value={IncidentData?.rootCauseDescription}
                  />
                  {/* <DescriptionRow
                    label="Ticket Description"
                    value={IncidentData?.incidentTicket?.description}
                  /> */}
                  <DescriptionRow
                    label="Division Remarks"
                    value={IncidentData?.remark}
                  />
                </Grid>
              </Paper>
            </div>

            {/* 🖨️ Content to be downloaded */}
            {rows.length > 0 && (
              <>
                <Paper
                  elevation={4}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: "#ffffff",
                    border: "1px solid #e0e0e0",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" gutterBottom color="primary.main">
                    Incident Ticket Tracker
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <div className="row">
                    <div className="col-xl-12 mb-4 mb-xl-0">
                      <ul className="timeline timeline-dashed mt-3 bill_timeline">
                        {rows.map((item, index) => (
                          <li
                            className="timeline-item timeline-item-primary mb-4"
                            key={index}
                          >
                            <span className="timeline-point timeline-point-primary"></span>
                            <div className="timeline-event">
                              <div className="timeline-header mb-3">
                                <h6 className="mb-0">
                                  {formatDateTime(item?.createdDateTime)}
                                </h6>
                              </div>

                              <div className="d-flex justify-content-between flex-wrap mb-2">
                                <div>
                                  <span>{item.status} By</span>
                                  <i className="fa-solid fa-arrow-right mx-3"></i>
                                  <span style={{ fontWeight: "bold" }}>
                                    {item?.user?.name} (
                                    {item?.user?.designation?.name})
                                  </span>
                                </div>
                              </div>

                              {item?.remarks && (
                                <div className="d-flex justify-content-between flex-wrap mb-2">
                                  <div>
                                    <span>Remarks</span>
                                    <i className="fa-solid fa-arrow-right mx-3"></i>
                                    <span>{item?.remarks}</span>
                                  </div>
                                </div>
                              )}

                              {item?.imageList && item.imageList.length > 0 && (
                                <>
                                  <hr />
                                  <div className="d-flex flex-wrap mb-2">
                                    {item.imageList.map((image, idx) => (
                                      <a
                                        href={`${base_url}${image}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        key={idx}
                                      >
                                        <img
                                          src={`${base_url}${image}`}
                                          alt=""
                                          style={{
                                            maxWidth: "100px",
                                            maxHeight: "100px",
                                            marginRight: "5px",
                                          }}
                                        />
                                      </a>
                                    ))}
                                  </div>
                                </>
                              )}
                            </div>
                          </li>
                        ))}

                        {/* Final status icon */}
                        <li
                          className="timeline-item timeline-item-primary mb-4"
                          style={{ position: "relative", paddingLeft: "32px" }}
                        >
                          {(() => {
                            const incidentDate = new Date(
                              IncidentData?.incidentTicket?.incidentDateTime ||
                                0
                            );
                            const today = new Date();
                            const diffInDays =
                              (today - incidentDate) / (1000 * 3600 * 24);

                            const isRowRed =
                              diffInDays > 10 &&
                              IncidentData?.incidentTicket?.status === true;
                            const isTicketClosed =
                              IncidentData?.incidentTicket?.status === false;

                            let backgroundColor = null;
                            let IconComponent = null;

                            if (isRowRed) {
                              backgroundColor = "#f44336"; // red
                              IconComponent = CloseIcon; // MUI ❌
                            } else if (isTicketClosed) {
                              backgroundColor = "#4caf50"; // green
                              IconComponent = CheckIcon; // MUI ✅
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
              </>
            )}

            {/* Action Buttons  */}
            {statusClose === "Open" &&
              roleName === currentTrackerRoleName &&
              roleName !== "ROLE_OEM" && (
                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <Stack direction={"row"} spacing={2}>
                    <Button
                      variant="contained"
                      className="btn btn-success"
                      onClick={() => handleOpenRemark(IncidentId)}
                    >
                      Add Remark
                    </Button>
                    <Button
                      variant="contained"
                      className="btn btn-danger"
                      onClick={() => handleOpen(IncidentId)}
                    >
                      Close Incident
                    </Button>
                  </Stack>
                </Box>
              )}
          </Box>
        </Fade>
      </Modal>
    </>
  );
};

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
    border: 1px solid ${theme.palette.mode === "dark" ? grey[800] : grey[200]};
    border-radius: 6px; 
    background-color: transparent;
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
    transition: all 100ms ease;

    &:hover {
      background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[50]};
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
    border: 1px solid ${theme.palette.mode === "dark" ? grey[800] : grey[200]};
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
    transition: all 100ms ease;

    > svg {
      font-size: 22px;
    }

    &:hover {
      background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[50]};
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

export default IncidentTable;
