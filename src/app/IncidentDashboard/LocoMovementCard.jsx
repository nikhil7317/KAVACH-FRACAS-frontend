import React from "react";
import { useState, useEffect } from "react";
import {
  Grid,
  styled,
  Fab,
  Icon,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  TableContainer,
  Tooltip,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Card,
  CardContent,
  FormControl,
  MenuItem,
  Select,
  InputLabel,
  Autocomplete,
  Snackbar,
  Alert,
  Paper,
  CircularProgress,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { Span } from "app/components/Typography";
import { Breadcrumb, SimpleCard } from "app/components";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import jsPDF from "jspdf";
import "jspdf-autotable";
import XLSX from "xlsx";
import dayjs from "dayjs";
import FilterListIcon from "@mui/icons-material/FilterList";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LoadingButton } from "@mui/lab";
import CloseIcon from "@mui/icons-material/Close";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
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

const StyledTable = styled(Table)(({ theme }) => ({
  whiteSpace: "pre",
  boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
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
        outline: 3px solid ${theme.palette.mode === "dark" ? blue[400] : blue[200]};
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
        outline: 3px solid ${theme.palette.mode === "dark" ? blue[400] : blue[200]};
        border-color: ${blue[400]};
      }
  
      &:disabled {
        opacity: 0.3;
        &:hover {
          border: 1px solid ${theme.palette.mode === "dark" ? grey[800] : grey[200]};
          background-color: transparent;
        }
      }
    }
    `
);

const LocoMovementCard = ({ filterType, locoMovementData, loading }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [selectedRow, setSelectedRow] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [openColumnFilter, setOpenColumnFilter] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    if (locoMovementData && locoMovementData.length > 0) {
      setData(locoMovementData);
    } else {
      setData([]);
    }
  }, [locoMovementData]);

  const allColumns = [
    { key: "date", label: "Date" },
    { key: "time", label: "Time" },
    { key: "zoneId", label: "Zone" },
    { key: "divId", label: "Division" },
    { key: "stnNum", label: "StnCode" },
    { key: "nmsId", label: "NMS ID" },
    { key: "kv", label: "NMS Version" },
    { key: "oemId", label: "NMS OEM" },
    { key: "locoNum", label: "LocoID" },
    { key: "stnFrameNum", label: "StnFrameNum" },
    { key: "packetType", label: "PacketType" },
    { key: "locoFrameNum", label: "LocoFrameNum" },
    { key: "absLocation", label: "AbsLocation" },
    { key: "trainLen", label: "TrainLen" },
    { key: "locoSpeed", label: "LocoSpeed" },
    { key: "locoDir", label: "LocoDir" },
    { key: "emrStatus", label: "EMRStatus" },
    { key: "locoMode", label: "LocoMode" },
    { key: "rfid", label: "RFID" },
    { key: "tin", label: "TIN" },
    { key: "brakeMode", label: "BrakeMode" },
    { key: "locoRandNum", label: "LocoRandNum" },
    { key: "frameOffset", label: "FrameOffset" },
    { key: "locoSOS", label: "LocoSOS" },
    { key: "typOfSig", label: "TypOfSig" },
    { key: "sigDir", label: "SigDir" },
    { key: "lineNum", label: "LineNum" },
    { key: "curSigAsp", label: "CurSigAsp" },
    { key: "nxtSigAsp", label: "NxtSigAsp" },
    { key: "ma", label: "MA" },
    { key: "gradient", label: "Gradient" },
    { key: "appSigDist", label: "AppSigDist" },
    { key: "toSpeed", label: "TOSpeed" },
    { key: "toDistance", label: "ToDistance" },
    { key: "toReleaseDist", label: "TOReleaseDist" },
    { key: "allocFreqPair", label: "AllocFreqPair" },
    { key: "allocTDMASlot", label: "AllocTDMASlot" },
    { key: "stnRandNum", label: "StnRandNum" },
    { key: "emrGenSOS", label: "EmrGenSOS" },
    { key: "emrLocoSOS", label: "EmrLocoSOS" },
    { key: "profileId", label: "ProfileId" },
    { key: "staticProfileInfoUptoMA", label: "StaticProfileInfoUptoMA" },
  ];

  const [selectedColumns, setSelectedColumns] = useState(
    allColumns.map((col) => col.key)
  );

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleActionClick = (row) => {
    setSelectedRow(row);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedRow(null);
  };

  
  return (
    <Container>

      <SimpleCard>

        <Box width="100%">
          <Box width="100%" minHeight="50vh">
            <TableContainer
              component={Paper}
              sx={{
                borderTop: "2px solid wheat",
                minHeight: "50vh",
                maxHeight: 600,
                overflow: "auto",
              }}
            >
              <StyledTable>
                <TableHead>
                  <TableRow>
                    <TableCell
                      align="center"
                      width="50"
                      sx={{ border: "1px solid black" }}
                    >
                      S.No.
                    </TableCell>

                    {selectedColumns.includes("date") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        Date
                      </TableCell>
                    )}
                    {selectedColumns.includes("time") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        Time
                      </TableCell>
                    )}
                    {/* {selectedColumns.includes("zoneId") && (
                      <TableCell
                        align="center"
                        width="60"
                        sx={{ border: "1px solid black" }}
                      >
                        Zone
                      </TableCell>
                    )}
                    {selectedColumns.includes("divId") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        Division
                      </TableCell>
                    )} */}
                    {selectedColumns.includes("stnNum") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        StnCode
                      </TableCell>
                    )}
                    {selectedColumns.includes("nmsId") && (
                      <TableCell
                        align="center"
                        width="60"
                        sx={{ border: "1px solid black" }}
                      >
                        NMS ID
                      </TableCell>
                    )}
                    {selectedColumns.includes("kv") && (
                      <TableCell
                        align="center"
                        width="80"
                        sx={{ border: "1px solid black" }}
                      >
                        NMS Version
                      </TableCell>
                    )}
                    {selectedColumns.includes("oemId") && (
                      <TableCell
                        align="center"
                        width="80"
                        sx={{ border: "1px solid black" }}
                      >
                        NMS OEM
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoNum") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoID
                      </TableCell>
                    )}
                    {selectedColumns.includes("stnFrameNum") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        StnFrameNum
                      </TableCell>
                    )}
                    {selectedColumns.includes("packetType") && (
                      <TableCell
                        align="center"
                        width="110"
                        sx={{ border: "1px solid black" }}
                      >
                        PacketType
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoFrameNum") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoFrameNum
                      </TableCell>
                    )}
                    {selectedColumns.includes("absLocation") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        AbsLocation
                      </TableCell>
                    )}
                    {selectedColumns.includes("trainLen") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        TrainLen
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoSpeed") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoSpeed
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoDir") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoDir
                      </TableCell>
                    )}
                    {selectedColumns.includes("emrStatus") && (
                      <TableCell
                        align="center"
                        width="130"
                        sx={{ border: "1px solid black" }}
                      >
                        EMRStatus
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoMode") && (
                      <TableCell
                        align="center"
                        width="140"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoMode
                      </TableCell>
                    )}
                    {selectedColumns.includes("rfid") && (
                      <TableCell
                        align="center"
                        width="50"
                        sx={{ border: "1px solid black" }}
                      >
                        RFID
                      </TableCell>
                    )}
                    {selectedColumns.includes("tin") && (
                      <TableCell
                        align="center"
                        width="50"
                        sx={{ border: "1px solid black" }}
                      >
                        TIN
                      </TableCell>
                    )}
                    {selectedColumns.includes("brakeMode") && (
                      <TableCell
                        align="center"
                        width="80"
                        sx={{ border: "1px solid black" }}
                      >
                        BrakeMode
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoRandNum") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoRandNum
                      </TableCell>
                    )}
                    {selectedColumns.includes("frameOffset") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        FrameOffset
                      </TableCell>
                    )}
                    {selectedColumns.includes("locoSOS") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        LocoSOS
                      </TableCell>
                    )}
                    {selectedColumns.includes("typOfSig") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        TypOfSig
                      </TableCell>
                    )}
                    {selectedColumns.includes("sigDir") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        SigDir
                      </TableCell>
                    )}
                    {selectedColumns.includes("lineNum") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        LineNum
                      </TableCell>
                    )}
                    {selectedColumns.includes("curSigAsp") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        CurSigAsp
                      </TableCell>
                    )}
                    {selectedColumns.includes("nxtSigAsp") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        NxtSigAsp
                      </TableCell>
                    )}
                    {selectedColumns.includes("ma") && (
                      <TableCell
                        align="center"
                        width="60"
                        sx={{ border: "1px solid black" }}
                      >
                        MA
                      </TableCell>
                    )}
                    {selectedColumns.includes("gradient") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        Gradient
                      </TableCell>
                    )}
                    {selectedColumns.includes("appSigDist") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        AppSigDist
                      </TableCell>
                    )}
                    {selectedColumns.includes("toSpeed") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        TOSpeed
                      </TableCell>
                    )}
                    {selectedColumns.includes("toDistance") && (
                      <TableCell
                        align="center"
                        width="70"
                        sx={{ border: "1px solid black" }}
                      >
                        ToDistance
                      </TableCell>
                    )}
                    {selectedColumns.includes("toReleaseDist") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        TOReleaseDist
                      </TableCell>
                    )}
                    {selectedColumns.includes("allocFreqPair") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        AllocFreqPair
                      </TableCell>
                    )}
                    {selectedColumns.includes("allocTDMASlot") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        AllocTDMASlot
                      </TableCell>
                    )}
                    {selectedColumns.includes("stnRandNum") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        StnRandNum
                      </TableCell>
                    )}
                    {selectedColumns.includes("emrGenSOS") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        EmrGenSOS
                      </TableCell>
                    )}
                    {selectedColumns.includes("emrLocoSOS") && (
                      <TableCell
                        align="center"
                        width="100"
                        sx={{ border: "1px solid black" }}
                      >
                        EmrLocoSOS
                      </TableCell>
                    )}
                    {selectedColumns.includes("profileId") && (
                      <TableCell
                        align="center"
                        width="90"
                        sx={{ border: "1px solid black" }}
                      >
                        ProfileId
                      </TableCell>
                    )}
                    {selectedColumns.includes("staticProfileInfoUptoMA") && (
                      <TableCell
                        align="center"
                        width="150"
                        sx={{ border: "1px solid black" }}
                      >
                        StaticProfileInfoUptoMA
                      </TableCell>
                    )}

                    <TableCell
                      align="center"
                      width="70"
                      style={{
                        border: "1px solid black",
                        position: "sticky",
                        right: 0,
                      }}
                    >
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody height="auto">
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={selectedColumns.length + 2} align="center">
                        <CircularProgress />
                      </TableCell>
                    </TableRow>
                  ) : data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={selectedColumns.length + 2} align="center">
                        No data available
                      </TableCell>
                    </TableRow>
                  ) : (
                    data
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((row, index) => (
                        <TableRow key={index}>
                          <TableCell align="center" sx={{ border: "1px solid black" }}>
                            {page * rowsPerPage + index + 1}
                          </TableCell>

                          {selectedColumns.includes("date") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.date || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("time") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.time || "-"}
                            </TableCell>
                          )}
                          {/* {selectedColumns.includes("zoneId") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.zoneId || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("divId") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.divId || "-"}
                            </TableCell>
                          )} */}
                          {selectedColumns.includes("stnNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.stnNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("nmsId") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.nmsId || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("kv") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.kv || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("oemId") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.oemId || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("stnFrameNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.stnFrameNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("packetType") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.packetType || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoFrameNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoFrameNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("absLocation") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.absLocation || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("trainLen") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.trainLen || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoSpeed") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoSpeed || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoDir") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoDir || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("emrStatus") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.emrStatus || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoMode") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoMode || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("rfid") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.rfid || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("tin") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.tin || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("brakeMode") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.brakeMode || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoRandNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoRandNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("frameOffset") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.frameOffset || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("locoSOS") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.locoSOS || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("typOfSig") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.typOfSig || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("sigDir") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.sigDir || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("lineNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.lineNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("curSigAsp") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.curSigAsp || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("nxtSigAsp") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.nxtSigAsp || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("ma") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.ma || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("gradient") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.gradient || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("appSigDist") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.appSigDist || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("toSpeed") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.toSpeed || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("toDistance") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.toDistance || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("toReleaseDist") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.toReleaseDist || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("allocFreqPair") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.allocFreqPair || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("allocTDMASlot") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.allocTDMASlot || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("stnRandNum") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.stnRandNum || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("emrGenSOS") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.emrGenSOS || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("emrLocoSOS") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.emrLocoSOS || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("profileId") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.profileId || "-"}
                            </TableCell>
                          )}
                          {selectedColumns.includes("staticProfileInfoUptoMA") && (
                            <TableCell align="center" sx={{ border: "1px solid black" }}>
                              {row.staticProfileInfoUptoMA || "-"}
                            </TableCell>
                          )}

                          <TableCell
                            align="center"
                            sx={{
                              border: "1px solid black",
                              position: "sticky",
                              right: 0,
                              backgroundColor: "white",
                            }}
                          >
                            <Tooltip title="View Details">
                              <IconButton
                                color="primary"
                                onClick={() => handleActionClick(row)}
                              >
                                <RemoveRedEyeIcon />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))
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
              rowsPerPageOptions={[7, 25, 50, 100]}
              colSpan={3}
              count={data.length}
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

      {/* Column filter dialog */}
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

      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Kavach Loco Movement Details</DialogTitle>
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

        <DialogContent>
          {selectedRow && (
            <>
              <Paper
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: 1,
                  boxShadow: 2,
                  mb: 1,
                }}
              >
                <Table style={{ width: "100%" }}>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      StnCode: <strong>{selectedRow.stnNum || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      Date: <strong>{selectedRow.date || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoID: <strong>{selectedRow.locoNum || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      StnFrameNum: <strong>{selectedRow.stnFrameNum || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      PacketType: <strong>{selectedRow.packetType || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoFrameNum: <strong>{selectedRow.locoFrameNum || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      AbsLocation: <strong>{selectedRow.absLocation || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      TrainLen: <strong>{selectedRow.trainLen || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoSpeed: <strong>{selectedRow.locoSpeed || "-"}</strong> (kmph)
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoDir: <strong>{selectedRow.locoDir || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      EMRStatus: <strong>{selectedRow.emrStatus || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoMode: <strong>{selectedRow.locoMode || "-"}</strong>
                    </TableCell>
                  </TableRow>
                </Table>
              </Paper>

              <Paper
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: 1,
                  boxShadow: 2,
                  mb: 1,
                }}
              >
                <Table style={{ width: "100%" }}>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      RFID: <strong>{selectedRow.rfid || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      TIN: <strong>{selectedRow.tin || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      BrakeMode: <strong>{selectedRow.brakeMode || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoRandNum: <strong>{selectedRow.locoRandNum || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      FrameOffset: <strong>{selectedRow.frameOffset || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      LocoSOS: <strong>{selectedRow.locoSOS || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      TypOfSig: <strong>{selectedRow.typOfSig || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      SigDir: <strong>{selectedRow.sigDir || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      LineNum: <strong>{selectedRow.lineNum || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      CurSigAsp: <strong>{selectedRow.curSigAsp || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      NxtSigAsp: <strong>{selectedRow.nxtSigAsp || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      MA: <strong>{selectedRow.ma || "-"}</strong>
                    </TableCell>
                  </TableRow>
                </Table>
              </Paper>

              <Paper
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: 1,
                  boxShadow: 2,
                  mb: 1,
                }}
              >
                <Table style={{ width: "100%" }}>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      Gradient: <strong>{selectedRow.gradient || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      AppSigDist: <strong>{selectedRow.appSigDist || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      TOSpeed: <strong>{selectedRow.toSpeed || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      ToDistance: <strong>{selectedRow.toDistance || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      TOReleaseDist: <strong>{selectedRow.toReleaseDist || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      AllocFreqPair: <strong>{selectedRow.allocFreqPair || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      AllocTDMASlot: <strong>{selectedRow.allocTDMASlot || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      StnRandNum: <strong>{selectedRow.stnRandNum || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      EmrGenSOS: <strong>{selectedRow.emrGenSOS || "-"}</strong>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell style={{ borderBottom: "none" }}>
                      EmrLocoSOS: <strong>{selectedRow.emrLocoSOS || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      ProfileId: <strong>{selectedRow.profileId || "-"}</strong>
                    </TableCell>
                    <TableCell style={{ borderBottom: "none" }}>
                      StaticProfileInfoUptoMA: <strong>{selectedRow.staticProfileInfoUptoMA || "-"}</strong>
                    </TableCell>
                  </TableRow>
                </Table>
              </Paper>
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
    </Container>
  );
};

export default LocoMovementCard;