import * as React from 'react';
import {
  Button,
  Grid,
  Icon,
  styled,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Typography,
  Input,
  Card, TableBody, TableRow, Table, TableHead,
  CardContent, TextField,
  TableCell,
  Stack,
  TableContainer, Tabs, Tab,
  List,
  ListItem,
  ListItemIcon,

  IconButton,
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for toast notifications
import AddIcon from '@mui/icons-material/Add';
import { Autocomplete } from '@mui/material';
import { Span } from 'app/components/Typography';
import { useEffect, useState, memo } from 'react';
import { TextValidator, ValidatorForm } from 'react-material-ui-form-validator';
import axios from 'axios.js';
import dayjs from 'dayjs';
import DeleteIcon from "@mui/icons-material/Delete";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Snackbar from '@mui/material/Snackbar';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import RemoveIcon from '@mui/icons-material/Remove';
import MuiAlert from '@mui/material/Alert';
import './style.css';


const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const TextField_6 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const TextField_12 = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '0px'
}));

const STCASForm = (props) => {
  const { incident, title, func, userId, buttonFormState } = props;

  const [formData, setFormData] = useState({
    zoneId: '',
    divisionId: '',
    stationId: '',
    locoId: '',
    year: '',
    frequency: '',
    briefDesc: '',
    maintType: '',
  });
  const [doc, setDOC] = useState('');

  const [selectedTab, setSelectedTab] = useState(incident ? incident.maintType : "Stationary Kavach");
  // const [selectedObject, setSelectedObject] = useState();  // Default value, you can change it based on your logic
  const [fileMap, setFileMap] = useState({});
  // const [locoId, setLocoId] = useState(0);
  const [periodId, setPeriodId] = useState('');
  const [sections, setSections] = useState([]);
  const [stations, setStations] = useState([]);
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [user_id, setUserId] = useState();
  const [successStatus, setSuccessStatus] = useState();
  const [existingText, setExistingText] = useState();
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [oemList, setOEMList] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [zones, setZones] = useState([]);
  const [stationId, setStationId] = useState(null);
  const [divisionId, setDivisionId] = useState(null);
  const [zoneId, setZoneId] = useState(null);
  const [locolist, setlocolist] = useState([]);
  const [zoneDisable, setZoneDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const [year, setYear] = useState('');
  const [frequency, setFrequency] = useState("");
  const [period, setPeriod] = useState('');
  const [briefDesc, setBriefDescription] = useState("");
  const [selectedValue, setSelectedValue] = useState("");
  const [towerDetails, setTowerDetails] = useState([
    { id: 1, name: "", remarks: "" },
  ]);

  // State and Handlers
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };
  // const handleTabChange = (event, newValue) => {
  //   setSelectedTab(newValue);
  // };
  const isEditMode = Boolean(incident);
  const handleTabChange = (event, newValue) => {
    if (!isEditMode) {
      setSelectedTab(newValue);
    }
  };

  // Renders The Table Componen //
  // const renderTabs = () => (
  //   <Tabs
  //     value={selectedTab}
  //     onChange={handleTabChange}
  //     textColor="white"
  //     indicatorColor="none" // Removes the underline indicator
  //     sx={{
  //       "& .MuiTabs-flexContainer": {
  //         gap: "16px",
  //       },
  //       "& .Mui-disabled": {
  //         pointerEvents: "none",
  //         opacity: 0.7,
  //       },
  //     }}
  //   >
  //     {["Stationary Kavach", "Onboard Kavach", "Miscellaneous"].map((tab) => (
  //       <Tab
  //         key={tab}
  //         label={tab}
  //         value={tab}
  //         disabled={isEditMode && tab !== selectedTab}
  //         sx={{
  //           textTransform: "none",
  //           backgroundColor: selectedTab === tab ? "#1976d2" : "#e0e0e0",
  //           color: selectedTab === tab ? "#fff" : "#000",
  //           padding: "10px 20px",
  //           borderRadius: "20px",
  //           fontWeight: "bold",
  //           boxShadow: selectedTab === tab ? "0px 4px 10px rgba(0, 0, 0, 0.2)" : "none",
  //           "&:hover": {
  //             backgroundColor: selectedTab === tab ? "#1976d2" : "#d6d6d6",
  //             color: selectedTab === tab ? "#fff" : "#000",
  //           },
  //           transition: "all 0.3s ease",
  //         }}
  //       />
  //     ))}
  //   </Tabs>
  // );
  // Renders The Table Component //
  const renderTabs = () => {
    // If in edit mode, show only the selected tab centered
    if (isEditMode) {
      return (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            padding: "13px",
            borderRadius: "8px",
          }}
        >
          <Box
            sx={{
              textTransform: "none",
              backgroundColor: "#1976d2",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "20px",
              fontWeight: "bold",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
            }}
          >
            {selectedTab}
          </Box>
        </Box>
      );
    }

    // Normal mode - show all tabs
    return (
      <Tabs
        value={selectedTab}
        onChange={handleTabChange}
        textColor="white"
        indicatorColor="none"
        sx={{
          "& .MuiTabs-flexContainer": {
            gap: "16px",
          },
          "& .Mui-disabled": {
            pointerEvents: "none",
            opacity: 0.7,
          },
        }}
      >
        {["Stationary Kavach", "Onboard Kavach", "Miscellaneous"].map((tab) => (
          <Tab
            key={tab}
            label={tab}
            value={tab}
            sx={{
              textTransform: "none",
              backgroundColor: selectedTab === tab ? "#1976d2" : "#e0e0e0",
              color: selectedTab === tab ? "#fff" : "#000",
              padding: "10px 20px",
              borderRadius: "20px",
              fontWeight: "bold",
              boxShadow: selectedTab === tab ? "0px 4px 10px rgba(0, 0, 0, 0.2)" : "none",
              "&:hover": {
                backgroundColor: selectedTab === tab ? "#1976d2" : "#d6d6d6",
                color: selectedTab === tab ? "#fff" : "#000",
              },
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </Tabs>
    );
  };


  const [rowsobject] = useState([
    { id: 1, name: "Antenna" },
    { id: 2, name: "Pulse Generator" },
    { id: 3, name: "DMI" },
    { id: 4, name: "BIU" },
    { id: 5, name: "Onboard" },
    { id: 6, name: "Kavach Equipment" },
    { id: 7, name: "SIM Card" },
    { id: 8, name: "Radio Modem" },
    { id: 9, name: "RFID Reader" },
  ]);
  const [towerObject] = useState([
    { id: 1, name: "Tower" },
    { id: 2, name: "RIU" },
    { id: 3, name: "Earth" },
    { id: 4, name: "Power Supply" },
    { id: 5, name: "SMOC IP" },
    { id: 6, name: "Antenna" },
    { id: 7, name: "Radio Modem" },
    { id: 8, name: "Stationary Equipment" },
    { id: 9, name: "SIM Card" },
    { id: 10, name: "NMS Modem" },
    { id: 11, name: "Radio OSC" },
    { id: 12, name: "Relay Input to Stationary Kavach" },
  ])
  const handleAddTowerDetails = () => {
    const newRow = {
      id: towerDetails.length + 1,
      name: "",
      remarks: "",
    };
    setTowerDetails([...towerDetails, newRow]);
  };

  // Function to remove a row
  // const handleRemoveRow = (id) => {
  //   if (id === 1) {
  //     // alert("Cannot remove the first row.");
  //     return; // Prevent any further execution
  //   }

  //   // Proceed to remove the row for other IDs
  //   const updatedRows = towerDetails.filter((row) => row.id !== id);
  //   setTowerDetails(towerDetails.filter((row) => row.id !== id));
  // };
  const handleRemoveRow = (id) => {
    if (id === 1) {
      // Prevent deletion of the first row (index 1)
      // toast.error("You cannot delete the first row.");
      return;
    }

    // Proceed to remove the row only if it is the last row
    if (id === towerDetails[towerDetails.length - 1].id) {
      const updatedRows = towerDetails.slice(0, -1); // Remove the last row
      setTowerDetails(updatedRows);
    } else {
      // toast.error("You can only delete the last row.");
    }
  };

  const handleInputChange = (id, field, value) => {
    const updatedRows = towerDetails.map((row) =>
      row.id === id ? { ...row, [field]: value } : row
    );
    setTowerDetails(updatedRows);
  };

  const [oemRepresentative, setOEMRepresentative] = useState([
    { id: 1, name: '', designation: '' },
  ]);

  const handleAddOEMRepresentative = () => { setOEMRepresentative([...oemRepresentative, { id: oemRepresentative.length + 1, name: '', designation: '' }]); };

  const handleRemoveOEMRepresentative = (id) => {
    if (id === 1) {
      return; // Prevent removing the first row
    }
    const updatedRows = oemRepresentative.filter((row) => row.id !== id);
    setOEMRepresentative(updatedRows);
  };


  // Get Data For Editing //
  const [users, setUsers] = useState([]);

  useEffect((prev) => {
    if (incident) {
      setFormData({
        ...prev,
        zoneId: incident.stnId?.division?.zone?.id || '',
        divisionId: incident.stnId?.division?.id || '',
        stationId: incident.stnId?.id || '',
        locoId: incident.locoId?.id || '',
        year: incident.year || '',
        frequency: incident.frequency || '',
        briefDesc: incident.briefDesc || '',
        maintType: incident.maintType || '',
      });
      console.log("div", incident.stnId?.division);
      setUsers(incident.users || []);
      setCheckpoints(incident.checkpoints || []);
    }
  }, [incident]);

  const [checkpoints, setCheckpoints] = useState([]);

  const getRemarkByName = (name) => {
    const found = checkpoints.find(cp => cp.name === name);
    return found ? found.remarks : '';
  };


  const [rows, setRows] = useState([
    { id: 1, name: '', designation: '' },
  ]);

  const handleAddRow = () => {
    setRows([...rows, { id: rows.length + 1, name: '', designation: '' }]);
  };
  const handleRemoveRows = (id) => {
    if (id === 1) {
      return; // Prevent any further execution
    }

    // Proceed to remove the row for other IDs
    const updatedRows = rows.filter((row) => row.id !== id);

    setRows(rows.filter((row) => row.id !== id));
  };

  // Handle dropdown change
  const handleDropdownChange = (event) => {
    setSelectedValue(event.target.value);
    // Reset table data if switching between options
    setTowerDetails([{ sno: 1, towerName: "", remarks: "", file: null }]);
  };

  // Handle table field change
  const handleFieldChange = (index, field, value) => {
    const updatedDetails = [...towerDetails];
    updatedDetails[index][field] = value;
    setTowerDetails(updatedDetails);
  };

  // Add new row to the table


  const fileInputRef = React.useRef(null);

  const handleIconClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const [data, setData] = useState({

    year: '',
    frequency: '',
    stationId: {
      id: '',
    },
    divisionId: '',
    locoId: {
      id: '',
    },
    maintType: '',
    briefDesc: '',
    users: [],
    checkpoints: [],

  });
  // const handleSubmit = async () => {

  //   if (!zoneId || zoneId === 0) {
  //     toast.error("Please select a Zone.");
  //     return;
  //   }

  //   // Skip divisionId and stationId validation if "Onboard Kavach" is selected
  //   if (selectedTab !== "Onboard Kavach") {
  //     if (!divisionId || divisionId === 0) {
  //       toast.error("Please select a Division.");
  //       return;
  //     }
  //     if (!stationId || stationId === 0) {
  //       toast.error("Please select a Station.");
  //       return;
  //     }
  //   }

  //   if (!data.frequency) {
  //     toast.error("Please select a frequency.");
  //     return;
  //   }



  //   // if (!selectedValue) {
  //   //   toast.error("Please select a Kavach Type.");
  //   //   return;
  //   // }

  //   // Additional validation for "Onboard Kavach"
  //   if (selectedTab === "Onboard Kavach" && (!locoId || locoId === 0)) {
  //     toast.error("Loco Id is mandatory for Onboard Kavach.");
  //     return;
  //   }

  //   const token = JSON.parse(localStorage.getItem("token"));
  //   const currentDate = new Date().toISOString();
  //   let checkpoints = [];
  //   let base64FileData = "";

  //   try {
  //     // Convert selected file to Base64
  //     if (selectedFile) {
  //       base64FileData = await new Promise((resolve, reject) => {
  //         const reader = new FileReader();
  //         reader.onload = () => resolve(reader.result.split(",")[1]);
  //         reader.onerror = (error) => reject(error);
  //         reader.readAsDataURL(selectedFile);
  //       });
  //     }

  //     const allRows =
  //       selectedTab === "Stationary Kavach"
  //         ? [...towerObject]
  //         : selectedTab === "Onboard Kavach"
  //           ? [...rowsobject]
  //           : [...towerDetails];

  //     for (const row of allRows) {
  //       const remark = document.querySelector(`#remarks-${row.id}`).value || "";

  //       if (!remark.trim()) {
  //         toast.error(`Remark is mandatory for ${row.name || "a row"}.`);
  //         return;
  //       }

  //       checkpoints.push({
  //         name: row.name,
  //         remarks: remark,
  //       });
  //     }
  //     if (!selectedFile) {
  //       toast.error("File is mandatory to upload.");
  //       return;
  //     }




  //     // Validate users data
  //     const allUsers = [
  //       ...rows.map((row) => ({
  //         name: row.name,
  //         designation: row.designation,
  //         userType: "Railway",
  //       })),
  //       ...oemRepresentative.map((row) => ({
  //         name: row.name,
  //         designation: row.designation,
  //         userType: "OEM",
  //       })),
  //     ];

  //     for (const user of allUsers) {
  //       if (!user.name || !user.name.trim()) {
  //         toast.error("Name is mandatory for all users.");
  //         return;
  //       }
  //       if (!user.designation || !user.designation.trim()) {
  //         toast.error("Designation is mandatory for all users.");
  //         return;
  //       }
  //     }
  //     if (!data.briefDesc) {
  //       toast.error("Please enter a brief description.");
  //       return;
  //     }
  //     // Prepare asset data
  //     const assetData = {

  //       divisionId: selectedTab !== "Onboard Kavach" ? divisionId : null,
  //       stnId: selectedTab !== "Onboard Kavach" ? { id: stationId } : null,
  //       locoId: selectedTab === "Onboard Kavach" ? { id: locoId } : null,
  //       year: data.year,
  //       date: currentDate,
  //       maintType: selectedTab,
  //       frequency: data.frequency,
  //       briefDesc: data.briefDesc,
  //       fileData: base64FileData,
  //       fileName: selectedFile?.name || "",
  //       users: allUsers,
  //       checkpoints,
  //     };

  //     const response =
  //       user_id && user_id !== "0"
  //         ? await axios.post(
  //           "/maint/add",
  //           { ...assetData, id: user_id },
  //           {
  //             headers: {
  //               Authorization: `Bearer ${token}`,
  //               "Content-Type": "application/json",
  //             },
  //           }
  //         )
  //         : await axios.post("/maint/add", assetData, {
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //             "Content-Type": "application/json",
  //           },
  //         });

  //     if (response.data.status === 200) {
  //       setSuccessStatus(
  //         user_id
  //           ? "Station Maintenance Updated Successfully."
  //           : "Station Maintenance Added Successfully..."
  //       );
  //       setOpenSuccessAlert(true);
  //       props.func({ form: false, table: true });
  //       setOpen(false);
  //       setData({});
  //       setSelectedTab("");
  //       setDivisionId(null);
  //       setZoneId(null);
  //       setStationId(null);
  //       setLocoId(null);
  //       setRows([{ id: 1, name: "", designation: "" }]);
  //       setOEMRepresentative([{ id: 1, name: "", designation: "" }]);
  //       setSelectedFile(null);
  //     } else {
  //       setOpenErrorAlert(true);
  //       toast.error("There was an issue with the submission.");
  //     }
  //   } catch (error) {
  //     console.error("Error during submission:", error);
  //     setOpenErrorAlert(true);
  //     toast.error("An error occurred while submitting the form.");
  //   }
  // };
  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.zoneId) {
      toast.error("Please select a Zone.");
      return;
    }

    // Skip divisionId and stationId validation if "Onboard Kavach" is selected
    if (selectedTab !== "Onboard Kavach") {
      if (!formData.divisionId) {
        toast.error("Please select a Division.");
        return;
      }
      if (!formData.stationId) {
        toast.error("Please select a Station.");
        return;
      }
    }

    if (!formData.year) {
      toast.error("Please select a Year.");
      return;
    }

    if (!formData.frequency) {
      toast.error("Please select a Frequency.");
      return;
    }

    // Additional validation for "Onboard Kavach"
    if (selectedTab === "Onboard Kavach" && !formData.locoId) {
      toast.error("Loco Id is mandatory for Onboard Kavach.");
      return;
    }

    if (!formData.briefDesc || !formData.briefDesc.trim()) {
      toast.error("Please enter a Brief Description.");
      return;
    }

    const token = JSON.parse(localStorage.getItem("token"));
    const currentDate = new Date().toISOString();
    let checkpoints = [];
    let base64FileData = "";

    try {
      // Convert selected file to Base64
      if (selectedFile) {
        base64FileData = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(",")[1]);
          reader.onerror = (error) => reject(error);
          reader.readAsDataURL(selectedFile);
        });
      } else {
        toast.error("File is mandatory to upload.");
        return;
      }

      const allRows =
        selectedTab === "Stationary Kavach"
          ? [...towerObject]
          : selectedTab === "Onboard Kavach"
            ? [...rowsobject]
            : [...towerDetails];

      // Validate remarks for all rows
      for (const row of allRows) {
        const remark = document.querySelector(`#remarks-${row.id}`)?.value || "";
        if (!remark.trim()) {
          toast.error(`Remark is mandatory for ${row.name || "a row"}.`);
          return;
        }

        checkpoints.push({
          name: row.name,
          remarks: remark,
        });
      }

      // Validate users data
      const allUsers = [
        ...rows.map((row) => ({
          name: row.name,
          designation: row.designation,
          userType: "Railway",
        })),
        ...oemRepresentative.map((row) => ({
          name: row.name,
          designation: row.designation,
          userType: "OEM",
        })),
      ];

      for (const user of allUsers) {
        if (!user.name || !user.name.trim()) {
          toast.error("Name is mandatory for all users.");
          return;
        }
        if (!user.designation || !user.designation.trim()) {
          toast.error("Designation is mandatory for all users.");
          return;
        }
      }

      // Prepare asset data
      const assetData = {
        zoneId: formData.zoneId,
        divisionId: selectedTab !== "Onboard Kavach" ? formData.divisionId : null,
        stnId: selectedTab !== "Onboard Kavach" ? { id: formData.stationId } : null,
        locoId: selectedTab === "Onboard Kavach" ? { id: formData.locoId } : null,
        year: formData.year,
        date: currentDate,
        maintType: selectedTab,
        frequency: formData.frequency,
        briefDesc: formData.briefDesc,
        fileData: base64FileData,
        fileName: selectedFile?.name || "",
        users: allUsers,
        checkpoints,
      };

      const response = userId && userId !== "0"
        ? await axios.post(
          "/maint/add",
          { ...assetData, id: userId },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        )
        : await axios.post("/maint/add", assetData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

      if (response.data.status === 200) {
        setSuccessStatus(
          userId
            ? "Station Maintenance Updated Successfully."
            : "Station Maintenance Added Successfully..."
        );
        setOpenSuccessAlert(true);
        props.func({ form: false, table: true });
        setOpen(false);
        setFormData({
          zoneId: '',
          divisionId: '',
          stationId: '',
          locoId: '',
          year: '',
          frequency: '',
          briefDesc: '',
          maintType: '',
        });
        setSelectedTab("Stationary Kavach");
        setRows([{ id: 1, name: "", designation: "" }]);
        setOEMRepresentative([{ id: 1, name: "", designation: "" }]);
        setSelectedFile(null);
      } else {
        setOpenErrorAlert(true);
        toast.error("There was an issue with the submission.");
      }
    } catch (error) {
      console.error("Error during submission:", error);
      setOpenErrorAlert(true);
      toast.error("An error occurred while submitting the form.");
    }
  };

  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchloco = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/loco/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );

        setlocolist(response.data.data);

      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchloco();
  }, []); // Empty dependency array to run effect only once when component mounts

  const locoOptions = [...locolist];

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenSuccessAlert(false);
    setOpenErrorAlert(false);
  };

  const handleChange = (event, newValue) => {

    const { name, value } = event.target;

    if (name === "warrantyPeriod" || name === "codalLife" || name === "latitude" || name === "longitude") {

      // Allow only numeric values with optional decimal points
      const regex = /^[0-9]*\.?[0-9]{0,5}$/;

      // Check if the value is valid before updating the state
      if (regex.test(value)) {
        setData({
          ...data,
          [name]: value, // Dynamically set the field value based on its name
        });
      }

    } else {

      setData({
        ...data,
        [name]: value, // Dynamically set the field value based on its name
      });
    }
  };
  const [open, setOpen] = useState(false);
  useEffect(() => {
    //   // Fetch data using Axios within useEffect
    const fetchDivision = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/division/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        setDivisions(response.data.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchDivision();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {

    //   // Fetch data using Axios within useEffect
    const fetchZone = async () => {
      try {

        const token = serviceToken;
        const response = await axios.get('/zone/', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
        );
        setZones(response.data.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchZone();
  }, []); // Empty dependency array to run effect only once when component mounts

  useEffect(() => {
    if (!zoneId) return;
    const fetchDivisionByZone = async () => {
      try {
        const response = await axios.get(`/division/getAllDivisionByZone/${zoneId}`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });
        setDivisions(response.data.data);
        setStationId(0);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchDivisionByZone();

    const fetchStationByZone = async () => {
      if (!zoneId) return;
      try {

        const response = await axios.get(`/station/getAllStationsByZone/${zoneId}`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });

        setStations(response.data.data);

        // setDivisionId(0); // Reset divisionId when zoneId changes
        setStationId(0); // Reset stationId when zoneId changes
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchStationByZone();

  }, [zoneId]);

  useEffect(() => {

    const fetchDivisionAndStations = async () => {
      if (!divisionId) return;
      try {

        const stationsResponse = await axios.get(`/station/getAllStationsByDivision/${divisionId}`, {
          headers: {
            'Authorization': `Bearer ${serviceToken}`,
            'Content-Type': 'application/json',
          },
        });
        setStations(stationsResponse.data.data);

        setStationId(0); // Reset stationId when divisionId changes
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchDivisionAndStations();

  }, [divisionId]);

  useEffect(() => {
    const user_id = props.userId;

    // getFirmList();

    const buttonFormState = props.buttonFormState;
    if (user_id == '0' || user_id === undefined) {
      setOpen(buttonFormState);
    } else {
      async function getAssetData() {
        try {
          const serviceToken = JSON.parse(localStorage.getItem('token'));

          const response = await axios.get(`/asset/${user_id}`, {
            headers: {
              'Authorization': `Bearer ${serviceToken}`,
              'Content-Type': 'application/json'
            }
          });

          const response_data = response.data.data;

          //console.log(response_data);

          setData((prevState) => ({
            ...prevState,
            assetName: response_data.assetName,
            assetId: response_data.assetId,
            assetType: response_data.assetType,
            section: response_data.station.section.id,
            station: response_data.station,
            oem: response_data.firm.id,
            location: response_data.location,
            latitude: response_data.latitude,
            longitude: response_data.longitude,
            doc: response_data.doc,
            codalLife: response_data.codalLife,
            warrantyPeriod: response_data.warrantyPeriod,
          }));

          fetchStation(response_data.station.section.id);

          setOpen(props.buttonFormState);
          setUserId(props.userId);

        } catch (error) { }
      }
      getAssetData();
    }
  }, [props]);

  const handleDialogClose = (event, reason) => {
    if (reason && reason == 'backdropClick') return;
    setOpen(false);
    setData({});
    setSelectedTab("");
    setDivisionId(null);
    setZoneId(null);
    setStationId(null);
    setRows([{ id: 1, name: "", designation: "" }]);
    setOEMRepresentative([{ id: 1, name: "", designation: "" }]);
    setSelectedFile(null); // Clear the file
    props.func({ form: false, table: false });
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const handleExistingClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpenExistingAlert(false);
  };

  const handleDateChange = (newDate) => {
    const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
    setDOC(formattedDateForBackend);
  };



  const fetchStation = async () => {
    try {
      const token = serviceToken;
      const response = await axios.get(`/station/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setStations(response.data.data);
    } catch (error) {
      console.error('Error fetching stations:', error.message);
    }
  }
  useEffect(() => {

    fetchStation();
  }, []);

  // const handleRemoveFile = (index) => {
  //   const updatedFiles = selectedFiles.filter((_, i) => i !== index);
  //   setSelectedFiles(updatedFiles); // Remove file by index
  // };

  return (
    <div>
      <Dialog open={open} onClose={handleDialogClose} aria-labelledby="form-dialog-title" maxWidth='md'>
        <DialogTitle id="form-dialog-title" sx={{ color: 'black' }}>
          {props.title}
        </DialogTitle>
        <hr style={{ color: 'black', fontWeight: 'bold' }} />
        <Box py="0px" />

        <DialogContent >
          <ValidatorForm onSubmit={handleSubmit} onError={() => null}>
            <Grid container spacing={2} sx={{ mt: -6 }}>
              <Grid item lg={12} sx={{ mt: 2 }}>
                <Box
                  sx={{
                    marginTop: '10px',
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    // backgroundColor: "#f5f5f5",
                    padding: "13px",
                    borderRadius: "8px",
                  }}

                >

                  {/* <Tabs
                    value={selectedTab}
                    onChange={handleTabChange}
                    textColor="white"
                    indicatorColor="none" // Remove the default underline indicator
                    sx={{
                      "& .MuiTabs-flexContainer": {
                        gap: "16px",
                      },
                    }}
                  >
                    {["Stationary Kavach", "Onboard Kavach", "Miscellaneous"].map((tab) => (
                      <Tab
                        key={tab}
                        label={tab}
                        value={tab}
                        sx={{
                          textTransform: "none",
                          backgroundColor: selectedTab === tab ? "#1976d2" : "#e0e0e0",
                          color: selectedTab === tab ? "#fff" : "#000",
                          padding: "10px 20px",
                          borderRadius: "20px",
                          fontWeight: "bold",
                          boxShadow:
                            selectedTab === tab
                              ? "0px 4px 10px rgba(0, 0, 0, 0.2)"
                              : "none",
                          "&:hover": {
                            backgroundColor: selectedTab === tab ? "#1976d2" : "#d6d6d6",
                            color: selectedTab === tab ? "#fff" : "#000",
                          },
                          transition: "all 0.3s ease",
                        }}
                      />
                    ))}
                  </Tabs> */}
                  {renderTabs()}  {/* This is where you call the renderTabs function */}
                </Box>

              </Grid>
             
              <Grid item lg={12}>
                <Autocomplete
                  options={zones}
                  getOptionLabel={(option) => option.code || ""}
                  value={zones.find((item) => item.id === formData.zoneId) || null}
                  // onChange={(event, newValue) => {
                  //   setFormData(newValue ? newValue.id : null);
                  // }}
                  onChange={(event, newValue) => {
                    setFormData((prev) => ({
                      ...prev,
                      zoneId: newValue ? newValue.id : null,
                    }));
                  }}
                  renderInput={(params) => <TextField {...params} label="Select Zone" fullWidth />}
                />
              </Grid>

              {selectedTab !== "Onboard Kavach" && (
                <>
                  <Grid item lg={6}>
                    {/* <Autocomplete
                      options={divisions}
                      getOptionLabel={(option) => option.code || ""}
                      value={divisions.find((item) => item.id === divisionId) || null}
                      onChange={(event, newValue) => {
                        setDivisionId(newValue ? newValue.id : null);
                      }}
                      renderInput={(params) => <TextField {...params} label="Select Division" fullWidth />}
                    /> */}
                    <Autocomplete
                      options={divisions}
                      getOptionLabel={(option) => option.code || ""}
                      value={divisions.find((item) => item.id === formData.divisionId) || null}
                      onChange={(event, newValue) => {
                        setFormData((prev) => ({
                          ...prev,
                          divisionId: newValue ? newValue.id : null,
                          // Reset stationId when division changes
                          stationId: null
                        }));
                      }}
                      renderInput={(params) => <TextField {...params} label="Select Division" fullWidth />}
                    />
                  </Grid>
                  
                  <Grid item lg={6}>
                    <Autocomplete
                      options={stations}
                      getOptionLabel={(option) => option.code || ""}
                      value={stations.find((item) => item.id === formData.stationId) || null}
                      onChange={(event, newValue) => {
                        setFormData((prev) => ({
                          ...prev,
                          stationId: newValue ? newValue.id : null,
                        }));
                      }}
                      // onChange={(event, newValue) => {
                      //   setStationId(newValue ? newValue.id : null);
                      // }}
                      renderInput={(params) => <TextField {...params} label="Select Station" fullWidth />}
                    />
                  </Grid>
                </>
              )}


              <Grid item lg={6}>
                <FormControl fullWidth>
                  <InputLabel id="year-select-label">Year</InputLabel>
                  <Select
                    labelId="year-select-label"
                    id="year-select"
                    name="year"
                    label="Year"
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({ ...formData, year: e.target.value })
                    }
                  // value={data.year || ''}
                  // onChange={handleChange}
                  >
                    {Array.from({ length: 50 }, (_, i) => (
                      <MenuItem key={i} value={new Date().getFullYear() - i}>
                        {new Date().getFullYear() - i}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item lg={6}>
                <FormControl sx={{ minWidth: 170 }} fullWidth>
                  <InputLabel id="period-label">Select Frequency</InputLabel>
                  <Select
                    labelId="period-label"
                    id="frequency"
                    name="frequency"
                    value={formData.frequency}
                    onChange={(e) =>
                      setFormData({ ...formData, frequency: e.target.value })
                    }
                    // value={data.frequency || ''}
                    // onChange={handleChange}
                    label="Select Frequency"
                    fullWidth

                  >
                    <MenuItem value="Monthly">Monthly</MenuItem>
                    <MenuItem value="Quarterly">Quarterly</MenuItem>
                    <MenuItem value="Half Yearly">Half Yearly</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              {selectedTab === "Onboard Kavach" && (
                <Grid item lg={12}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <Autocomplete
                      id="locoId"
                      required
                      options={locoOptions}
                      getOptionLabel={(option) => (option?.locoNo ? option.locoNo : 'Unknown')} // Fallback for null locoNo
                      // value={
                      //   locoOptions.find((option) => option.id === locoId) || null
                      // } // Handle null gracefully
                      value={locoOptions.find((option) => option.id === formData.locoId) || null}
                      onChange={(event, newValue) => {
                        setFormData(prev => ({
                          ...prev,
                          locoId: newValue ? newValue.id : null
                        }));
                      }}
                      // onChange={(event, newValue) => {
                      //   setLocoId(newValue?.id || 0); // Fallback to 0 if no value selected
                      // }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Loco No"
                          placeholder="Select Loco No"
                          fullWidth
                        />
                      )}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id} // Ensure null safety
                    />

                  </FormControl>
                </Grid>
              )}

              {selectedTab === "Stationary Kavach" && (
                <Card>
                  <Grid item lg={12} sx={{ marginTop: '10px' }}>
                    <div
                      style={{
                        maxHeight: "300px", // Set the desired height
                        overflowY: "auto", // Enable vertical scrolling
                        overflowX: "hidden", // Optionally hide horizontal scrolling
                      }}
                    >
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell align="center" width="10">SNO</TableCell>
                            <TableCell align="center" width="60">Name</TableCell>
                            <TableCell align="center" width="50">Remarks</TableCell>
                            {/* <TableCell align="center" width="50">File Upload</TableCell> */}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {
                            towerObject.map((item) => (
                              <TableRow key={item.id}>
                                <TableCell align="center">{item.id}</TableCell>
                                <TableCell align="center">
                                  <InputLabel sx={{ color: 'black' }} id="name">{item.name}</InputLabel>
                                </TableCell>
                                <TableCell align="center">
                                  <TextField
                                    id={`remarks-${item.id}`}
                                    fullWidth
                                    multiline
                                    rows={1}
                                    placeholder="Enter remarks"
                                    value={getRemarkByName(item.name)}
                                    onChange={(e) => {
                                      const updatedCheckpoints = [...checkpoints];
                                      const index = updatedCheckpoints.findIndex(cp => cp.name === item.name);

                                      if (index !== -1) {
                                        updatedCheckpoints[index].remarks = e.target.value;
                                      } else {
                                        updatedCheckpoints.push({ name: item.name, remarks: e.target.value });
                                      }

                                      setCheckpoints(updatedCheckpoints);
                                    }}
                                  />
                                </TableCell>
                              </TableRow>
                            ))
                          }
                        </TableBody>
                      </Table>
                    </div>
                  </Grid>
                </Card>
              )}


              {selectedTab === "Onboard Kavach" && (
                <Card>
                  <Grid item lg={12}>
                    <div
                      style={{
                        maxHeight: "300px", // Set the desired height
                        overflowY: "auto", // Enable vertical scrolling
                        overflowX: "hidden", // Optionally hide horizontal scrolling
                      }}
                    >
                      <Table sx={{ minHeight: '50px', overflow: 'auto' }}>
                        <TableHead>
                          <TableRow>
                            <TableCell align="center" width="20">SNO</TableCell>
                            <TableCell align="center" width="50">Name</TableCell>
                            <TableCell align="center" width="50">Remarks</TableCell>
                            {/* <TableCell align="center" width="50">File Upload</TableCell> */}
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {rowsobject.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell align="center">{item.id}</TableCell>
                              <TableCell align="center">
                                <InputLabel sx={{ color: 'black' }} id={`name-${item.id}`}>{item.name}</InputLabel>
                              </TableCell>
                              <TableCell align="center">
                                <TextField
                                  id={`remarks-${item.id}`}
                                  fullWidth
                                  multiline
                                  rows={1}
                                  placeholder="Enter remarks"
                                  value={getRemarkByName(item.name)}
                                  onChange={(e) => {
                                    const updatedCheckpoints = [...checkpoints];
                                    const index = updatedCheckpoints.findIndex(cp => cp.name === item.name);

                                    if (index !== -1) {
                                      updatedCheckpoints[index].remarks = e.target.value;
                                    } else {
                                      updatedCheckpoints.push({ name: item.name, remarks: e.target.value });
                                    }

                                    setCheckpoints(updatedCheckpoints);
                                  }}

                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </Grid>
                </Card>
              )}

              {selectedTab === "Miscellaneous" && (
                <Card>
                  <Grid item lg={12}>
                    <div
                      style={{
                        maxHeight: "300px", // Set the desired height
                        overflowY: "auto", // Enable vertical scrolling
                        overflowX: "hidden", // Optionally hide horizontal scrolling
                      }}
                    >
                      <Table sx={{ minHeight: '50px', overflow: 'auto' }}>
                        <TableHead>
                          <TableRow>
                            <TableCell align="center" width="20">SNO</TableCell>
                            <TableCell align="center" width="50">Name</TableCell>
                            <TableCell align="center" width="50">Remarks</TableCell>
                            <TableCell align="center" width="50">Action</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {towerDetails.map((row, index) => (
                            <TableRow key={row.id}>
                              {/* Dynamically generate SNO based on index */}
                              <TableCell align="center">{index + 1}</TableCell>
                              <TableCell align="center">
                                <TextField
                                  placeholder="Enter Name"
                                  value={row.name}
                                  name="name"
                                  onChange={(e) => handleInputChange(row.id, "name", e.target.value)}
                                  id={`name-${row.id}`}
                                />
                              </TableCell>
                              <TableCell align="center">
                                <TextField
                                  id={`remarks-${row.id}`}
                                  fullWidth
                                  multiline
                                  rows={1}
                                  placeholder="Enter remarks"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <Stack
                                  spacing={1}
                                  direction="row"
                                  sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
                                >
                                  <AddIcon
                                    onClick={handleAddTowerDetails}
                                    style={{
                                      backgroundColor: "#A18CFF",
                                      color: "white",
                                      fontSize: "25px",
                                      borderRadius: "20px",
                                      cursor: "pointer",
                                    }}
                                  />
                                  
                                  {index === towerDetails.length - 1 && (
                                    <RemoveIcon
                                      onClick={() => handleRemoveRow(row.id)}
                                      style={{
                                        backgroundColor: "red",
                                        color: "white",
                                        fontSize: "25px",
                                        borderRadius: "20px",
                                        cursor: "pointer",
                                      }}
                                    />
                                  )}
                                </Stack>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </Grid>
                </Card>
              )}
              

              <Card
                elevation={3}
                sx={{
                  marginBottom: "20px",
                  borderRadius: "16px",
                  padding: "10px",
                  width: "100%",
                  marginTop: "10px",
                }}
              >
                <CardContent>
                  <Button variant="contained" component="label">
                    <CloudUploadIcon />&nbsp;
                    Upload File
                    <input
                      type="file"
                      accept=".xlsx, .xls, .csv, .pdf, image/*"
                      multiple
                      onChange={handleFileChange}
                      hidden
                    />
                  </Button>

                  {selectedFile && (
                    <Typography
                      sx={{
                        marginTop: "10px",
                        fontSize: "14px",
                        color: "gray",
                        wordBreak: "break-word",
                      }}
                    >
                      Selected File: {selectedFile.name}
                    </Typography>
                  )}
                </CardContent>
              </Card>


              <Card elevation={3} sx={{ marginBottom: '20px', borderRadius: '16px', padding: '10px' }}>
                <CardContent>
                  <Grid item lg={12}>
                    <Typography variant='h6' sx={{ marginBottom: '20px' }} name="userType">Railway Person</Typography>
                  </Grid>
                  <Grid item lg={12} sx={{ marginBottom: '10px' }}>
                    <InputLabel sx={{ fontWeight: 'bold' }}>Railway Representative</InputLabel>
                  </Grid>
                  <Card>
                    <Grid item lg={12}>
                      <Table sx={{ minHeight: '50px', overflow: 'auto' }}>
                        <TableHead>
                          <TableRow>
                            <TableCell align="center" width="20">SNO</TableCell>
                            <TableCell align="center" width="50">Name</TableCell>
                            <TableCell align="center" width="50">Designation</TableCell>
                            <TableCell align="center" width="20">Action</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {rows.map((row, index) => (
                            <TableRow key={row.id}>
                              <TableCell align="center">{row.id}</TableCell>
                              <TableCell align="center">
                                <TextField
                                  value={row.name}
                                  name="name"
                                  onChange={(e) =>
                                    setRows(
                                      rows.map((r) =>
                                        r.id === row.id ? { ...r, name: e.target.value } : r
                                      )
                                    )
                                  }
                                  placeholder="Enter Name"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <TextField
                                  value={row.designation}
                                  name="designation"
                                  onChange={(e) =>
                                    setRows(
                                      rows.map((r) =>
                                        r.id === row.id ? { ...r, designation: e.target.value } : r
                                      )
                                    )
                                  }
                                  fullWidth
                                  multiline
                                  rows={1}
                                  placeholder="Enter Designation"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <Stack spacing={1} direction={"row"} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                  <AddIcon
                                    style={{
                                      backgroundColor: '#A18CFF',
                                      color: 'white',
                                      fontSize: '25px',
                                      borderRadius: '20px',
                                      cursor: 'pointer',
                                    }}
                                    onClick={handleAddRow}
                                  />
                                  {index === rows.length - 1 && (
                                    <RemoveIcon
                                      style={{
                                        backgroundColor: "red",
                                        color: "white",
                                        fontSize: "25px",
                                        borderRadius: "20px",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => handleRemoveRows(row.id)}
                                    />
                                  )}
                                </Stack>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Grid>
                  </Card>

                  <Grid item lg={12} sx={{ marginTop: '20px', marginBottom: '10px' }}>

                    <InputLabel sx={{ fontWeight: 'bold' }} name="userType">OEM Representative</InputLabel>
                  </Grid>
                  <Card>
                    <Grid item lg={12}>
                      <Table sx={{ minHeight: '50px', overflow: 'auto' }}>
                        <TableHead>
                          <TableRow>
                            <TableCell align="center" width="20">SNO</TableCell>
                            <TableCell align="center" width="50">Name</TableCell>
                            <TableCell align="center" width="50">Designation</TableCell>
                            <TableCell align="center" width="20">Action</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {oemRepresentative.map((row, index) => (
                            <TableRow key={row.id}>
                              <TableCell align="center">{row.id}</TableCell>
                              <TableCell align="center">
                                <TextField
                                  value={row.name}
                                  name="name"
                                  onChange={(e) =>
                                    setOEMRepresentative(
                                      oemRepresentative.map((r) =>
                                        r.id === row.id ? { ...r, name: e.target.value } : r
                                      )
                                    )
                                  }
                                  placeholder="Enter Name"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <TextField
                                  name="designation"
                                  value={row.designation}
                                  onChange={(e) =>
                                    setOEMRepresentative(
                                      oemRepresentative.map((r) =>
                                        r.id === row.id ? { ...r, designation: e.target.value } : r
                                      )
                                    )
                                  }
                                  fullWidth
                                  multiline
                                  rows={1}
                                  placeholder="Enter Designation"
                                />
                              </TableCell>
                              <TableCell align="center">
                                <Stack spacing={1} direction={"row"} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                  <AddIcon
                                    style={{
                                      backgroundColor: '#A18CFF',
                                      color: 'white',
                                      fontSize: '25px',
                                      borderRadius: '20px',
                                      cursor: 'pointer',
                                    }}
                                    onClick={handleAddOEMRepresentative}
                                  />
                                  {index === oemRepresentative.length - 1 && (
                                    <RemoveIcon
                                      style={{
                                        backgroundColor: 'red',
                                        color: 'white',
                                        fontSize: '25px',
                                        borderRadius: '20px',
                                        cursor: 'pointer',
                                      }}
                                      onClick={() => handleRemoveOEMRepresentative(row.id)}
                                    />
                                  )}
                                </Stack>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Grid>
                  </Card>
                </CardContent>
              </Card>

              <Grid item lg={12}>
                <TextValidator
                  fullWidth
                  multiline
                  rows={4}
                  name="briefDesc"
                  // value={data.briefDesc}
                  value={formData.briefDesc || ""}
                  // onChange={handleChange}
                  onChange={(e) =>
                    setFormData({ ...formData, briefDesc: e.target.value })
                  }
                  placeholder="Brief Description"
                
                />
              </Grid>



              {/* Table */}


              <Grid item container justifyContent="flex-end"  sx={{
    position: 'sticky',
    bottom: 0,
    backgroundColor: '#fff', // match your dialog background
    py: 2,
    px: 3,
    zIndex: 10, 
  }}>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={handleDialogClose}
                  sx={{ mx: 0.5 }}
                >
                  Cancel
                </Button>
                <Button color="primary" variant="contained" type="submit">
                  {/* <Icon>send</Icon> */}
                  <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                </Button>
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
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          {successStatus}
        </Alert>
      </Snackbar>

      <Snackbar
        open={openErrorAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
          Error Occurred!
        </Alert>
      </Snackbar>

      <Snackbar
        open={openExistingAlert}
        autoHideDuration={3000}
        onClose={handleExistingClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert onClose={handleExistingClose} severity="error" sx={{ width: '100%' }}>
          {existingText}
        </Alert>
      </Snackbar>

      <ToastContainer position="top-right" autoClose={5000} />
    </div >
  );
};

export default memo(STCASForm);
