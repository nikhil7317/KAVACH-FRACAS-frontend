import React, { useState, useEffect } from "react";
import {
  Box,
  styled,
  Typography,
  CardContent,
  Snackbar,
  Alert,
  Button,
  Dialog,
  DialogContent,
  Autocomplete,
  TextField,
  FormControl,
  Paper,
  CircularProgress,
  TableCell,
  TableRow,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  Stack,
  IconButton,

} from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import DashboardCards from "./DashboardCards";
import axios from "axios.js";
import dayjs from "dayjs";
import { Card, Grid, useTheme } from "@mui/material";
import PieChartMajorStation from "./PieChartMajorStation";
import PieChartMajorLoco from "./PieChartMajorLoco";
import PieChartMajorCause from "./PieChartMajorCause";
import PieChartMajorDivision from "./PieChartMajorDivision";
import FilterListIcon from "@mui/icons-material/FilterList";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import {
  DatePicker,
  DateTimePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LoadingButton } from "@mui/lab";
import { Span } from "app/components/Typography";
import "./IncidentDashboard.css"; // Custom CSS for animation
import IncidentDashboardPieChart from "./IncidentDashboardPieChart";
import IncidentDashboardBarChart from "./IncidentDashboardBarChart";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import { ToastContainer, toast } from "react-toastify";
import LocoMovementCard from "app/IncidentDashboard/LocoMovementCard";
import "react-toastify/dist/ReactToastify.css";
import CloseDetailDialog from "app/CloseTicket/CloseDetailDialog";
import { useRef } from "react";

const Container = styled("div")(({ theme }) => ({
  margin: "15px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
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

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  marginRight: ".5rem",
  textTransform: "capitalize",
}));

const SubTitle = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.palette.text.secondary,
}));

