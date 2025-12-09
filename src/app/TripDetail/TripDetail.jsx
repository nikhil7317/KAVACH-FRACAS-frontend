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
} from "@mui/material";
import dayjs from "dayjs";
import { formatEpochDateTime, formatEpochTime } from "../utils/dateUtlis";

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
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import XLSX from "xlsx";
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
import { useSearchParams } from "react-router-dom";
import { fontSize } from "@mui/system";
import { SimpleCard } from "app/components";

const Container = styled("div")(({ theme }) => ({
  margin: "10px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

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

const TripDetail = (props) => {
  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;

  //Pagination Variables

  const [page, setPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(100);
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

  const base_url = "https://kavachapp.railiotcloud.com";



  const handleOpen = () => {
    setRemarkClose(true);
  };

  const [open1, setOpen1] = useState(false); // State to control dialog open/close
  const [firmDisable, setFirmDisable] = useState(false);
  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));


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
  }, []); // Empty dependency array to run effect only once when component mounts

  //   // Fetch data using Axios within useEffect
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


  // Call getFilteredIncidents only once after the page is loaded (on component mount)
  useEffect(() => {
    // alert(searchParams);
    if (
      searchParams &&
      (searchParams.get("cardName") ||
        searchParams.get("locoId") ||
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
      locoId,
      locoTypeId,
      locoVersion,
      firmId,
      zoneId,
      divisionId,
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

  const handleFromDateChange = (newDate) => {
    // Formatting the date to YYYY-MM-DD
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setFromDate(formattedDate);
  };

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setToDate(formattedDate);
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
          locoId,
          locoTypeId,
          locoVersion,
          firmId,
          zoneId,
          divisionId,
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
          item.trainNo,
          item.loco?.locoNo,
          item.loco?.firm?.name,
          item.loco?.locoType?.name,
          item.loco?.version,
        ];
      });

      const dataToExport = [
        // Include the table header data
        [
          "Trip No",
          "Zone",
          "Division",
          "Trip Date",
          "Train No",
          "Loco No",
          "Loco Kavach OEM",
          "Loco Type",
          "Loco Version",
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
        if (ws[cellAddress]) {
          ws[cellAddress].s = {
            alignment: { wrapText: true }, // Enable wrapping
          };
        }
        if (ws[cellAddress]) {
          ws[cellAddress].s = {
            alignment: { wrapText: true }, // Enable wrapping
          };
        }
        if (ws[cellAddress]) {
          ws[cellAddress].s = {
            alignment: { wrapText: true }, // Enable wrapping
          };
        }
      }

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

      XLSX.writeFile(wb, `Trip Detail List ${date}.xlsx`);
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

  // Add this dedicated handler for issue category changes
  const handleIssueCategoryChange = (event) => {
    var issueCategoryId = event.target.value;
    setIssueCategoryId(issueCategoryId);
    if (issueCategoryId && issueCategoryId > 0) {
      fetchPossibleIssueByIssueCategory(issueCategoryId);
    } else {
      fetchpossibleIssue();
    }
  };

  // Add this dedicated handler for possible root cause changes
  const handleChangePossibleRootCauseId = (event) => {
    var rootCauseId = event.target.value;
    setPossibleRootCauseId(rootCauseId);
    if (rootCauseId && rootCauseId > 0) {
      fetchRootCauseSubCategoryByRootCause(rootCauseId);
    } else {
      fetchRootCauseSubCategory();
    }
  };

  return (
    <>
      <Container>
        <SimpleCard>
          <Box>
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
                <h4>Trip Details Report</h4>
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
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Trip No.
                      </TableCell>
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Zone
                      </TableCell>
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Division
                      </TableCell>
                      <TableCell
                        align="center"
                        width="130"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Trip Date
                      </TableCell>
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Train No.
                      </TableCell>
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Loco No
                      </TableCell>
                      <TableCell
                        align="center"
                        width="150"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Loco Kavach OEM
                      </TableCell>
                      <TableCell
                        align="center"
                        width="150"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Loco Type
                      </TableCell>
                      <TableCell
                        align="center"
                        width="120"
                        sx={{ border: "1px solid #ddd" }}
                      >
                        Loco Version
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

                          const isTicketClosed =
                            incidentTicket?.status === false;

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
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {tripNo}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {division?.zone?.code}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {division?.code}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {formatEpochDate(tripDate)}
                              </TableCell>

                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {trainNo}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {loco?.locoNo}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {loco?.firm?.name ? (
                                  <Small bgcolor={bgPrimary}>
                                    {loco.firm.name}
                                  </Small>
                                ) : (
                                  "" // Return nothing or a blank space when firm.name is empty
                                )}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {loco?.locoType?.name}
                              </TableCell>
                              <TableCell
                                align="center"
                                sx={{ border: "1px solid #ddd" }}
                              >
                                {loco?.version}
                              </TableCell>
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
              <ValidatorForm
                onSubmit={handleSubmitOEMAction}
                onError={() => null}
              >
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
              <ValidatorForm
                onSubmit={handleSubmitAssignRDSO}
                onError={() => null}
              >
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
              <ValidatorForm
                onSubmit={handleSubmitAssignOEM}
                onError={() => null}
              >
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
                          options={[{ id: 0, code: "All" }, ...zones]} // Adding "All" option dynamically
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
                            <TextField
                              {...params}
                              label="Select Zone"
                              fullWidth
                            />
                          )}
                        />
                      </Grid>
                      <Grid item lg={4}>
                        <Autocomplete
                          options={[{ id: 0, code: "All" }, ...divisions]} // Adding "All" option dynamically
                          getOptionLabel={(option) => option.code || ""}
                          value={
                            divisions.find(
                              (item) => item.id === divisionId
                            ) || { id: 0, code: "All" }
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
                            <TextField
                              {...params}
                              label="Select OEM"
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
                              locoOptions.find(
                                (option) => option.id === locoId
                              ) || locoOptions[0]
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
                              renderInput={(props) => (
                                <TextField_6 {...props} required />
                              )}
                              // value={tripDate || ''}
                              value={toDate ? dayjs(toDate) : null}
                              // value={toDate || ''}
                              onChange={handleToDateChange}
                              // onChange={(e) => setToDate(e.target.value)}
                              name="toDate"
                              format="DD-MM-YYYY"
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

          <Snackbar
            open={openSuccessAlert}
            autoHideDuration={3000}
            onClose={handleClose}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Alert
              onClose={handleClose}
              severity="success"
              sx={{ width: "100%" }}
            >
              {successStatus}
            </Alert>
          </Snackbar>

          <Snackbar
            open={openErrorAlert}
            autoHideDuration={3000}
            onClose={handleClose}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Alert
              onClose={handleClose}
              severity="error"
              sx={{ width: "100%" }}
            >
              Error Occurred!
            </Alert>
          </Snackbar>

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
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    id="transition-modal-title"
                    variant="h6"
                    component="h2"
                    sx={{ marginBottom: "20px", flexGrow: 1 }}
                  >
                    Incident Summary
                  </Typography>
                  <CloseIcon
                    onClick={handleClose3}
                    style={{ background: "bisque", color: "black" }}
                  />
                </Box>

                <Paper
                  sx={{
                    padding: "5px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    padding: 2,
                    boxShadow: 2,
                    mb: 2,
                  }}
                >
                  <Table style={{ width: "100%" }}>
                    <TableRow>
                      {/* <TableCell style={{ borderBottom: 'none' }}>Incident Tag No: <strong>{IncidentData?.incidentTag}</strong></TableCell> */}
                      <TableCell style={{ borderBottom: "none" }}>
                        Trip Number : <strong>{IncidentData.tripNo}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Zone :{" "}
                        <strong>{IncidentData?.division?.zone?.code}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Division:{" "}
                        <strong>{IncidentData?.division?.code}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Trip Date :{" "}
                        <strong>
                          {formatEpochDate(IncidentData?.tripDate)}
                        </strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Ticket No:{" "}
                        <strong>
                          {IncidentData?.incidentTicket?.ticketNo}
                        </strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Status:{" "}
                        <strong>
                          {" "}
                          {IncidentData?.incidentTicket?.status === null ||
                          IncidentData?.incidentTicket?.status === undefined
                            ? ""
                            : IncidentData?.incidentTicket.status
                            ? "Open"
                            : "Close"}
                        </strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Train No: <strong>{IncidentData?.trainNo}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Loco No: <strong>{IncidentData?.loco?.locoNo}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        LTCAS OEM :{" "}
                        <strong>
                          {IncidentData?.faultyStation?.firm.name}
                        </strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Loco Type :{" "}
                        <strong>{IncidentData?.loco?.locoType.name}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Loco Version :{" "}
                        <strong>{IncidentData?.loco?.version}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Loco Condemned :{" "}
                        <strong>{IncidentData?.signalCorrespondence}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Station :{" "}
                        <strong>{IncidentData?.faultyStation?.code}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        STCAS OEM :{" "}
                        <strong>
                          {IncidentData?.faultyStation?.firm.name}
                        </strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Kavach/Non Kavach :{" "}
                        <strong>{IncidentData?.tcas?.name}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Signal Non-Correspondence :{" "}
                        <strong>{IncidentData?.signalCorrespondence}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Category :{" "}
                        <strong>{IncidentData?.issueCategory?.name}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Sub Category :{" "}
                        <strong>{IncidentData?.possibleIssue?.name}</strong>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Target Date :{" "}
                        <strong>
                          {formatEpochDate(
                            IncidentData?.incidentTicket?.targetDate
                          )}
                        </strong>
                      </TableCell>

                      {/* <TableCell style={{ borderBottom: 'none' }}>RootCause of the Issue : <strong>{IncidentData?.rootCauseDescription}</strong></TableCell> */}
                      <TableCell style={{ borderBottom: "none" }}>
                        Failure Category :{" "}
                        <strong>{IncidentData?.possibleRootCause?.name}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Sub Failure Category :{" "}
                        <strong>
                          {IncidentData?.rootCauseSubCategory?.name}
                        </strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Criticality Level :{" "}
                        <strong>{IncidentData?.criticalityLevel_text}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Assignment :{" "}
                        <strong>
                          {IncidentData?.incidentTicket?.assignTo}
                        </strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Assignment OEM :
                        <strong>
                          {IncidentData?.incidentTicket?.assignedFirms
                            ? IncidentData.incidentTicket.assignedFirms
                                .map((firm) => firm.name)
                                .join(", ")
                            : ""}
                        </strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Closure DateTIme :{" "}
                        <strong>
                          {formatEpochDateTime(
                            IncidentData?.incidentTicket?.closureDateTime
                          )}
                        </strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Incident Time : <strong>{}</strong>
                      </TableCell>
                    </TableRow>
                    {/* <TableRow>
                  <TableCell style={{ borderBottom: 'none' }}>Ticket No : <strong>{IncidentData?.incidentTicket||''}</strong></TableCell>
                 
                </TableRow> */}
                  </Table>
                </Paper>

                <Paper
                  sx={{
                    padding: "5px",
                    border: "1px solid #ccc",
                    borderRadius: "8px",
                    padding: 2,
                    boxShadow: 2,
                    mb: 2,
                  }}
                >
                  <Table style={{ width: "100%" }}>
                    <TableRow>
                      <TableCell
                        style={{
                          overflowWrap: "break-word",
                          maxWidth: "10rem",
                          borderBottom: "none",
                        }}
                      >
                        Brief Description :{" "}
                        <strong>{IncidentData?.briefDescription}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        style={{
                          overflowWrap: "break-word",
                          maxWidth: "10rem",
                          borderBottom: "none",
                        }}
                      >
                        OEM Analysis :{" "}
                        <strong>{IncidentData?.rootCauseDescription}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        style={{
                          overflowWrap: "break-word",
                          maxWidth: "10rem",
                          borderBottom: "none",
                        }}
                      >
                        Ticket Description :{" "}
                        <strong>
                          {IncidentData?.incidentTicket?.description}
                        </strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        style={{
                          overflowWrap: "break-word",
                          maxWidth: "10rem",
                          borderBottom: "none",
                        }}
                      >
                        Division Remarks :{" "}
                        <strong>{IncidentData?.remark}</strong>
                      </TableCell>
                    </TableRow>
                  </Table>
                  <br />
                </Paper>

                <hr
                  style={{
                    width: "100%",
                    margin: "0",
                    borderTop: "2px solid black",
                  }}
                />
                <br />

                {rows.length > 0 && (
                  <Typography
                    id="transition-modal-title"
                    variant="h5"
                    component="h2"
                    sx={{ marginBottom: "10px" }}
                  >
                    Incident Ticket Tracker
                  </Typography>
                )}

                <div class="row">
                  <div class="col-xl-12 mb-4 mb-xl-0">
                    <ul class="timeline timeline-dashed mt-3 bill_timeline">
                      {rows.map((item, index) => (
                        <li class="timeline-item timeline-item-primary mb-4">
                          <span class="timeline-point timeline-point-primary"></span>
                          <div class="timeline-event">
                            <div class="timeline-header mb-3">
                              <h6 class="mb-0">
                                {formatDateTime(item?.createdDateTime)}
                              </h6>
                              <small class="text-muted"></small>
                            </div>
                            <div class="d-flex justify-content-between flex-wrap mb-2">
                              <div>
                                {/* <span>{index === 0 ? `${item.status} By` : `${item.status} To`}</span>
                              <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i> */}

                                {/* {

                                // code to set By or To postfix

                                item?.assignedIncident?.assignedFromUser?.role?.name === 'ROLE_RDSO' && item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_OEM' ? (
                                  <>
                                    <span>{item.status} To</span>
                                    <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                  </>
                                ) : item?.assignedIncident?.assignedFromUser?.role?.name === 'ROLE_DIVISION' && item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_RDSO' ? (
                                  <>
                                    <span>{item.status} To</span>
                                    <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                  </>
                                ) : item?.assignedIncident?.assignedFromUser?.role?.name === 'ROLE_OEM' && item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_DIVISION' ? (
                                  <>
                                    <span>{item.status} By </span>
                                    <span style={{ fontWeight: 'bold' }}>
                                      {item?.assignedIncident?.assignedFromUser?.name}
                                    </span>
                                    <br></br>
                                    <br></br>
                                    <span>Assigned To</span>
                                    <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                  </>

                                ) : item?.assignedIncident?.assignedFromUser?.role?.name === 'ROLE_OEM' && item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_RDSO' ? (
                                  <>
                                    <span>{item.status} By </span>
                                    <span style={{ fontWeight: 'bold' }}>
                                      {item?.assignedIncident?.assignedFromUser?.name}
                                    </span>
                                    <br></br>
                                    <br></br>
                                    <span>Assigned To</span>
                                    <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                  </>

                                ) : item?.assignedIncident?.assignedFromUser?.role?.name === 'ROLE_DIVISION' && item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_OEM' ? (
                                  <>
                                    <span>{item.status} To</span>
                                    <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                  </>
                                ) : <>
                                  <span>{item.status} By</span>
                                  <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                </>
                              } */}

                                <>
                                  <span>{item.status} By</span>
                                  <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                </>
                                <span style={{ fontWeight: "bold" }}>
                                  {item?.user?.name} (
                                  {item?.user?.designation?.name})
                                </span>

                                {/* {
                                !item?.assignedIncident ? (
                                  <span style={{ fontWeight: 'bold' }}>
                                    {item?.user?.name} ({item?.user?.designation?.name})
                                  </span>
                                ) : item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_RDSO' ? (
                                  <>
                                    <span>RDSO - </span>
                                    <span style={{ fontWeight: 'bold' }}>
                                      {item?.assignedIncident?.assignedToUser?.name} ({item?.assignedIncident?.assignedToUser?.designation?.name})
                                    </span>
                                  </>
                                ) : item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_DIVISION' ? (
                                  <>
                                    <span>Railway Division - </span>
                                    <span style={{ fontWeight: 'bold' }}>
                                      {item?.assignedIncident?.assignedToUser?.name} ({item?.assignedIncident?.assignedToUser?.designation?.name})
                                    </span>
                                  </>
                                ) : item?.assignedIncident?.assignedToUser?.role?.name === 'ROLE_OEM' ? (
                                  <>
                                    <span>OEM - </span>
                                    <span style={{ fontWeight: 'bold' }}>
                                      {item?.assignedIncident?.assignedToUser?.name} ({item?.assignedIncident?.assignedToUser?.firm?.name})
                                    </span>
                                  </>

                                ) : null
                              } */}
                              </div>
                              <div>
                                <span class="text-muted"></span>
                              </div>
                            </div>

                            {item?.remarks && (
                              <div className="d-flex justify-content-between flex-wrap mb-2">
                                <div>
                                  <span>Remarks</span>
                                  <i className="fa-solid fa-arrow-right scaleX-n1-rtl mx-3"></i>
                                  <span>{item?.remarks}</span>
                                </div>
                                <div>
                                  <span className="text-muted"></span>
                                </div>
                              </div>
                            )}

                            {item.imageList && item.imageList.length > 0 && (
                              <>
                                <hr />
                                <div className="d-flex justify-content-between flex-wrap mb-2">
                                  <div>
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
                                </div>
                              </>
                            )}
                          </div>
                        </li>
                      ))}
                      <li class="timeline-end-indicator">
                        <i class="fa-regular fa-circle-check"></i>
                      </li>
                    </ul>
                  </div>
                </div>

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
        </SimpleCard>
      </Container>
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

export default TripDetail;
