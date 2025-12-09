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
  Button,
  CircularProgress,
  TableContainer,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  TextField,

} from "@mui/material";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import CloseIcon from "@mui/icons-material/Close";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useState, useEffect, useCallback } from "react";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import axios, { baseUrl } from "axios.js";
import MuiAlert from "@mui/material/Alert";
import * as React from "react";
import "jspdf-autotable";
import XLSX from "xlsx";
import "./style.css";
import STCASForm from "./STCASForm";
import { dataTool } from "echarts";
import { el } from "date-fns/locale";
import { LoadingButton } from "@mui/lab";
import { Span } from "app/components/Typography";
import Swal from "sweetalert2";
import MaintenanceFilter from './MaintenanceFilter';
import FilterListIcon from '@mui/icons-material/FilterList';




const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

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

const STCASTable = (props) => {
  const [page, setPage] = useState(0);
  const [originalData, setOriginalData] = useState([]); // Store unfiltered data
  const [stationaryPage, setStationaryPage] = useState(0);
  const [stationaryRowsPerPage, setStationaryRowsPerPage] = useState(7);

  const [fstationaryData, setFStationaryData] = useState([]);

  const [fonboardData, setFOnboardData] = useState([]);
  const [fmiscellaneousData, setFMiscellaneousData] = useState([]);

  const [onboardPage, setOnboardPage] = useState(0);
  const [onboardRowsPerPage, setOnboardRowsPerPage] = useState(7);

  const [miscPage, setMiscPage] = useState(0);
  const [miscRowsPerPage, setMiscRowsPerPage] = useState(7);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [stationKavachData, setStationaryKavachData] = useState([]);
  const [onboardKavachData, setonBoardKavachData] = useState([]);
  const [miscellaneousKavachData, setMiscellaneousKavachData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState("");
  const [data, setData] = useState([]);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [loading, setLoading] = useState(false);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [tableLoading, setTableLoading] = useState(true);
  const [id, setId] = useState();
  const [stationaryData, setStationaryData] = useState([]);
  const [onboardData, setOnboardData] = useState([]);
  const [miscData, setMiscData] = useState([]);
  const [activeStep, setActiveStep] = useState(0); // Default to StationaryKavach

  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  var role_name = sessionData.role.name;
  const [stCastEdit, setStCastEdit] = useState(null);
  const [stCastTitle, setStCastFormTitle] = useState("Add New STCAST");
  const [stCastRemark, setStCastRemark] = useState("");
  const [open1, setOpen1] = useState(false);
  const [remarkincident, setRemarkIncident] = useState("");

  // filter//
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterValues, setFilterValues] = useState({
    maintenanceType: '',
    year: '',
    frequency: ''
  });
  const maintenanceTypes = ['Stationary Kavach', 'Onboard Kavach', 'Miscellaneous'];
  //end 
  

  const handleStationaryPageChange = (event, newPage) => {
    setStationaryPage(newPage);
  };

  const handleStationaryRowsPerPageChange = (event) => {
    setStationaryRowsPerPage(parseInt(event.target.value, 10));
    setStationaryPage(0); // Reset to first page when rows per page changes
  };

  const handleOnboardPageChange = (event, newPage) => {
    setOnboardPage(newPage);
  };

  const handleOnboardRowsPerPageChange = (event) => {
    setOnboardRowsPerPage(parseInt(event.target.value, 10));
    setOnboardPage(0); // Reset to first page when rows per page changes
  };

  const handleMiscPageChange = (event, newPage) => {
    setMiscPage(newPage);
  };

  const handleMiscRowsPerPageChange = (event) => {
    setMiscRowsPerPage(parseInt(event.target.value, 10));
    setMiscPage(0); // Reset to first page when rows per page changes
  };

  // const handleChangePage = (_, newPage) => {
  //   setPage(newPage);
  // };

  useEffect(() => {
    getMaintenanceList();
  }, []);

  const steps = ["Stationary Kavach", "Onboard Kavach", "Miscellaneous"];

  useEffect(() => {
    getMaintenanceList();
  }, []);
  async function getMaintenanceList() {
    const token = serviceToken;
    const params = {
      page: page,
      size: 1000,
      // sort:'tripDate,desc',
      searchQuery: searchQuery,
    };

    try {
      const response = await axios.get(`/maint/getmaintenance`, {
        params: params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (
        response.data.status === "400" ||
        response.data.status === undefined
      ) {
        setStationaryData([]);
        setOnboardData([]);
        setMiscData([]);
      } else {
        setLoading(false);
        setTableLoading(false);
        const data = response?.data?.data?.content || [];
        setStationaryData(
          data.filter((item) => item.maintType === "Stationary Kavach")
        );
        setFStationaryData(
          data.filter((item) => item.maintType === "Stationary Kavach")
        );
        setOnboardData(
          data.filter((item) => item.maintType === "Onboard Kavach")
        );
        setFOnboardData(
          data.filter((item) => item.maintType === "Onboard Kavach")
        );
        setMiscData(data.filter((item) => item.maintType === "Miscellaneous"));
        setFMiscellaneousData(
          data.filter((item) => item.maintType === "Miscellaneous")
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleStepChange = (index) => {
    setActiveStep(index); // Update active step
    if (index === 0) {
      setStationaryPage(0);
      setStationaryData(stationaryData);
    } else if (index === 1) {
      setOnboardPage(0);
      setOnboardData(onboardData);
    } else if (index === 2) {
      setMiscPage(0);
      setMiscellaneousKavachData(miscData);
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedRow(null);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    // setPage(0);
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
        border: 1px solid ${theme.palette.mode === "dark" ? grey[800] : grey[200]
      };
        border-radius: 6px; 
        background-color: transparent;
        color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
        transition: all 100ms ease;
    
        &:hover {
          background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[50]
      };
          border-color: ${theme.palette.mode === "dark" ? grey[600] : grey[300]
      };
        }
    
        &:focus {
          outline: 3px solid ${theme.palette.mode === "dark" ? blue[400] : blue[200]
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
        border: 1px solid ${theme.palette.mode === "dark" ? grey[800] : grey[200]
      };
        color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
        transition: all 100ms ease;
    
        > svg {
          font-size: 22px;
        }
    
        &:hover {
          background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[50]
      };
          border-color: ${theme.palette.mode === "dark" ? grey[600] : grey[300]
      };
        }
    
        &:focus {
          outline: 3px solid ${theme.palette.mode === "dark" ? blue[400] : blue[200]
      };
          border-color: ${blue[400]};
        }
    
        &:disabled {
          opacity: 0.3;
          &:hover {
            border: 1px solid ${theme.palette.mode === "dark" ? grey[800] : grey[200]
      };
            background-color: transparent;
          }
        }
      }
      `
  );

  const exportToExcel = (activeStep) => {
    let headers = [];
    let data = [];

    // Define headers and data based on activeStep value
    if (activeStep === 0) {
      // Assuming activeStep 0 is for the 'onboard' table
      headers = [
        "S.No.",
        "Zone",
        "Division",
        "Station",
        "Year",
        "Period",
        "Date",
        "Time",
        "Brief Description",
      ];
      data = stationaryData.map((row, index) => [
        index + 1,
        row.stnId?.division?.zone?.code,
        row.stnId?.division?.code || "-",
        row.stnId?.code || "-",
        row.year,
        row.frequency,
        formatDate(row?.createdAt),
        formatTime(row?.createdAt),
        row.briefDesc,
        // 'View'  // Placeholder for action
      ]);
    } else if (activeStep === 1) {
      // Assuming activeStep 1 is for the 'stationary' table
      headers = [
        "S.No.",
        "Zone",
        "Loco No",
        "Year",
        "Period",
        "Date",
        "Time",
        "Brief Description",
      ];
      data = onboardData.map((row, index) => [
        index + 1,
        row.stnId?.division?.zone?.code,
        row?.locoId?.locoNo || "-",
        row.year,
        row.frequency,
        formatDate(row?.createdAt),
        formatTime(row?.createdAt),
        row.briefDesc,
      ]);
    } else if (activeStep === 2) {
      // Assuming activeStep 2 is for the 'miscellaneous' table
      headers = [
        "S.No.",
        "Zone",
        "Division",
        "Station",
        "Year",
        "Period",
        "Date",
        "Time",
        "Brief Description",
      ];
      data = miscData.map((row, index) => [
        index + 1,
        row.stnId?.division?.zone?.code,
        row.stnId?.division?.code,
        row.stnId?.code,
        row.year,
        row.frequency,
        formatDate(row?.createdAt),
        formatTime(row?.createdAt),
        row.briefDesc,
        // 'View'  // Placeholder for action
      ]);
    }

    // Create a worksheet and workbook
    const ws = XLSX.utils.aoa_to_sheet([headers, ...data]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      wb,
      ws,
      `${activeStep === 0
        ? "Onboard"
        : activeStep === 1
          ? "Stationary"
          : "Miscellaneous"
      } Data`
    );

    // Export to Excel
    XLSX.writeFile(
      wb,
      `${activeStep === 0
        ? "Stationary "
        : activeStep === 1
          ? "onBoard"
          : "miscellaneous"
      }data.xlsx`
    );
  };

  // filter //
  const handleFilterOpen = () => {
    setFilterOpen(true);
  };

  const handleFilterClose = () => {
    setFilterOpen(false);
  };

  const handleFilterChange = (name, value) => {
    setFilterValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilterSubmit = () => {
    // Filter your data based on filterValues
    const filteredStationary = fstationaryData.filter(item =>
      (filterValues.maintenanceType ? item.maintType === filterValues.maintenanceType : true) &&
      (filterValues.year ? item.year.toString() === filterValues.year.toString() : true) &&
      (filterValues.frequency ? item.frequency === filterValues.frequency : true)
    );

    const filteredOnboard = fonboardData.filter(item =>
      (filterValues.maintenanceType ? item.maintType === filterValues.maintenanceType : true) &&
      (filterValues.year ? item.year.toString() === filterValues.year.toString() : true) &&
      (filterValues.frequency ? item.frequency === filterValues.frequency : true)
    );

    const filteredMisc = fmiscellaneousData.filter(item =>
      (filterValues.maintenanceType ? item.maintType === filterValues.maintenanceType : true) &&
      (filterValues.year ? item.year.toString() === filterValues.year.toString() : true) &&
      (filterValues.frequency ? item.frequency === filterValues.frequency : true)
    );

    setStationaryData(filteredStationary);
    setOnboardData(filteredOnboard);
    setMiscData(filteredMisc);

    // Reset pagination
    setStationaryPage(0);
    setOnboardPage(0);
    setMiscPage(0);

    handleFilterClose();
  };

  const handleResetFilters = () => {
    setFilterValues({
      maintenanceType: '',
      year: '',
      frequency: ''
    });
    setStationaryData(fstationaryData);
    setOnboardData(fonboardData);
    setMiscData(fmiscellaneousData);
    setStationaryPage(0);
    setOnboardPage(0);
    setMiscPage(0);
  };
  // end //

  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();

    const filteredData = (data) =>
      data.filter(
        (item) =>
          item.stnId?.division?.zone?.code
            ?.toLowerCase()
            ?.includes(lowercasedFilter) ||
          item.stnId?.division?.code
            ?.toLowerCase()
            ?.includes(lowercasedFilter) ||
          item.stnId?.code?.toLowerCase()?.includes(lowercasedFilter) ||
          item.locoId?.locoNo?.toLowerCase()?.includes(lowercasedFilter) ||
          item.year?.toString().toLowerCase()?.includes(lowercasedFilter) ||
          item.frequency
            ?.toString()
            .toLowerCase()
            ?.includes(lowercasedFilter) ||
          item.maintType?.toLowerCase()?.includes(lowercasedFilter) ||
          item.briefDesc?.toLowerCase()?.includes(lowercasedFilter)
      );

    if (activeStep === 0) {
      const result = filteredData(fstationaryData);
      setStationaryData(result); // Ensure it's an array (empty or with data)
      // setStationaryData(filteredData(stationaryData));
    } else if (activeStep === 1) {
      setOnboardData(filteredData(fonboardData));
    } else if (activeStep === 2) {
      setMiscData(filteredData(fmiscellaneousData));
    }
  }, [searchQuery, activeStep, setSearchQuery]); // Dependencies ensure filtering happens when searchQuery or activeStep changes

  const handleSearch = (event) => {
    const value = event.target.value;
    if (value === "") {
      getMaintenanceList();
    }
    setSearchQuery(value);
    setStationaryPage(0);
    setOnboardPage(0);
    setMiscPage(0);
  };

  useEffect(() => {
    if (props.reload) {
      getMaintenanceList();
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getMaintenanceList();
  };
  const serviceToken = JSON.parse(localStorage.getItem("token"));

  const handleButtonClick = (id) => {
    setButtonFormState(true);
    setId(id);
  };

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    const table_reload = data.table;
    if (table_reload) {
      getMaintenanceList();
    }
  };

  const handleActionClick = (row) => {
    console.log("Row Data", row);
    setSelectedRow(row);
    setDialogOpen(true);
  };

  const handleEdtBtnClick = (incident) => {
    setStCastEdit(incident);
    setButtonFormState(true);
    // setReloadChild(false);
    setStCastFormTitle("Update STCAST");
  };

  const handleOpenIncident = (id) => {
    setStCastRemark(id);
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
          .delete(`/stCast/${incidentId}`, {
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

  const handlestCastRemarkSubmit = async () => {
    const data = {
      stCast: { id: stCastRemark },
      remarks: remarkincident,
    };

    try {
      // Make the API call to add the remark
      const token = serviceToken;
      const response = await axios.post("/stCast/addStCast/Remark/", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      // If the response is successful, show a success message
      // setSuccess(response.data.message);

      var responseVar = response.data;

      if (responseVar.status === 200) {
        setOpen1(false); // Close dialog after submitting
        setStCastRemark("");
        setRemarkIncident("");

        Swal.fire("Remarks Added!", "Your remarks has been added.", "success");

        // setReloadChild(true);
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

  const handleRemarkChange = (event) => {
    setRemarkIncident(event.target.value);
  };
  const handleCloseIncident = () => {
    setOpen1(false);
  };

  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime);

    // Extracting date in dd-mm-yyyy format
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    // Extracting time in hh:mm:ss format
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
  };
  const formatDate = (dateTime) => {
    const date = new Date(dateTime);

    // Extracting date in dd-mm-yyyy format
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };
  const formatTime = (dateTime) => {
    const date = new Date(dateTime);

    // Extracting time in hh:mm:ss format
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <>
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "-3%",
            gap: 1,
          }}
        >
          <Tooltip title="Export to Excel">
            <Button
              color="primary"
              onClick={() => exportToExcel(activeStep)}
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
              onClick={handleFilterOpen}
              variant="outlined"
              startIcon={<FilterListIcon />}
              sx={{ textTransform: "none" }}
            >
              Filter
            </Button>
          </Tooltip>
          <Tooltip title="Reset Filters">
            <Button
              color="error"
              onClick={handleResetFilters}
              variant="outlined"
              startIcon={<Icon>restart_alt</Icon>}
              sx={{ textTransform: "none", ml: 1 }}>
              Refresh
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
        <br />
      </Box>

      {/* <STCASForm
        buttonFormState={buttonFormState}
        func={pull_data}
        incident={stCastEdit}
        userId={id}
        title={stCastTitle}
      /> */}
      {buttonFormState && (
        <STCASForm
          buttonFormState={buttonFormState}
          func={pull_data}
          incident={stCastEdit} // ✅ full row data
          userId={id}
          title={stCastTitle}
        />
      )}

      <Box width="100%">
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{ marginBottom: "20px" }}
        >
          {steps.map((label, index) => (
            <Step key={label} onClick={() => handleStepChange(index)}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        <Box width="100%" minHeight="50vh">
          {/* Stationary Data Table */}
          {activeStep === 0 && (
            <>
              <TableContainer
                component={Paper}
                sx={{ maxHeight: 600, overflow: "auto" }}
              >
                <StyledTable>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" width="50">
                        S.No.
                      </TableCell>
                      <TableCell align="center" width="120">
                        Zone
                      </TableCell>
                      <TableCell align="center" width="120">
                        Division
                      </TableCell>
                      <TableCell align="center" width="120">
                        Station
                      </TableCell>
                      <TableCell align="center" width="100">
                        Year
                      </TableCell>
                      <TableCell align="center" width="100">
                        Period
                      </TableCell>
                      <TableCell align="center" width="100">
                        Date
                      </TableCell>
                      <TableCell align="center" width="100">
                        Time
                      </TableCell>
                      <TableCell align="center" width="600">
                        Brief Description
                      </TableCell>
                      <TableCell align="center" width="180" sx={{
                        position: "sticky",
                        right: 0,
                        backgroundColor: "white",
                        zIndex: 1,

                      }}>
                        Action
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
                    ) : stationaryData.length > 0 ? ( // Ensure there's data before mapping
                      stationaryData
                        .slice(
                          stationaryPage * stationaryRowsPerPage,
                          (stationaryPage + 1) * stationaryRowsPerPage
                        )
                        .map((row, index) => (
                          <TableRow key={index}>
                            <TableCell align="center">
                              {stationaryPage * stationaryRowsPerPage +
                                index +
                                1}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.division?.zone?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.division?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.year || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.frequency || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.createdAt ? formatDate(row.createdAt) : "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.createdAt ? formatTime(row.createdAt) : "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.briefDesc || "-"}
                            </TableCell>
                            <TableCell align="center" sx={{

                              position: "sticky",
                              right: 0,
                              background: "white",
                            }}>
                              <IconButton
                                onClick={() => handleActionClick(row)}
                              >
                                <Tooltip title="View">
                                  <RemoveRedEyeIcon sx={{ color: "blue" }} />
                                </Tooltip>
                              </IconButton>

                              {role_name !== "ROLE_SUPER_USER" && (
                                <IconButton
                                  onClick={() => handleEdtBtnClick(row)}
                                  sx={{ paddingLeft: "0", paddingRight: "3" }}
                                >
                                  <Tooltip title="Edit">
                                    <Icon color="success">edit</Icon>
                                  </Tooltip>
                                </IconButton>
                              )}

                              {/* {row &&
                                row?.status && */}
                              {
                                role_name !== "ROLE_OEM" && (
                                  <IconButton
                                    onClick={() => handleOpenIncident(row.id)}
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
                            </TableCell>
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell align="center" colSpan={10}>
                          No Data Available
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </StyledTable>
              </TableContainer>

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
                      onClick={handlestCastRemarkSubmit}
                    >
                      <Icon>send</Icon>
                      <Span sx={{ pl: 1, textTransform: "capitalize" }}>
                        Submit
                      </Span>
                    </LoadingButton>
                  </Grid>
                </DialogActions>
              </Dialog>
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
                  count={stationaryData.length}
                  rowsPerPage={stationaryRowsPerPage}
                  page={stationaryPage}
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
                  onPageChange={handleStationaryPageChange}
                  onRowsPerPageChange={handleStationaryRowsPerPageChange}
                />
              </Box>
            </>
          )}

          {/* Onboard Data Table */}
          {activeStep === 1 && (
            <>
              <TableContainer
                component={Paper}
                sx={{ maxHeight: 600, overflow: "auto" }}
              >
                <StyledTable>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" width="50">
                        S.No.
                      </TableCell>
                      <TableCell align="center" width="120">
                        Zone
                      </TableCell>
                      <TableCell align="center" width="120">
                        Loco No
                      </TableCell>
                      <TableCell align="center" width="120">
                        Year
                      </TableCell>
                      <TableCell align="center" width="120">
                        Period
                      </TableCell>
                      <TableCell align="center" width="120">
                        Date
                      </TableCell>
                      <TableCell align="center" width="120">
                        Time
                      </TableCell>
                      <TableCell align="center" width="400">
                        Brief Description
                      </TableCell>
                      <TableCell align="center" width="150">
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableLoading ? (
                      <TableRow>
                        <TableCell colSpan={9} align="center">
                          <CircularProgress />
                        </TableCell>
                      </TableRow>
                    ) : onboardData.length > 0 ? (
                      onboardData
                        .slice(
                          onboardPage * onboardRowsPerPage,
                          (onboardPage + 1) * onboardRowsPerPage
                        )
                        .map((row, index) => (
                          <TableRow key={index}>
                            <TableCell align="center">
                              {onboardPage * onboardRowsPerPage + index + 1}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.division?.zone?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row?.locoId?.locoNo || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.year || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.frequency || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.createdAt ? formatDate(row.createdAt) : "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.createdAt ? formatTime(row.createdAt) : "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.briefDesc || "-"}
                            </TableCell>
                            <TableCell align="center">
                              <IconButton
                                onClick={() => handleActionClick(row)}
                              >
                                <Tooltip title="View">
                                  <RemoveRedEyeIcon sx={{ color: "blue" }} />
                                </Tooltip>
                              </IconButton>
                            </TableCell>
                            {/* Handle edit Button */}
                            {role_name !== "ROLE_SUPER_USER" && (
                              <IconButton
                                onClick={() => handleEdtBtnClick(row)}
                                sx={{ paddingLeft: "0", paddingRight: "3" }}
                              >
                                <Tooltip title="Edit">
                                  <Icon color="success">edit</Icon>
                                </Tooltip>
                              </IconButton>
                            )}



                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell align="center" colSpan={9}>
                          No Data Available
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </StyledTable>
              </TableContainer>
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
                  count={onboardData.length}
                  rowsPerPage={onboardRowsPerPage}
                  page={onboardPage}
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
                  onPageChange={handleOnboardPageChange}
                  onRowsPerPageChange={handleOnboardRowsPerPageChange}
                />
              </Box>
            </>
          )}

          {/* Miscellaneous Data Table */}
          {activeStep === 2 && (
            <>
              <TableContainer
                component={Paper}
                sx={{ maxHeight: 600, overflow: "auto" }}
              >
                <StyledTable>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center" width="50">
                        S.No.
                      </TableCell>
                      <TableCell align="center" width="120">
                        Zone
                      </TableCell>
                      <TableCell align="center" width="120">
                        Division
                      </TableCell>
                      <TableCell align="center" width="120">
                        Station
                      </TableCell>
                      <TableCell align="center" width="120">
                        Year
                      </TableCell>
                      <TableCell align="center" width="120">
                        Period
                      </TableCell>
                      <TableCell align="center" width="120">
                        Date
                      </TableCell>
                      <TableCell align="center" width="120">
                        Time
                      </TableCell>
                      <TableCell align="center" width="600">
                        Brief Description
                      </TableCell>
                      <TableCell align="center" width="150">
                        Action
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
                    ) : miscData.length > 0 ? (
                      miscData
                        .slice(
                          miscPage * miscRowsPerPage,
                          (miscPage + 1) * miscRowsPerPage
                        )
                        .map((row, index) => (
                          <TableRow key={index}>
                            <TableCell align="center">
                              {miscPage * miscRowsPerPage + index + 1}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.division?.zone?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.division?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.stnId?.code || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.year || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.frequency || "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.createdAt ? formatDate(row.createdAt) : "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.createdAt ? formatTime(row.createdAt) : "-"}
                            </TableCell>
                            <TableCell align="center">
                              {row.briefDesc || "-"}
                            </TableCell>
                            <TableCell align="center">
                              <IconButton
                                onClick={() => handleActionClick(row)}
                              >
                                <Tooltip title="View">
                                  <RemoveRedEyeIcon sx={{ color: "blue" }} />
                                </Tooltip>
                              </IconButton>
                            </TableCell>
                            {role_name !== "ROLE_SUPER_USER" && (
                              <IconButton
                                onClick={() => handleEdtBtnClick(row)}
                                sx={{ paddingLeft: "0", paddingRight: "3" }}
                              >
                                <Tooltip title="Edit">
                                  <Icon color="success">edit</Icon>
                                </Tooltip>
                              </IconButton>
                            )}
                          </TableRow>
                        ))
                    ) : (
                      <TableRow>
                        <TableCell align="center" colSpan={10}>
                          No Data Available
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </StyledTable>
              </TableContainer>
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
                  count={miscData.length}
                  rowsPerPage={miscRowsPerPage}
                  page={miscPage}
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
                  onPageChange={handleMiscPageChange}
                  onRowsPerPageChange={handleMiscRowsPerPageChange}
                />
              </Box>
            </>
          )}
        </Box>

        <Dialog
          open={dialogOpen}
          onClose={handleCloseDialog}
          fullWidth
          maxWidth="md"
        >
          <DialogTitle>Station Kavach Maintenance Details</DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
          <hr />
          <DialogContent>
            {selectedRow && (
              <>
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
                      <TableCell style={{ borderBottom: "none" }}>
                        Zone:{" "}
                        <strong>
                          {selectedRow.stnId?.division?.zone?.code}
                        </strong>
                      </TableCell>
                      {activeStep !== 1 && (
                        <TableCell style={{ borderBottom: "none" }}>
                          Division:{" "}
                          <strong>{selectedRow.stnId?.division?.code}</strong>
                        </TableCell>
                      )}

                      {/* Show Station only when activeStep is NOT 1 */}
                      {activeStep !== 1 && (
                        <TableCell style={{ borderBottom: "none" }}>
                          Station: <strong>{selectedRow?.stnId?.name}</strong>
                        </TableCell>
                      )}
                    </TableRow>
                    <TableRow>
                      {activeStep !== 0 && activeStep !== 2 && (
                        <TableCell style={{ borderBottom: "none" }}>
                          Loco:{" "}
                          <strong>{selectedRow?.locoId?.locoNo || "-"}</strong>
                        </TableCell>
                      )}
                      {/* <TableCell style={{ borderBottom: 'none' }}>Loco : <strong>{selectedRow?.locoId?.locoNo || '-'}</strong></TableCell> */}
                      <TableCell style={{ borderBottom: "none" }}>
                        Year : <strong>{selectedRow?.year || "-"}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Frequency: <strong>{selectedRow.frequency}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        Maintenance Type :{" "}
                        <strong>{selectedRow?.maintType}</strong>
                      </TableCell>
                      <TableCell style={{ borderBottom: "none" }}>
                        Date:{" "}
                        <strong>
                          {formatDateTime(selectedRow?.createdAt)}
                        </strong>
                      </TableCell>
                      <TableRow></TableRow>
                    </TableRow>
                  </Table>
                  <Table style={{ width: "100%" }}>
                    <TableRow>
                      <TableCell style={{ borderBottom: "none" }}>
                        {" "}
                        Brief Description :{" "}
                        <strong>{selectedRow?.briefDesc}</strong>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      {selectedRow?.fileUrl &&
                        selectedRow.fileUrl.trim() !== "" && (
                          <TableCell style={{ borderBottom: "none" }}>
                            <span style={{ display: "inline-block" }}>
                              Document:
                            </span>
                            <a
                              href={`${baseUrl}${selectedRow.fileUrl.substring(
                                selectedRow.fileUrl.indexOf("resources")
                              )}`}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                marginLeft: "8px",
                                color: "green",
                                fontWeight: "bold",
                                textDecoration: "none",
                                display: "inline-block",
                              }}
                            >
                              <Tooltip title="Open">
                                <Typography
                                  variant="body2"
                                  style={{
                                    marginLeft: "8px",
                                    display: "inline-block",
                                  }}
                                >
                                  {selectedRow.fileName}
                                </Typography>
                              </Tooltip>
                            </a>
                          </TableCell>
                        )}
                    </TableRow>
                  </Table>
                </Paper>

                <Grid container spacing={2}>
                  {/* Checkpoints Card */}
                  <Grid item xs={12}>
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h6"
                          gutterBottom
                          sx={{ display: "flex" }}
                        >
                          Check Points : &nbsp; <p>{selectedRow?.maintType}</p>
                        </Typography>
                        <div
                          style={{
                            maxHeight: "300px", // Set the desired height
                            overflowY: "auto", // Enable vertical scrolling
                          }}
                        >
                          <Table stickyHeader>
                            <TableHead>
                              <TableRow>
                                <TableCell>
                                  <strong>S. No.</strong>
                                </TableCell>
                                <TableCell>
                                  <strong>Name</strong>
                                </TableCell>
                                <TableCell>
                                  <strong>Remarks</strong>
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {selectedRow?.checkpoints?.map((item, index) => (
                                <TableRow key={index}>
                                  <TableCell>{index + 1}</TableCell>
                                  <TableCell>{item?.name}</TableCell>
                                  <TableCell>{item?.remarks}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Users Card */}
                  <Grid item xs={12}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          Railway Representative & OEM Representative
                        </Typography>
                        <div
                          style={{
                            maxHeight: "300px", // Set the desired height
                            overflowY: "auto", // Enable vertical scrolling
                          }}
                        >
                          <Table stickyHeader>
                            <TableHead>
                              <TableRow>
                                <TableCell>
                                  <strong>Name</strong>
                                </TableCell>
                                <TableCell>
                                  <strong>Designation</strong>
                                </TableCell>
                                <TableCell>
                                  <strong>UserType</strong>
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {selectedRow?.users?.map((item, index) => (
                                <TableRow key={index}>
                                  <TableCell>{item?.name}</TableCell>
                                  <TableCell>{item?.designation}</TableCell>
                                  <TableCell>{item?.userType}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </>
            )}
          </DialogContent>
          <DialogActions>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleCloseDialog}
              sx={{ mx: 0.5 }}
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
      <MaintenanceFilter
        open={filterOpen}
        onClose={handleFilterClose}
        onFilterSubmit={handleFilterSubmit}
        loading={loading}
        filterValues={filterValues}
        onFilterChange={handleFilterChange}
        maintenanceTypes={maintenanceTypes}
      />
    </>
  );
};

export default STCASTable;
