import {
  Box,
  Fab,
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
  TableContainer,
  Paper,
  Tooltip,
  CircularProgress,
  Stack,
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Divider,
  Backdrop,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import {
  TablePagination,
  tablePaginationClasses as classes,
} from "@mui/base/TablePagination";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import FilterListIcon from "@mui/icons-material/FilterList";
import FirstPageRoundedIcon from "@mui/icons-material/FirstPageRounded";
import LastPageRoundedIcon from "@mui/icons-material/LastPageRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useState, useEffect, useCallback, memo } from "react";
import { Span } from "app/components/Typography";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import * as React from "react";
import { Reorder } from "@mui/icons-material";

import jsPDF from "jspdf";
import "jspdf-autotable";
import XLSX from "xlsx";
import TagForm from "./TagForm";
import axios from "axios.js";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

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

const TagTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [buttonFormState, setButtonFormState] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [buttonState, setButtonState] = useState(false);

  const [disableText, setDisableText] = useState();
  const [sno, setSno] = useState();
  const [id, setId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [user_id, setUserId] = useState();
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [TagFilter, setTagFilter] = useState(false);
  const [data, setData] = useState([]);
  const [stations, setStations] = useState([]);
  const [stationName, setStationName] = useState("");
  const [tagNo, setTagNo] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  // const [failedRows, setFailedRows] = useState(null);
  // const [failedRowCount, setFailedRowCount] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);

  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  var role_name = sessionData?.role?.name;

  const pull_data = (data) => {
    setButtonFormState(data.form);
    setId(0);
    setSno(0);
    const table_reload = data.table;
    if (table_reload) {
      fetchTags();
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("excelSheet", file);

    setLoading(true);
    try {
      const token = serviceToken;

      const response = await axios.post("/tag/import/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = response.data;

      if (result.status === 200) {
        const message = result.data || "File uploaded successfully.";
        setUploadMessage(`File uploaded! ${message}`);

        // Fetch tags after successful upload and row insertion
        await fetchTags();

        // Show success dialog after fetching tags
        setOpenSuccessDialog(true);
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
      setIsUploading(false);
    }
  };

  const serviceToken = JSON.parse(localStorage.getItem("token"));

  async function fetchTags() {
    const token = serviceToken;
    try {
      setLoading(true);
      const response = await axios.get("/tag/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": `application/json`,
        },
      });

      const tagData = response.data.data;
      setData(tagData);

      const uniqueStations = Array.from(
        new Map(
          tagData
            .filter((item) => item.station?.id && item.station?.code)
            .map((item) => [
              item.station.id,
              { id: item.station.id, code: item.station.code },
            ])
        ).values()
      );

      setStations(uniqueStations);
      console.log("Stations:", uniqueStations);
      setTableLoading(false);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching tags:", error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTags();
  }, []);

  const handleFilterClick = () => {
    setTagFilter(true);
  };

  const handleFilterClose = () => {
    setTagFilter(false);
  };

  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedId(null);
  };

  const handleDelete = async () => {
    setLoading(true); // Start loading
    try {
      const token = serviceToken;

      // Call API to delete the tag
      const response = await axios.delete(`/tag/${selectedId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        setSuccessStatus("Tag Deleted Successfully.");
        setOpenSuccessAlert(true);

        // Re-fetch the tag list after successful deletion
        await fetchTags(); // Ensure this function is defined to fetch the updated list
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

  const 
  handleButtonClick = (id) => {
    setButtonFormState(true);
    setId(id);
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  useEffect(() => {
    const lowercasedFilter = searchQuery.toLowerCase();
    const filteredData = data.filter(
      (item) =>
        item?.station?.code?.toLowerCase().includes(lowercasedFilter) ||
        item?.tagNo?.toString().toLowerCase().includes(lowercasedFilter) ||
        item?.section?.toLowerCase().includes(lowercasedFilter) ||
        item?.roadNo?.toLowerCase().includes(lowercasedFilter) ||
        item?.section?.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredData(filteredData);
    setPage(0);
  }, [searchQuery, data]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const exportToExcel = () => {
    setExcelDownloadLoading(true);
    try {
      let today = new Date();
      let date =
        today.getDate() +
        "-" +
        parseInt(today.getMonth() + 1) +
        "-" +
        today.getFullYear();

      const dataToExport = [
        [
          "S.No.",
          "Stn",
          "Tag No",
          "Tag Type",
          "Lat",
          "Long",
          "Road No",
          "Section",
        ],
        ...data.map(
          (
            { station, tagNo, tagType, latitude, longitude, roadNo, section },
            index
          ) => [
            index + 1,
            station?.code || "",
            tagNo || "",
            tagType || "",
            latitude || "",
            longitude || "",
            roadNo || "",
            section || "",
          ]
        ),
      ];

      const ws = XLSX.utils.aoa_to_sheet(dataToExport);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

      XLSX.writeFile(wb, "Tag Table " + date + ".xlsx");
    } catch (error) {
      setExcelDownloadLoading(false);
    } finally {
      setExcelDownloadLoading(false);
    }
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
  const filterResult = (query, data) => {
    return data.filter((item) => {
      const matchStation = query.stationName
        ? item.station &&
          item.station.code
            ?.toLowerCase()
            .includes(query.stationName.toLowerCase())
        : true;

      return matchStation;
    });
  };

  const handleFilterSubmit = () => {
    const searchQueryObj = {
      stationName,
      searchQuery,
    };
    const filteredList = filterResult(searchQueryObj, data);
    setFilteredData(filteredList);
    setPage(0);
    handleFilterClose();
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "-3%",
          gap: 1,
        }}
      >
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

      {isUploading && (
        <Backdrop open sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
          <CircularProgress color="primary" />
        </Backdrop>
      )}

      {/* file upload successfully */}

      <Dialog
        open={openSuccessDialog}
        onClose={() => setOpenSuccessDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3, p: 2, textAlign: "center" },
          elevation: 6,
        }}
      >
        <Box display="flex" justifyContent="center" mt={2}>
          <CheckCircleIcon
            sx={{
              fontSize: 60,
              color: "success.main",
              backgroundColor: "success.light",
              borderRadius: "50%",
              p: 1.5,
            }}
          />
        </Box>

        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.25rem", mt: 1 }}>
          File Uploaded Successfully
        </DialogTitle>

        <DialogContent>
          <Typography variant="body1" color="text.secondary">
            {uploadMessage}
          </Typography>
        </DialogContent>

        <Divider />

        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            variant="contained"
            onClick={() => {
              setOpenSuccessDialog(false);
              setSearchQuery(""); // <== this forces re-run of filteredData effect
            }}
            sx={{ borderRadius: 2, textTransform: "none", px: 4 }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>

      <br />
      <Box width="100%" overflow="auto">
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
                    S.No
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Stn
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Tag No
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Tag Type
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Lat
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Long
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Road No
                  </TableCell>
                  <TableCell
                    align="center"
                    width="200"
                    sx={{ border: "1px solid black" }}
                  >
                    Section
                  </TableCell>
                  {role_name !== "ROLE_SUPER_USER" && (
                    <TableCell
                      align="center"
                      width="100"
                      sx={{
                        position: "sticky",
                        right: 0,
                        backgroundColor: "white", 
                        zIndex: 1, 
                        border: "1px solid black",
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
                  filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((item, index) => (
                      <TableRow key={index}>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {page * rowsPerPage + index + 1}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item.station.code}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item.tagNo}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item?.tagType}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item?.latitude}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item.longitude}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item?.roadNo}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ border: "1px solid black" }}
                        >
                          {item.section}
                        </TableCell>
                        {role_name !== "ROLE_SUPER_USER" && (
                          <TableCell
                            align="center"
                            style={{
                              position: "sticky",
                              right: 0,
                              background: "white",
                            }}
                            sx={{ border: "1px solid black" }}
                          >
                            <Stack direction="row" spacing={1}>
                              <IconButton
                                onClick={() => handleButtonClick(item.id)}
                                sx={{ paddingLeft: "0", paddingRight: "0" }}
                              >
                                <Tooltip title="Edit">
                                  <Icon color="success">edit</Icon>
                                </Tooltip>
                              </IconButton>
                              <IconButton
                                onClick={() => handleOpenDialog(item.id)}
                                sx={{ paddingLeft: "0", paddingRight: "0" }}
                              >
                                <Tooltip title="delete">
                                  <Icon color="warning">delete</Icon>
                                </Tooltip>
                              </IconButton>
                            </Stack>
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} align="center">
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
        sx={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}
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

      <TagForm
        buttonFormState={buttonFormState}
        sno={sno}
        userId={id}
        func={pull_data}
        title="Edit Tag"
      />
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="confirm-delete-dialog"
        aria-describedby="confirm-delete-dialog-description"
      >
        <DialogContent>
          <DialogContentText
            id="confirm-delete-dialog-description"
            sx={{ fontWeight: "bold", color: "black" }}
          >
            Are you sure you want to delete this Tag?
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
        open={TagFilter}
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
                  <Grid item lg={12}>
                    <FormControl sx={{ minWidth: 170 }} fullWidth>
                      <InputLabel id="select-station-label">
                        Select Station
                      </InputLabel>
                      <Select
                        labelId="select-station-label"
                        id="select-station"
                        value={stationName}
                        label="Select Station"
                        onChange={(e) => setStationName(e.target.value)}
                        fullWidth
                      >
                        <MenuItem value="">All</MenuItem>
                        {stations.map((station) => (
                          <MenuItem key={station.id} value={station.code}>
                            {station.code}
                          </MenuItem>
                        ))}
                      </Select>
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

      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          Deleted Successfully.
        </Alert>
      </Snackbar>

      <Snackbar
        open={openErrorAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: "100%" }}>
          Failed to delete Loco.
        </Alert>
      </Snackbar>
    </>
  );
};

export default TagTable;
