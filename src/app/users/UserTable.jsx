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
  Card,
  CardContent,
  TextField,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Switch,
  Grid,
  TableContainer,
  Paper,
  Stack,
  FormControl,
  MenuItem,
  InputLabel,
  Select,
  CircularProgress,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import FilterListIcon from "@mui/icons-material/FilterList";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useState, useEffect, useCallback } from "react";
import { Span } from "app/components/Typography";
import UserForm from "./UserForm";
import axios from "axios.js";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import XLSX from "xlsx";
// import ReallocationLogs from '../customer/ReallocationLogs';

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
  },
  "& tbody td": {
    padding: theme.spacing(1),
    textAlign: "center",
  },
  "& tbody tr:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "& tbody tr:hover": {
    backgroundColor: theme.palette.action.focus,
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

const UserTable = (props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [roles, setroles] = useState([]);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [successStatus, setSuccessStatus] = useState();
  const [buttonDisableState, setButtonDisableState] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState();
  const [id, setId] = useState();
  const [openDialog, setOpenDialog] = useState(false);
  const [designationId, setDesignationId] = useState(0);
  const [designationName, setDesignationName] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [userFilter, setUserFilter] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [successAlertText, setSuccessAlertText] = useState();
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [disableText, setDisableText] = useState();
  const [status, setAccountStatus] = useState(false);
  const [zoneId, setZoneId] = useState(0);
  const [zoneName, setZoneName] = useState("");
  const [divisionId, setDivisionId] = useState(0);
  const [divisionName, setDivisionName] = useState("");
  const [firmId, setFirmId] = useState(0);
  const [firmName, setFirmName] = useState("");
  const [firm, setFirm] = useState([]);
  const [roleName, setRoleName] = useState("");
  const [roleId, setRoleId] = useState(0);
  const [tableLoading, setTableLoading] = useState(true);
  const [zones, setZones] = useState([]);
  // const [zoneId, setZoneId] = useState(0
  const [divisions, setDivisions] = useState([]);
  const [statusFilter, setStatusFilter] = useState(0);
  const [openPermissionFilter, setOpenPermissionFilter] = useState(0);
  const [closePermissionFilter, setClosePermissionFilter] = useState(0);
  const [readPermissionFilter, setReadPermissionFilter] = useState(0);
  const [writePermissionFilter, setWritePermissionFilter] = useState(0);
  const [designations, setDesignations] = useState([]);
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  var role_name = sessionData.role?.name;

  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchdesignation = async () => {
      try {
        const response = await axios.get("/designation/");

        setDesignations(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchdesignation();
  }, []); // Empty dependency array to run effect only once when component mounts

  const handleButtonClick = (id) => {
    //console.log('id', id);
    setButtonFormState(true);
    setId(id);
  };
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };
  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchRole = async () => {
      try {
        const response = await axios.get("/role/");

        setroles(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchRole();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchFirm = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get("/firm/", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        setFirm(response.data.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    };
    fetchFirm();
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

  const handleDelete = async () => {
    setLoading(true); // Start loading
    try {
      const token = serviceToken;

      // Call API to delete the designation
      const response = await axios.delete(`/user/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        setSuccessStatus("User Deleted Successfully.");
        setOpenSuccessAlert(true);

        // Re-fetch the designation list after successful deletion
        await getUserList(selectedId); // Ensure `userId` is available
      } else {
        setOpenErrorAlert(true);
      }
    } catch (error) {
      console.error("Error deleting record:", error);
      setOpenErrorAlert(true);
    } finally {
      setLoading(false);
      handleCloseDialog();
    }
  };

  const handleFilterClose = () => {
    // setShowFilterCard(!showFilterCard);
    setUserFilter(false);
  };

  const handleDisableClick = (id, status) => {
    if (status === true) {
      setAccountStatus(false);
      setDisableText("Are you Sure,you want to disable this user");
    } else {
      setAccountStatus(true);
      setDisableText("Are you sure, you want to enable this User?");
    }
    setButtonDisableState(true);
    setId(id);
  };

  const [data, setData] = useState([]);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const pull_data = (data) => {
    setButtonFormState(data.form);

    setButtonDisableState(data.form);
    setId(0);
    setUserId(0);
    const table_reload = data.table;
    if (table_reload) {
      getUserList();
    }
  };

  const handleDisableClose = (event, reason) => {
    if (reason && reason == "backdropClick") return;
    setButtonDisableState(false);
  };

  const handleDisableAllow = async () => {
    try {
      const token = serviceToken;
      const response = await axios.put(
        "/user/",
        { id: id, status: status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status == 200) {
        setButtonDisableState(false);
        if (status === false) {
          setSuccessAlertText("User Disabled.");
        } else {
          setSuccessAlertText("User Enabled.");
        }

        setOpenSuccessAlert(true);
        getUserList();
      }
    } catch (error) {
      setButtonDisableState(false);
      setOpenErrorAlert(true);
      getUserList();
    }
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  useEffect(() => {
    if (props.reload) {
      getUserList();
    }
  }, [props.reload]);

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getUserList();
  };

  // const sessionData = JSON.parse(localStorage.getItem("sessionData"));

  useEffect(() => {
    const sessionData = JSON.parse(localStorage.getItem("sessionData"));
    if (sessionData && sessionData.id) {
      setUserId(sessionData.id);
    }
  }, []);

  const serviceToken = JSON.parse(localStorage.getItem("token"));

  async function getUserList() {
    const token = serviceToken;

    try {
      const response = await axios.get("/user/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (
        response.data.data[0].status === "400" ||
        response.data.data[0].status === undefined
      ) {
        setData({});
      } else {
        setTableLoading(false);
        setData(response?.data?.data);
      }
    } catch (error) {
      console.log(error);
    }
  }
  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(
      (item) =>
        item.name.toLowerCase().includes(lowercasedFilter) ||
        item.email.toLowerCase().includes(lowercasedFilter) ||
        item.designation?.name.toLowerCase().includes(lowercasedFilter) ||
        item.zone?.code.toLowerCase().includes(lowercasedFilter) ||
        item.division?.code.toLowerCase().includes(lowercasedFilter) ||
        item.firm?.name.toLowerCase().includes(lowercasedFilter) ||
        item.role?.name.toLowerCase().includes(lowercasedFilter) ||
        (item.contact_no &&
          item.contact_no.toLowerCase().includes(lowercasedFilter)) ||
        (item.status === true && "active".includes(lowercasedFilter)) || // Check for "active"
        (item.status === false && "inactive".includes(lowercasedFilter)) // Check for "inactive"
    );
    setFilteredData(filteredData);
  }, [searchQuery, data]);

  const filterResult = (query, data) => {
    return data.filter((item) => {
      const matchRole = query.roleName
        ? item.role?.name?.toLowerCase().includes(query.roleName.toLowerCase())
        : true;
      const matchZone = query.zoneName
        ? item.zone?.code?.toLowerCase().includes(query.zoneName.toLowerCase())
        : true;

      const matchDivision = query.divisionName
        ? item.division?.code
            ?.toLowerCase()
            .includes(query.divisionName.toLowerCase())
        : true;

      const matchFirm = query.firmName
        ? item.firm?.name?.toLowerCase().includes(query.firmName.toLowerCase())
        : true;

      const matchName = query.name
        ? item.name?.toLowerCase().includes(query.name.toLowerCase())
        : true;

      const matchDesignation = query.designationName
        ? item.designation?.name
            ?.toLowerCase()
            .includes(query.designationName.toLowerCase())
        : true;

      const matchStatus =
        query.status === "active"
          ? item.status === true
          : query.status === "inactive"
          ? item.status === false
          : true;
      const matchOpenPermission =
        query.openPermission === "yes"
          ? item.openPermission === true
          : query.openPermission === "no"
          ? item.openPermission === false
          : true;
      const matchClosePermission =
        query.closePermission === "yes"
          ? item.closePermission === true
          : query.closePermission === "no"
          ? item.closePermission === false
          : true;

      const matchReadPermission =
        query.readPermission === "yes"
          ? item.readPermission === true
          : query.readPermission === "no"
          ? item.readPermission === false
          : true;

      const matchWritePermission =
        query.writePermission === "yes"
          ? item.writePermission === true
          : query.writePermission === "no"
          ? item.writePermission === false
          : true;

      return (
        matchZone &&
        matchDivision &&
        matchFirm &&
        matchName &&
        matchDesignation &&
        matchStatus &&
        matchRole &&
        matchOpenPermission &&
        matchClosePermission &&
        matchReadPermission &&
        matchWritePermission
      );
    });
  };
  const handleFilterSubmit = () => {
    const searchQueryObj = {
      zoneName,
      divisionName,
      firmName,
      roleName,
      designationName,
      openPermission: openPermissionFilter,
      closePermission: closePermissionFilter,
      readPermission: readPermissionFilter,
      writePermission: writePermissionFilter,
      status: statusFilter || "", // Ensure status is a string
      searchQuery: searchQuery || "", // General search query
    };

    const filteredList = filterResult(searchQueryObj, data); // Apply the filter
    setFilteredData(filteredList); // Update filtered data state
    handleFilterClose(); // Close the dialog
  };

  const exportToExcel = () => {
    try{
    let today = new Date();
    let date;
    date = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(today);

    date = date.replace(/\//g, "-");
    date = date.replace(/,/g, "");

    const dataToExport = [
      [
        "S.No.",
        "Name",
        "Designation",
        "Email",
        "Contact",
        "Zone",
        "Division",
        "Firm",
        // 'Shed',
        "Open Permission",
        "Close Permission",
        "Read Permission",
        "Write Permission",
        "Role",
        "Status",
      ],
      ...data.map(
        (
          {
            name,
            designation,
            email,
            contact,
            zone,
            division,
            firm,
            // shed,
            openPermission,
            closePermission,
            readPermission,
            writePermission,
            role,
            status,
          },
          index
        ) => [
          index + 1, // Use index + 1 for a sequential count
          name || "",
          designation?.name || "",
          email || "",
          contact || "",
          zone?.code || "",
          division?.name || "",
          firm?.name || "",
          // shed?.name || '',
          openPermission ? "Yes" : "No" || "",
          closePermission ? "Yes" : "No" || "",
          readPermission ? "Yes" : "No" || "",
          writePermission ? "Yes" : "No" || "",
          role?.name || "",
          status ? "Active" : "Inactive" || "",
        ]
      ),
    ];

    const sessionData = JSON.parse(localStorage.getItem("sessionData"));
    const user_role = sessionData.role;
    const name = sessionData.name;

    const ws = XLSX.utils.aoa_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    XLSX.writeFile(wb, name + " - " + "Users List " + date + ".xlsx");
  } catch(error){
    setExcelDownloadLoading(false);
  } finally{
    setExcelDownloadLoading(false);
  }
  };

  const handleFilterClick = () => {
    // setShowFilterCard(!showFilterCard);
    setUserFilter(true);
  };

  const exportToPDF = async () => {
    let today = new Date();
    let date =
      today.getDate() +
      "-" +
      parseInt(today.getMonth() + 1) +
      "-" +
      today.getFullYear();

    const rows = await preparePDFData(data);

    const doc = new jsPDF({ orientation: "l" });

    var width = doc.internal.pageSize.getWidth();
    doc.text("User Lists", width / 2, 20, { align: "center" });

    doc.autoTable({
      head: [
        [
          "S.No.",
          "Name",
          "Designation",
          "Email",
          "Contact",
          "Division",
          "Firm",
          "Shed",
          "Open Permission",
          "Close Permission",
          "Read Permission",
          "Write Permission",
          "Role",
          "Status",
        ],
      ],
      body: rows,
      startY: 30,
    });
    doc.save("UserList Pdf " + date + ".pdf");
  };

  const preparePDFData = async (data) => {
    // Process and prepare the data here
    const rows = [];
    data.forEach((item, index) => {
      rows.push([
        index + 1,
        item.name,
        item.designation?.name || "",
        item.email,
        item.contact,
        item.division?.name || "",
        item.firm?.name || "",
        item.shed?.name || "",
        item.openPermission,
        item.closePermission,
        item.readPermission,
        item.writePermission,
        item.role?.name || "",
        item.status,
      ]);
    });

    return rows;
  };

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "flex-end", marginTop: "-3%" , gap:1}}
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
          style={{ width: "200px" }}
          value={searchQuery}
          onChange={handleSearch}
        />
      </Box>
      <br />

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
                    width="50"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    SNo.
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Name
                  </TableCell>
                  <TableCell
                    align="center"
                    width="150"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Designation
                  </TableCell>
                  <TableCell
                    align="center"
                    width="250"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Email
                  </TableCell>
                  <TableCell
                    align="center"
                    width="100"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Contact
                  </TableCell>
                  <TableCell
                    align="center"
                    width="120"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Zone
                  </TableCell>
                  <TableCell
                    align="center"
                    width="120"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Division
                  </TableCell>
                  <TableCell
                    align="center"
                    width="100"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Firm
                  </TableCell>
                  <TableCell
                    align="center"
                    width="150"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Open Permission
                  </TableCell>
                  <TableCell
                    align="center"
                    width="150"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Close Permission
                  </TableCell>
                  <TableCell
                    align="center"
                    width="150"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Read Permission
                  </TableCell>
                  <TableCell
                    align="center"
                    width="150"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Write Permission
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Role
                  </TableCell>
                  <TableCell
                    align="center"
                    width="100"
                    sx={{ border: "1px solid #ddd" }}
                  >
                    Status
                  </TableCell>
                  {/* <TableCell
                    align="center"
                    width="120"
                    style={{ position: 'sticky', right: 0 }}
                  >
                    Action
                  </TableCell> */}
                  {role_name !== "ROLE_SUPER_USER" && (
                    <TableCell
                      align="center"
                      width="120"
                      style={{ position: "sticky", right: 0 }}
                    >
                      Action
                    </TableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {tableLoading ? (
                  <TableRow>
                    <TableCell colSpan={15} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : filteredData && filteredData.length > 0 ? (
                  filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map(
                      (
                        {
                          name,
                          email,
                          contact,
                          designation,
                          status,
                          zone,
                          division,
                          firm,
                          role,
                          openPermission,
                          closePermission,
                          readPermission,
                          writePermission,
                          id,
                        },
                        index
                      ) => (
                        <TableRow key={id || index}>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {page * rowsPerPage + index + 1}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {name}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {designation ? designation.name : ""}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {email}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {contact}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {zone ? zone?.code : ""}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {division ? division?.code : ""}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {firm ? firm?.name : ""}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {openPermission ? "Yes" : "No"}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {closePermission ? "Yes" : "No"}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {readPermission ? "Yes" : "No"}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {writePermission ? "Yes" : "No"}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {role ? role.name : ""}
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                          >
                            {status ? "Active" : "Inactive"}
                          </TableCell>
                          {role_name !== "ROLE_SUPER_USER" && (
                          <TableCell
                            align="center"
                            sx={{ border: "1px solid #ddd" }}
                            style={{
                              position: "sticky",
                              right: 0,
                              background: "white",
                            }}
                          >
                            <Stack direction={"row"}>
                              <IconButton
                                onClick={() => handleButtonClick(id)}
                                sx={{ paddingLeft: "0", paddingRight: "0" }}
                              >
                                <Tooltip title="Edit">
                                  <Icon color="success">edit</Icon>
                                </Tooltip>
                              </IconButton>
                              <Tooltip title="Disable User Account">
                                <Switch
                                  checked={status === true}
                                  color="secondary"
                                  onChange={() =>
                                    handleDisableClick(id, status)
                                  }
                                  disabled={userId === id}
                                />
                              </Tooltip>
                              <IconButton
                                onClick={() => handleOpenDialog(id)}
                                sx={{ paddingLeft: "0", paddingRight: "0" }}
                              >
                                <Tooltip title="Delete">
                                  <Icon color="warning">delete</Icon>
                                </Tooltip>
                              </IconButton>
                            </Stack>
                          </TableCell>
                          )}
                        </TableRow>
                      )
                    )
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} align="center">
                      No data available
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
            justifyContent: "flex-end",
            marginTop: "10px",
          }}
        >
          <CustomTablePagination
            rowsPerPageOptions={[10, 25, 50, 100]}
            colSpan={3}
            count={
              filteredData && filteredData.length > 0 ? filteredData.length : 0
            }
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

      <UserForm
        buttonFormState={buttonFormState}
        userId={id}
        func={pull_data}
        title="Edit User"
      />

      <Dialog
        open={buttonDisableState}
        onClose={handleDisableClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{disableText}</DialogTitle>

        <DialogActions>
          <Button
            onClick={handleDisableAllow}
            autoFocus
            className="btn btn-success"
          >
            Yes
          </Button>
          <Button
            onClick={handleDisableClose}
            variant="contained"
            className="btn btn-primary"
          >
            No
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="confirm-delete-dialog"
        aria-describedby="confirm-delete-dialog-description"
      >
        {/* <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle> */}
        <DialogContent>
          <DialogContentText
            id="confirm-delete-dialog-description"
            sx={{ fontWeight: "bold", color: "black" }}
          >
            Are you sure you want to delete this designation?.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleCloseDialog}
            className="bg-danger"
            disabled={loading}
            variant="contained"
          >
            No
          </Button>
          <Button
            onClick={handleDelete}
            autoFocus
            disabled={loading}
            variant="contained"
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Yes"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={userFilter}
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
                  {/* Zone Dropdown */}
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="zone-label">Select Zone</InputLabel>
                      <Select
                        labelId="zone-label"
                        id="zoneId"
                        value={zoneId}
                        onChange={(e) => {
                          const selectedZone = zones.find(
                            (zone) => zone.id === e.target.value
                          );
                          setZoneId(selectedZone ? selectedZone.id : 0);
                          setZoneName(selectedZone ? selectedZone.code : "");
                        }}
                        label="Select Zone"
                        fullWidth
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

                  {/* Division Dropdown */}
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="division-label">
                        Select Division
                      </InputLabel>
                      <Select
                        labelId="division-label"
                        id="divisionId"
                        value={divisionId}
                        onChange={(e) => {
                          const selectedDivision = divisions.find(
                            (division) => division.id === e.target.value
                          );
                          setDivisionId(
                            selectedDivision ? selectedDivision.id : 0
                          );
                          setDivisionName(
                            selectedDivision ? selectedDivision.code : ""
                          );
                        }}
                        label="Select Division"
                        fullWidth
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

                  {/* Firm Dropdown */}
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="firm-label">Select Firm</InputLabel>
                      <Select
                        labelId="firm-label"
                        id="firmId"
                        value={firmId}
                        onChange={(e) => {
                          const selectedFirm = firm.find(
                            (f) => f.id === e.target.value
                          );
                          setFirmId(selectedFirm ? selectedFirm.id : 0);
                          setFirmName(selectedFirm ? selectedFirm.name : "");
                        }}
                        label="Select Firm"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {firm.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="demo-select-small-label">
                        {" "}
                        Select Role
                      </InputLabel>
                      <Select
                        labelId="demo-select-small-label"
                        id="demo-select-small"
                        name="role"
                        value={roleId}
                        label="Select Role"
                        onChange={(e) => {
                          const selectedRole = roles.find(
                            (role) => role.id === e.target.value
                          );
                          setRoleId(selectedRole ? selectedRole.id : 0);
                          setRoleName(selectedRole ? selectedRole.name : "");
                        }}
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {roles.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Designation TextField */}
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="demo-select-small-label">
                        {" "}
                        Select Designation
                      </InputLabel>
                      <Select
                        labelId="demo-select-small-label"
                        id="demo-select-small"
                        name="designation"
                        value={designationId}
                        onChange={(e) => {
                          const selectedDesignation = designations.find(
                            (designation) => designation.id === e.target.value
                          );
                          setDesignationId(
                            selectedDesignation ? selectedDesignation.id : 0
                          );
                          setDesignationName(
                            selectedDesignation ? selectedDesignation.name : ""
                          );
                        }}
                        label="Select Designation"

                        // fullWidth
                        // errorMessages={['this field is required', 'Please Select Designation']}
                      >
                        <MenuItem value={0}>All</MenuItem>
                        {designations.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Status Dropdown */}
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="status-label">Select Status</InputLabel>
                      <Select
                        labelId="status-label"
                        id="status"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        label="Select Status"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="openpermission-label">
                        Select OpenPermission
                      </InputLabel>
                      <Select
                        labelId="openpermission-label"
                        id="openpermission"
                        value={openPermissionFilter}
                        onChange={(e) =>
                          setOpenPermissionFilter(e.target.value)
                        }
                        label="Select OpenPermission"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        <MenuItem value="yes">Yes</MenuItem>
                        <MenuItem value="no">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="closepermission-label">
                        Select ClosePermission
                      </InputLabel>
                      <Select
                        labelId="closepermission-label"
                        id="closepermission"
                        value={closePermissionFilter}
                        onChange={(e) =>
                          setClosePermissionFilter(e.target.value)
                        }
                        label="Select ClosePermission"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        <MenuItem value="yes">Yes</MenuItem>
                        <MenuItem value="no">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="readpermission-label">
                        Select ReadPermission
                      </InputLabel>
                      <Select
                        labelId="readpermission-label"
                        id="readpermission"
                        value={readPermissionFilter}
                        onChange={(e) =>
                          setReadPermissionFilter(e.target.value)
                        }
                        label="Select ReadPermission"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        <MenuItem value="yes">Yes</MenuItem>
                        <MenuItem value="no">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item lg={4}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="writepermission-label">
                        Select WritePermission
                      </InputLabel>
                      <Select
                        labelId="writepermission-label"
                        id="writepermission"
                        value={writePermissionFilter}
                        onChange={(e) =>
                          setWritePermissionFilter(e.target.value)
                        }
                        label="Select WritePermission"
                        fullWidth
                      >
                        <MenuItem value={0}>All</MenuItem>
                        <MenuItem value="yes">Yes</MenuItem>
                        <MenuItem value="no">No</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Submit and Cancel Buttons */}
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

      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          {successAlertText}
        </Alert>
      </Snackbar>

      <Snackbar
        open={openErrorAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: "100%" }}>
          Failed to delete user
        </Alert>
      </Snackbar>
    </>
  );
};

export default UserTable;