const DashboardAnalytics = () => {
  const { palette } = useTheme();
  const bgError = palette.error.main;
  const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;
  const bgSecondaryDark = palette.secondary.dark;
  const bgSuccess = palette.success.main;
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  var role_name = sessionData.role?.name;


  const [openDialog, setOpenDialog] = useState(false);

  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);

  React.useEffect(() => {
    if (role_name === "ROLE_DIVISION") {
      setOpenDialog(true);
    }
  }, [role_name]);

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const dialogWrapperRef = useRef(null);

  useEffect(() => {
    if (role_name === "ROLE_SUPER_ADMIN") {
      const timeout = setTimeout(() => {
        const button = dialogWrapperRef.current?.querySelector("button");

        if (button) {
          button.style.display = "none";

          const hasShownDialog = sessionStorage.getItem("shownSuperAdminDialog");

          if (!hasShownDialog) {
            button.click();
            sessionStorage.setItem("shownSuperAdminDialog", "true");
          }
        }
      }, 200);

      return () => clearTimeout(timeout);
    }
  }, [role_name]);



  const handleClose = () => {

    setOpenDialog(false);
  };

  useEffect(() => {
    if (role_name === "ROLE_DIVISION") {
      setFilterDivision(sessionData.division);
      setFilterZone(sessionData.zone);
      setZoneDisable(true);
      setDivisionDisable(true);
    } else if (role_name === "ROLE_ZONE") {
      setFilterZone(sessionData.zone);
      setZoneDisable(true);
    }
  }, []);

  const [buttonState, setButtonState] = useState(false);
  const handleButtonClick = () => setButtonState(true);
  const [data, setData] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [yeardata, setYearData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [majorIncidentsStationWise, setMajorIncidentsStationWise] =
    useState("");
  const [majorIncidentsLocoWise, setMajorIncidentsLocoWise] = useState("");
  const [majorIncidentsCauseWise, setMajorIncidentsCauseWise] = useState("");
  const [majorIncidentsDivisionWise, setMajorIncidentsDivisionWise] =
    useState("");
  const [trainRunning, setTrainRunning] = useState(true);
  const [monthlyData, setMonthlyData] = useState(null);
  const [monthlyTripData, setMonthlyTripData] = useState(null);
  const [oemOpenTicketCounts, setOEMOpenTicketCounts] = useState("");
  const [onClose, setOnClose] = useState(true);
  const [open, setOpen] = useState(false);

  const [issueCategory, setIssueCategory] = useState("");
  const [possibleIssue, setPossibleIssues] = useState("");
  const [status, setStatus] = useState(true);
  const serviceToken = JSON.parse(localStorage.getItem("token"));


  const handleZoneChange = async (event, newValue) => {
    if (newValue) {
      setFilterZone(newValue);
    } else {
      setFilterZone({ id: 0, code: "ALL" });
    }
  };

  const handleDivisionChange = async (event, newValue) => {
    if (newValue) {
      setFilterDivision(newValue);
    } else {
      setFilterDivision({ id: 0, code: "ALL" });
    }
  };

  const [filterZone, setFilterZone] = useState({ id: 0, code: "ALL" });
  const [filterDivision, setFilterDivision] = useState({ id: 0, code: "ALL" });

  // filters

  const [zoneList, setZoneList] = useState([]);
  const [divisionList, setDivisionList] = useState([]);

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
        setZoneList([{ id: 0, code: "All" }, ...response.data.data]);
        setFilterZone({ id: 10, code: "SCR" });
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    fetchZone();
  }, []);

  useEffect(() => {
    const fetchDivisions = async () => {
      try {
        const response = await axios.get(`/division/`, {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        });

        setDivisionList([{ id: 0, code: "All" }, ...response.data.data]);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };

    fetchDivisions();
  }, []);

  // Function to format date to 'dd-MM-yyyy'
  const formatRightDate = (date) => {
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    return new Intl.DateTimeFormat("en-GB", options)
      .format(date)
      .replace(/\//g, "-");
  };

  const [dashBoardCountData, setDashBoardCountData] = useState([]);

  const [fromDate, setFromDate] = useState(() => {
    const currentDate = new Date();
    const firstDayOfMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      1
    );
    const day = String(firstDayOfMonth.getDate()).padStart(2, "0");
    const month = String(firstDayOfMonth.getMonth() + 1).padStart(2, "0");
    const year = firstDayOfMonth.getFullYear();

    return `${day}-${month}-${year}`;
  });

  const [toDate, setToDate] = useState(formatRightDate(new Date()));

  // Function to format date() to 'dd-MM-yyyy'
  const formatLeftDate = (date) => {
    const options = { year: "numeric", month: "2-digit", day: "2-digit" };
    const formattedDate = new Intl.DateTimeFormat("en-GB", options).format(
      date
    );

    // Reformat to "yyyy-MM-dd"
    const [day, month, year] = formattedDate.split("/");
    return `${year}-${month}-${day}`;
  };

  const [filterFromDate, setFilterFromDate] = useState(() => {
    const currentDate = new Date();
    const firstDateOfMonth = new Date(
      Date.UTC(
        currentDate.getUTCFullYear(),
        currentDate.getUTCMonth() - 1,
        1,
        0,
        0,
        0
      )
    );

    return firstDateOfMonth;
    // return '2024-09-01';
  });

  const [filterToDate, setFilterToDate] = useState(formatLeftDate(new Date()));

  const handleFromDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setFilterFromDate(formattedDate);
    setFromDate(dayjs(newDate).format("DD-MM-YYYY"));
    if (toDate && dayjs(newDate).isAfter(toDate)) {
      setFilterToDate(null);
    }
  };

  const handleToDateChange = (newDate) => {
    const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
    setFilterToDate(formattedDate);
    setToDate(dayjs(newDate).format("DD-MM-YYYY"));
  };

  function formatDateToDDMMYYYY(dateString) {
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  }

  const [lastTripDate, setLastTripDate] = useState("");

  useEffect(() => {
    const fetchLastTripDate = async () => {
      try {
        var params = {
          zoneId: filterZone.id,
          divisionId: filterDivision.id,
        };

        const response = await axios.get(`/dashboard/getLastTripDate`, {
          params: params,
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        });

        const lastTripDate = formatDateToDDMMYYYY(response.data.data);

        // Parse the lastTripDate (DD-MM-YYYY) to a Date object
        const [day, month, year] = lastTripDate.split("-");
        const lastTripDateObj = new Date(year, month - 1, day); // month is 0-based
        const currentDate = new Date();

        if (lastTripDateObj < currentDate) {
          // Set fromDate to 1st day of lastTripDate's month
          const firstDayOfMonth = new Date(year, month - 1, 1);

          // Format for filterFromDate (YYYY-MM-DD)
          // setFilterFromDate(dayjs(firstDayOfMonth).format('YYYY-MM-DD'));
          // Get the previous month
          const previousMonthDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() - 1,
            1
          );

          // Set filterFromDate as 1st day of last month
          setFilterFromDate(dayjs(previousMonthDate).format("YYYY-MM-DD"));

          // Format for fromDate display (DD-MM-YYYY)
          // setFromDate(dayjs(firstDayOfMonth).format("DD-MM-YYYY"));
          handleFilterSubmit();
        }

        setLastTripDate(lastTripDate);
        setFilterToDate(
          response.data.data ? response.data.data : formatRightDate(new Date())
        );
        setToDate(
          response.data.data ? lastTripDate : formatRightDate(new Date())
        );
      } catch (error) {
        console.error("Error:", error.message);
        setToDate(formatRightDate(new Date()));
        setFilterToDate(formatRightDate(new Date()));
      }
    };

    fetchLastTripDate();
  }, []); // Empty dependency array means it only runs once on component mount

  const handleFilterSubmit = async (event) => {
    // setLoading(true);
    setDashBoardFilter(false);
    // getNMMSIncidentList();
    fetchOpenTicketCounts();
    fetchDashboardCountsData();
    getMajorIncidentsStationWise();
    getMajorIncidentsLocoWise();
    getMajorIncidentsCauseWise();
    getMajorIncidentsDivisionWise();
    fetchOverviewData();
    yearlychartData();
  };

  const [dashBoardFilter, setDashBoardFilter] = useState(false);

  const handleFilterClick = () => {
    setDashBoardFilter(true);
  };

  const handleFilterClose = () => {
    setDashBoardFilter(false);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getMajorIncidentsStationWise();
    fetchOpenTicketCounts();
  };

  async function getMajorIncidentsStationWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      axios
        .get("/dashboard/getMajorIncidentsStationWise", {
          params: params,
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            setMajorIncidentsStationWise(response_data);
            getMajorIncidentsLocoWise();
          }
        })
        .catch((error) => {
          // Handle error
          console.error("MajorIncidentsStationWise API call failed:", error);
          if (error.response) {
            console.error(
              "MajorIncidentsStationWise Error data:",
              error.response.data
            );
            console.error(
              "MajorIncidentsStationWise Error status:",
              error.response.status
            );
            console.error(
              "MajorIncidentsStationWise Error headers:",
              error.response.headers
            );
          } else if (error.request) {
            console.error(
              "MajorIncidentsStationWise No response received:",
              error.request
            );
          } else {
            console.error(
              "MajorIncidentsStationWise Error message:",
              error.message
            );
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getMajorIncidentsLocoWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      axios
        .get("/dashboard/getMajorIncidentsLocoWise", {
          params: params,
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsLocoWise API call successful:', response_data);
            setMajorIncidentsLocoWise(response_data);
            getMajorIncidentsCauseWise();
          }
        })
        .catch((error) => {
          // Handle error
          console.error("MajorIncidentsLocoWise API call failed:", error);
          if (error.response) {
            console.error(
              "MajorIncidentsLocoWise Error data:",
              error.response.data
            );
            console.error(
              "MajorIncidentsLocoWise Error status:",
              error.response.status
            );
            console.error(
              "MajorIncidentsLocoWise Error headers:",
              error.response.headers
            );
          } else if (error.request) {
            console.error(
              "MajorIncidentsLocoWise No response received:",
              error.request
            );
          } else {
            console.error(
              "MajorIncidentsLocoWise Error message:",
              error.message
            );
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getMajorIncidentsCauseWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      axios
        .get("/dashboard/getMajorIncidentsCauseWise", {
          params: params,
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsCauseWise API call successful:', response_data);
            setMajorIncidentsCauseWise(response_data);
            getMajorIncidentsDivisionWise();
          }
        })
        .catch((error) => {
          // Handle error
          console.error("MajorIncidentsCauseWise API call failed:", error);
          if (error.response) {
            console.error(
              "MajorIncidentsCauseWise Error data:",
              error.response.data
            );
            console.error(
              "MajorIncidentsCauseWise Error status:",
              error.response.status
            );
            console.error(
              "MajorIncidentsCauseWise Error headers:",
              error.response.headers
            );
          } else if (error.request) {
            console.error(
              "MajorIncidentsCauseWise No response received:",
              error.request
            );
          } else {
            console.error(
              "MajorIncidentsCauseWise Error message:",
              error.message
            );
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  async function getMajorIncidentsDivisionWise() {
    try {
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      axios
        .get("/dashboard/getMajorIncidentsDivisionWise", {
          params: params,
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          // Handle success
          if (response.status === 200) {
            const response_data = response.data.data;
            // console.log('MajorIncidentsDivisionWise API call successful:', response_data);
            setMajorIncidentsDivisionWise(response_data);
            // getTotalCustomers();
          }
        })
        .catch((error) => {
          // Handle error
          console.error("MajorIncidentsDivisionWise API call failed:", error);
          if (error.response) {
            console.error(
              "MajorIncidentsDivisionWise Error data:",
              error.response.data
            );
            console.error(
              "MajorIncidentsDivisionWise Error status:",
              error.response.status
            );
            console.error(
              "MajorIncidentsDivisionWise Error headers:",
              error.response.headers
            );
          } else if (error.request) {
            console.error(
              "MajorIncidentsDivisionWise No response received:",
              error.request
            );
          } else {
            console.error(
              "MajorIncidentsDivisionWise Error message:",
              error.message
            );
          }
        });
    } catch (error) {
      console.log(error);
    }
  }

  const fetchOverviewData = async () => {
    // const currentDate = new Date();
    // const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11, so we add 1
    // const currentYear = currentDate.getFullYear();

    const url = `/analysis/incidentsOverViewDatewise`;
    try {
      const token = serviceToken;
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      const response = await axios.get(url, {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setData(response?.data?.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error.message);
      setError(true);
      setSnackbarMessage("Error loading data. Please refresh the page.");
      setOpenSnackbar(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    yearlychartData();
    monthlychartData();
    getMonthlyTripData();
    fetchDashboardCountsData();
    fetchOverviewData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  const yearlychartData = async () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11, so we add 1
    const currentYear = currentDate.getFullYear();

    var params = {
      year: currentYear - 1,
      zoneId: filterZone.id,
      divisionId: filterDivision.id,
    };

    const url = `/analysis/getIssueWiseYearlyGraphData`;
    try {
      const token = serviceToken;
      const response = await axios.get(url, {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setYearData(response?.data?.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error.message);
      setError(true);
      setSnackbarMessage("Error loading yearly data. Please refresh the page.");
      setOpenSnackbar(true);
      setLoading(false);
    }
  };
  // Monthly chart data
  const getMonthlyTripData = async () => {
    const url = `/report/getMonthlyTripCounts`;
    try {
      const token = serviceToken;
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setMonthlyTripData(response?.data?.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error.message);
      setError(true);
      setSnackbarMessage(
        "Error loading monthly data. Please refresh the page."
      );
      setOpenSnackbar(true);
      setLoading(false);
    }
  };
  // Monthly chart data
  const monthlychartData = async () => {
    const url = `/report/getMonthlyTicketCounts`;
    try {
      const token = serviceToken;
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      setMonthlyData(response?.data?.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error.message);
      setError(true);
      setSnackbarMessage(
        "Error loading monthly data. Please refresh the page."
      );
      setOpenSnackbar(true);
      setLoading(false);
    }
  };

  const fetchDashboardCountsData = async () => {
    try {
      const token = serviceToken;
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      const response = await axios.get("/dashboard/getDashboardCountCards", {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setDashBoardCountData(response?.data?.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  const handleShowAlert = (item) => {
    setAnalysisData(item);
    setOpen(true);
  };

  const fetchOpenTicketCounts = async () => {
    try {
      const token = serviceToken;
      var params = {
        fromDate: filterFromDate,
        toDate: filterToDate,
        zoneId: filterZone.id,
        divisionId: filterDivision.id,
      };
      const response = await axios.get("/dashboard/getOpenTicketsFirmWise", {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setOEMOpenTicketCounts(response?.data?.data);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };
  const [isPaused, setIsPaused] = useState(false);

  // Add these state variables
  const [spareCount, setSpareCount] = useState(0);
  const [headOnCollisionCount, setHeadOnCollisionCount] = useState(0);
  const [rearEndCollisionCount, setRearEndCollisionCount] = useState(0);
  const [sosLocoCount, setSosLocoCount] = useState(0);
  const [sosStationCount, setSosStationCount] = useState(0);
  const [overrideModeCount, setOverrideModeCount] = useState(0);
  const [tripModeCount, setTripModeCount] = useState(0);

  // Add this state at the top of your component
  const [isAlertLoading, setIsAlertLoading] = useState(false);

  // Add these states at the top of your component
  const [alertFromDate, setAlertFromDate] = useState(
    formatLeftDate(new Date())
  );
  const [alertToDate, setAlertToDate] = useState(formatLeftDate(new Date()));

  const fetchAlertCounts = async () => {
    setIsAlertLoading(true);
    try {
      const token = serviceToken;
      var params = {
        fromDate: alertFromDate,
        toDate: alertToDate,
      };
      const response = await axios.get("/dashboard/getAlertCounts", {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = response.data.data;
      setSpareCount(data.spareCount || 0);
      setHeadOnCollisionCount(data.headOnCollisionCount || 0);
      setRearEndCollisionCount(data.rearEndCollisionCount || 0);
      setSosLocoCount(data.sosLocoCount || 0);
      setSosStationCount(data.sosStationCount || 0);
      setOverrideModeCount(data.overrideModeCount || 0);
      setTripModeCount(data.tripModeCount || 0);
    } catch (error) {
      console.error("Error fetching safety counts:", error);
    } finally {
      setIsAlertLoading(false);
    }
  };

  const handleCloseTicket = () => {
    setIssueCategory(null);
    setPossibleIssues(null);
    setOnClose(false);
  };
  useEffect(() => {
    fetchAlertCounts();
  }, [alertFromDate, alertToDate]);

  const handleAlertDateChange = (type, newValue) => {
    const formattedDate = dayjs(newValue).format("YYYY-MM-DD");
    if (type === "from") {
      setAlertFromDate(formattedDate);
      if (alertToDate && dayjs(newValue).isAfter(alertToDate)) {
        setAlertToDate(formattedDate); // Reset To Date if it's before From Date
      }
    } else {
      setAlertToDate(formattedDate);
    }
    fetchAlertCounts(); // Update your existing fetch function to use both dates
  };

  useEffect(() => {
    const fetchIssueCategory = async () => {
      try {
        const response = await axios.get("/issueCategory/", {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        });
        setIssueCategory(response.data.data);
      } catch (error) {
        console.error("Error fetching issue categories:", error.message);
      }
    };

    fetchIssueCategory();
  }, []);

  // Fetch subcategories when category changes
  const fetchPossibleIssue = async (issueCategoryId) => {
    try {
      const response = await axios.get(
        `/possibleIssue/getAllByIssueCategory/${issueCategoryId}`,
        {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      );
      setPossibleIssues(response.data.data);
    } catch (error) {
      console.error("Error fetching possible issues:", error.message);

    }
  };


  // Handle Popup Function //

  const [openLocoMovementDialog, setOpenLocoMovementDialog] = useState(false);
  const [locoFilterType, setLocoFilterType] = useState(null);
  const [locoMovementData, setLocoMovementData] = useState([]);
  const [locoMovementLoading, setLocoMovementLoading] = useState(false);


  const handleCardClick = async (type) => {
    setLocoFilterType(type);
    setOpenLocoMovementDialog(true);
    setLocoMovementLoading(true);
    try {
      const response = await axios.get(
        "/dashboard/getLocoMovementDataByAlert",
        {
          params: {
            alertType: type,
            fromDate: alertFromDate,
            toDate: alertToDate,
          },
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        }
      );
      // debugger;
      setLocoMovementData(response?.data?.data || []);
    } catch (error) {
      console.error("Error fetching Loco Movement data:", error);
    } finally {
      setLocoMovementLoading(false);
    }
  };


  
  //AVARAGE TICKET CLOSING TIME
  const [closingTimeFromDate, setClosingTimeFromDate] = useState(formatLeftDate(new Date('2025-06-01')));
  const [closingTimeToDate, setClosingTimeToDate] = useState(formatLeftDate(new Date()));
  const [avgClosingData, setAvgClosingData] = useState(null);
  const [isAvgClosingLoading, setIsAvgClosingLoading] = useState(false);

  const fetchAvgClosureTime = async () => {

    setIsAvgClosingLoading(true);
    try {
      const response = await axios.get("/dashboard/getAvgClosureTime", {
        params: {
          fromDate: closingTimeFromDate,
          toDate: closingTimeToDate

        },
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      const data = response.data.data;
      // debugger;
      setAvgClosingData(data);
    } catch (error) {
      console.error("Error fetching average closing time:", error);
    } finally {
      setIsAvgClosingLoading(false);
    }
  };

  const handleClosingTimeDateChange = (type, newValue) => {
    const formatted = newValue ? formatLeftDate(newValue) : null;

    if (type === "from") {
      setClosingTimeFromDate(formatted);

      // Reset toDate if it's earlier than fromDate
      if (closingTimeToDate && dayjs(formatted).isAfter(closingTimeToDate)) {
        setClosingTimeToDate(null);
      }
    } else if (type === "to") {
      setClosingTimeToDate(formatted);
    }
  };

  useEffect(() => {
    fetchAvgClosureTime();
  }, [closingTimeFromDate, closingTimeToDate]);



  return (
    <Container>
      <div>
        {role_name === "ROLE_SUPER_ADMIN" && (
          <div ref={dialogWrapperRef} className="super-admin-dialog-wrapper">
            <CloseDetailDialog />
          </div>
        )}
        {/* <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>OEM Incident</DialogTitle>
          <DialogContent>
            <Box
              sx={{
                display: "grid",
                gap: 2,
                "& .license-row": {
                  display: "flex",
                  borderBottom: "1px solid #eee",
                  py: 1,
                },
                "& .license-label": {
                  fontWeight: "bold",
                  width: "180px",
                },
                "& .license-value": {
                  flex: 1,
                },
              }}
            >
              <Box className="license-row">
                <Typography className="license-label">Trip No</Typography>
                <Typography
                  className="license-value"
                  sx={{ fontFamily: "monospace" }}
                >
                  3
                </Typography>
              </Box>
              <Box className="license-row">
                <Typography className="license-label">Ticket No</Typography>
                <Typography
                  className="license-value"
                  sx={{ fontFamily: "monospace" }}
                >
                  NED/25/01/04/1
                </Typography>
              </Box>
              <Box className="license-row">
                <Typography className="license-label">Category</Typography>
                <Typography
                  className="license-value"
                  sx={{ fontFamily: "monospace" }}
                >
                  Undersirable Braking
                </Typography>
              </Box>
              <Box className="license-row">
                <Typography className="license-label">
                  Root Cause Category
                </Typography>
                <Typography
                  className="license-value"
                  sx={{ fontFamily: "monospace" }}
                >
                  FSB
                </Typography>
              </Box>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog} variant="contained">
              Close
            </Button>
          </DialogActions>
        </Dialog> */}
      </div>

      {trainRunning && oemOpenTicketCounts && (
        <div
          className="moving-train"
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
        >
          <img
            src="/assets/images/train_side.png"
            alt="Moving Train"
            className="train-image"
          />
          {oemOpenTicketCounts &&
            oemOpenTicketCounts
              .filter((item) => item.openTickets >= 0)
              .map((item, index) => (
                <div
                  className="message"
                  key={index}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  {item.firm}{" "}
                  <span style={{ color: "grey" }}>Overall Open Tickets -</span>{" "}
                  <Small
                    bgcolor={bgPrimary}
                    onClick={() => handleShowAlert(item)}
                  >
                    {item.openTickets}
                  </Small>
                </div>
              ))}
        </div>
      )}

      {loading ? (
        <Typography variant="h6">Loading...</Typography>
      ) : (
        <>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between", // Align all content to the right
              alignItems: "center",
              pt: 4,
              pb: 1,
            }}
          >
            {/* Left Content */}
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              {/* Add your left content here */}
              {/* To Date */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2", // Darker blue for text, ensuring visibility on light background
                  backgroundColor: "#C2EFEB", // Soft light blue background
                  p: "4px 8px", // Padding around text for better spacing
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                Last Data As On -{" "}
                <span style={{ color: "grey" }}>
                  {lastTripDate && lastTripDate.trim() !== ""
                    ? lastTripDate
                    : "No Data"}
                </span>
              </Typography>
            </Box>
            {/* Right Content */}
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              {/* Zone */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2", // Blue color for Zone
                  backgroundColor: "#e3f2fd", // Light blue background for better visibility
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                Zone - <span style={{ color: "grey" }}>{filterZone.code}</span>
              </Typography>

              {/* Division */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#d32f2f", // Red color for Division
                  backgroundColor: "#ffebee", // Light red background for better visibility
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                Division -{" "}
                <span style={{ color: "grey" }}>{filterDivision.code}</span>
              </Typography>

              {/* From Date */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#388e3c", // Green color for From Date
                  backgroundColor: "#e8f5e9", // Light green background
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                From - <span style={{ color: "grey" }}>{fromDate}</span>
              </Typography>

              {/* To Date */}
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2", // Blue color for To Date
                  backgroundColor: "#e3f2fd", // Light blue background for better visibility
                  p: "4px 8px", // Padding around text
                  borderRadius: "4px", // Rounded corners for the background
                }}
              >
                To - <span style={{ color: "grey" }}>{toDate}</span>
              </Typography>

              {/* Filter Button */}
              <Button
                color="primary"
                variant="contained"
                size="small" // Smaller button
                sx={{
                  display: "flex",
                  alignItems: "center",
                  padding: "4px 8px", // Adjust padding for smaller size
                  fontSize: "0.8rem", // Optional: Adjust font size
                }}
                onClick={handleFilterClick}
              >
                <FilterListIcon />
                <span
                  style={{ paddingLeft: "8px", textTransform: "capitalize" }}
                >
                  Filter
                </span>
              </Button>
            </Box>
          </Box>

          <DashboardCards
            dashBoardCountData={dashBoardCountData}
            fromDate={fromDate}
            toDate={toDate}
          />
          <Grid container spacing={1} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
              <PieChartMajorStation
                majorIncidentsStationWise={majorIncidentsStationWise}
                fromDate={fromDate}
                toDate={toDate}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
              <PieChartMajorLoco
                majorIncidentsLocoWise={majorIncidentsLocoWise}
                fromDate={fromDate}
                toDate={toDate}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
              <PieChartMajorCause
                majorIncidentsCauseWise={majorIncidentsCauseWise}
                fromDate={fromDate}
                toDate={toDate}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
              <PieChartMajorDivision
                majorIncidentsDivisionWise={majorIncidentsDivisionWise}
                fromDate={fromDate}
                toDate={toDate}
              />
            </Grid>
          </Grid>

          <Grid container spacing={1} sx={{ mb: 1 }}>
            {data?.map((item, index) => (
              <Grid item xs={12} key={index}>
                <Card sx={{ px: 1, py: 1 }}>
                  {/* <Paper elevation={1} sx={{ px: 3, py: 2 ,mb:1}}> */}
                  <Title>{item.chartTitle}</Title>
                  <SubTitle>
                    Total: &nbsp;
                    <span style={{ fontWeight: "bold", color: "black" }}>
                      {item.total}
                    </span>
                  </SubTitle>
                  {/* </Paper> */}
                  <IncidentDashboardPieChart
                    data={item}
                    chartId={index}
                    fromDate={fromDate}
                    toDate={toDate}
                  />
                </Card>
              </Grid>
            ))}
            {/* {monthlyTripData && monthlyTripData.length > 0 && (
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Card sx={{ px: 3, py: 3 }}>
                  <Title>Monthly Total Trips </Title>
                  <IncidentDashboardBarChart
                    height="300px"
                    data={monthlyTripData}
                    chartId={1}
                  />
                </Card>
              </Grid>
            )} */}

            {yeardata && yeardata.length > 0 && (
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Card sx={{ px: 3, py: 3 }}>
                  {/* <Title>Monthly Incidents</Title> */}
                  <IncidentDashboardBarChart
                    height="300px"
                    data={yeardata}
                    chartId={1}
                  />
                </Card>
              </Grid>
            )}

            {/* {monthlyData && monthlyData.length > 0 && (
              <Grid item xs={12} sm={12} md={12} lg={12}>
                <Card sx={{ px: 3, py: 3 }}>
                  <Title>Monthly Unique Tickets</Title>
                  <IncidentDashboardBarChart
                    height="300px"
                    data={monthlyData}
                    chartId={1}
                  />
                </Card>
              </Grid>
            )} */}
            <Grid item xs={12} sm={12} md={12} lg={12}>
              <Card sx={{ px: 3, py: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6">Alerts</Typography>
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        label="From Date"
                        renderInput={(props) => (
                          <TextField {...props} required size="small" />
                        )}
                        value={alertFromDate ? dayjs(alertFromDate) : null}
                        onChange={(newValue) =>
                          handleAlertDateChange("from", newValue)
                        }
                        name="alertFromDate"
                        format="DD-MM-YYYY"
                        maxDate={dayjs()}
                      />
                    </LocalizationProvider>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        label="To Date"
                        renderInput={(props) => (
                          <TextField {...props} required size="small" />
                        )}
                        value={alertToDate ? dayjs(alertToDate) : null}
                        onChange={(newValue) =>
                          handleAlertDateChange("to", newValue)
                        }
                        name="alertToDate"
                        format="DD-MM-YYYY"
                        minDate={alertFromDate ? dayjs(alertFromDate) : null}
                        maxDate={dayjs()}
                      />
                    </LocalizationProvider>
                  </Box>
                </Box>
                <Grid container spacing={1} sx={{ mb: 1 }}>
                  <Grid item xs={12}>
                    <Box
                      sx={{ display: "flex", justifyContent: "space-between" }}
                    >
                      {/* <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }}>
                        <Title>SPAD</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {spareCount}
                          </Typography>
                        )}
                      </Card> */}
                      <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }} onClick={() => handleCardClick("Head On Collision")} style={{ cursor: "pointer" }}>
                        <Title>Head On Collision</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {headOnCollisionCount}
                          </Typography>
                        )}
                      </Card>
                      <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }} onClick={() => handleCardClick("Rear End Collision")} style={{ cursor: "pointer" }}>
                        <Title>Rear End Collision</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {rearEndCollisionCount}
                          </Typography>
                        )}
                      </Card>
                      <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }} onClick={() => handleCardClick("SOS (Loco)")} style={{ cursor: "pointer" }}>
                        <Title>SOS (Loco)</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {sosLocoCount}
                          </Typography>
                        )}
                      </Card>
                      <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }} onClick={() => handleCardClick("SOS (Station)")} style={{ cursor: "pointer" }}>
                        <Title>SOS (Station)</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {sosStationCount}
                          </Typography>
                        )}
                      </Card>
                      <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }} onClick={() => handleCardClick("Override Mode")} style={{ cursor: "pointer" }}>
                        <Title>Override Mode</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {overrideModeCount}
                          </Typography>
                        )}
                      </Card>
                      <Card sx={{ px: 3, py: 3, flex: 1, mx: 1 }} onClick={() => handleCardClick("Trip Mode")} style={{ cursor: "pointer" }}>
                        <Title>Trip Mode</Title>
                        {isAlertLoading ? (
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "2.5rem",
                            }}
                          >
                            <CircularProgress size={24} />
                          </Box>
                        ) : (
                          <Typography variant="h4" color="primary">
                            {tripModeCount}
                          </Typography>
                        )}
                      </Card>

                    </Box>
                    {/* Code end here ! */}

                  </Grid>
                </Grid>
                {/*  */}
              </Card>
            </Grid>
          </Grid>
        </>
      )}

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="error"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      <Dialog
        open={dashBoardFilter}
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
                      getOptionLabel={(option) => option.code}
                      value={filterZone || null} // Ensure division is not undefined
                      onChange={handleZoneChange}
                      disabled={true}
                      renderInput={(params) => (
                        <TextField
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
                      getOptionLabel={(option) => option.code}
                      value={filterDivision || null} // Ensure division is not undefined
                      onChange={handleDivisionChange}
                      disabled={divisionDisable}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Division"
                          variant="outlined"
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="Start Date"
                          renderInput={(props) => (
                            <TextField {...props} required />
                          )}
                          value={filterFromDate ? dayjs(filterFromDate) : null}
                          onChange={handleFromDateChange}
                          name="fromDate"
                          format="DD-MM-YYYY"
                          maxDate={dayjs()}
                        />
                      </LocalizationProvider>
                    </FormControl>
                  </Grid>
                  <Grid item xs={6}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="End Date"
                          renderInput={(props) => (
                            <TextField {...props} required />
                          )}
                          value={filterToDate ? dayjs(filterToDate) : null}
                          onChange={handleToDateChange}
                          name="toDate"
                          format="DD-MM-YYYY"
                          minDate={
                            filterFromDate ? dayjs(filterFromDate) : null
                          }
                          maxDate={dayjs()}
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



      <Dialog
        open={openLocoMovementDialog}
        onClose={() => setOpenLocoMovementDialog(false)}
        maxWidth="xl"
        fullWidth
      >
        <DialogTitle>
          {locoFilterType} - Loco Movement Details
          <IconButton
            aria-label="close"
            onClick={() => setOpenLocoMovementDialog(false)}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          <LocoMovementCard
            filterType={locoFilterType}
            locoMovementData={locoMovementData}
            loading={locoMovementLoading}
          />
        </DialogContent>
      </Dialog>

      <div>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
      <Grid item xs={12} sm={12} md={12} lg={12}>
        <Card sx={{ px: 3, py: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h6">Average Time Taken for Closing Ticket</Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="From Date"
                  renderInput={(props) => (
                    <TextField {...props} required size="small" />
                  )}
                  value={closingTimeFromDate ? dayjs(closingTimeFromDate) : null}
                  onChange={(newValue) =>
                    handleClosingTimeDateChange("from", newValue)
                  }
                  name="closingTimeFromDate"
                  format="DD-MM-YYYY"
                  maxDate={dayjs()}
                />
              </LocalizationProvider>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="To Date"
                  renderInput={(props) => (
                    <TextField {...props} required size="small" />
                  )}
                  value={closingTimeToDate ? dayjs(closingTimeToDate) : null}
                  onChange={(newValue) =>
                    handleClosingTimeDateChange("to", newValue)
                  }
                  name="closingTimeToDate"
                  format="DD-MM-YYYY"
                  minDate={closingTimeFromDate ? dayjs(closingTimeFromDate) : null}
                  maxDate={dayjs()}
                />
              </LocalizationProvider>
            </Box>
          </Box>

          {/* Time visualization will go here */}
          {isAvgClosingLoading ? (
            <Typography variant="body2">Loading average closing time...</Typography>
          ) : avgClosingData ? (
            <Box sx={{ mt: 2 }}>
              <Typography variant="h4" color="primary">
                {avgClosingData.formatted}
              </Typography>
              {/* <Typography variant="subtitle1">
                (Average: {avgClosingData.avgDays?.toFixed(2)} days)
              </Typography> */}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No data available for the selected date range.
            </Typography>
          )}
        </Card>
      </Grid>


    </Container>
  );
};

export default DashboardAnalytics;
