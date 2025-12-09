import React, {
  useEffect,
  useState,
  memo,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  Grid,
  IconButton,
  Box,
  FormControl,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Autocomplete } from "@mui/material";
import axios from "axios.js";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import AddIcon from "@mui/icons-material/Add";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import CloseIcon from "@mui/icons-material/Close";
import Swal from "sweetalert2";
import { MobileTimePicker } from "@mui/x-date-pickers";

const IncidentFormSingleRow = forwardRef((props, ref) => {
  const [addBtnDisable, setAddBtnDisable] = useState(false);
  const [copyBtnDisable, setCopyBtnDisable] = useState(false);
  const [removeBtnDisable, setRemoveBtnDisable] = useState(false);
  const [divisionDisable, setDivisionDisable] = useState(false);
  const [tripNoDisable, setTripNoDisable] = useState(false);
  const [tripDateDisable, setTripDateDisable] = useState(false);
  const [incidentTimeDisable, setIncidentTimeDisable] = useState(false);
  const [trainNoDisable, setTrainNoDisable] = useState(false);
  const [locoNoDisable, setLocoNoDisable] = useState(false);
  const [stnDisable, setStnDisable] = useState(false);
  const [briefDescDisable, setBriefDescDisable] = useState(false);
  const [tcasDisable, setTcasDisable] = useState(false);
  const [signalCorrespDisable, setSignalCorrespDisable] = useState(false);
  const [issueCatDisable, setIssueCatDisable] = useState(false);
  const [possibleIssueDisable, setPossibleIssueDisable] = useState(false);
  const [rootCauseDescDisable, setRootCauseDescDisable] = useState(false);
  const [rootCauseCatDisable, setRootCauseCatDisable] = useState(false);
  const [rootCauseSubCatDisable, setRootCauseSubCatDisable] = useState(false);
  const [criticalityDisable, setCriticalityDisable] = useState(false);
  const [divisionRemarkDisable, setDivisionRemarkDisable] = useState(false);
  const [ticketNoDisable, setTicketNoDisable] = useState(true);
  const [ticketDescDisable, setTicketDescDisable] = useState(false);
  const [assignmentDisable, setAssignmentDisable] = useState(false);
  const [assignToDisable, setAssignToDisable] = useState(false);
  const [targetDateDisable, setTargetDateDisable] = useState(false);
  const [statusDisable, setStatusDisable] = useState(false);
  const [closureDateDisable, setClosureDateDisable] = useState(false);

  const [zoneDisable, setZoneDisable] = useState(false);

  const serviceToken = JSON.parse(localStorage.getItem("token"));
  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  const user_id = sessionData.id;

  useEffect(() => {
    const sessionData = JSON.parse(localStorage.getItem("sessionData"));

    if (sessionData && sessionData.role.name === "ROLE_DIVISION") {
      setDivision(sessionData.division);
      setDivisionDisable(true);
      fetchStation(sessionData.division.id);
      setTicketNoDisable(true);
      setAssignTicket(false);
    } else if (sessionData && sessionData.role.name === "ROLE_OEM") {
      setAddBtnDisable(true);
      setCopyBtnDisable(true);
      setRemoveBtnDisable(true);
      setDivisionDisable(true);
      setTripNoDisable(true);
      setTripDateDisable(true);
      setIncidentTimeDisable(true);
      setTrainNoDisable(true);
      setLocoNoDisable(true);
      setStnDisable(true);
      setBriefDescDisable(true);
      setTcasDisable(true);
      setSignalCorrespDisable(true);
      setIssueCatDisable(true);
      setPossibleIssueDisable(true);
      setRootCauseDescDisable(false);
      setRootCauseCatDisable(true);
      setRootCauseSubCatDisable(true);
      setCriticalityDisable(true);
      setDivisionRemarkDisable(true);
      setTicketNoDisable(true);
      setTicketDescDisable(true);
      setAssignmentDisable(true);
      setAssignToDisable(true);
      setTargetDateDisable(true);
      setStatusDisable(true);
      setClosureDateDisable(true);
      setTicketItemDisable(true);
      setTicketNoDisable(true);
      setAssignTicket(false);
    }
  }, []); // Empty dependency array ensures it only runs once

  useEffect(() => {
    // Component mounted
    return () => {
      // Cleanup before component unmounts
      if (props.onDestroy) {
        props.onDestroy();
      }
    };
  }, [props]);

  // Initialize local state with rowData (form data)
  const [formData, setFormData] = useState(props.rowData);

  // Update formData when rowData changes (e.g. copy, remove)
  useEffect(() => {
    // console.log('rowData has changed:', rowData); // Check if rowData is changing
    setFormData(props.rowData);
    setFormInputData(props.rowData);
  }, [props.rowData]);

  useImperativeHandle(ref, () => ({
    getFormData: () => {
      return formData;
    },
  }));

  const setFormInputData = (rowData) => {
    if (rowData != undefined && rowData != null) {
      setTripNo(rowData?.tripNo || "");
      setTripDate(rowData?.tripDate || "");
      setIncidentTime(rowData?.incidentDateTime || "");
      setTrainNo(rowData?.trainNo || "");
      setloco(rowData?.loco);
      setLocoFirm(rowData?.loco?.firm?.name || ""); // Defaults to empty string if loco or firm is undefined
      setLocoType(rowData?.loco?.locoType?.name || ""); // Defaults to empty string if loco or firm is undefined
      setFaultyStation(rowData?.faultyStation);
      setDivision(rowData?.division);
      fetchStation(rowData?.division?.id);
      setDivisionFirm(rowData?.faultyStation?.firm?.name || "");
      setBriefDescription(rowData?.briefDescription);
      setTCAS(rowData?.tcas);
      setSignalNonCorrespondence(rowData?.signalCorrespondence);
      setIssueCategory(rowData?.issueCategory);
      setpossibleIssue(rowData?.possibleIssue);
      fetchPossibleIssue(rowData?.issueCategory?.id);
      setRootCauseDescription(rowData?.rootCauseDescription);
      setPossibleRootCause(rowData?.possibleRootCause);
      setRootCauseSubCategory(rowData?.rootCauseSubCategory);

      fetchRootCauseSubCategory(rowData?.possibleRootCause?.id);
      setRemark(rowData.remark);
      if (rowData?.incidentTicket) {
        setIncidentTicket(rowData?.incidentTicket);
        setAssignTicket(true);
        setTicketNoDisable(false);
      } else {
        var selectedTicket = { ticketNo: "" };
        setIncidentTicket(selectedTicket);
        setAssignTicket(false);
        setTicketNoDisable(true);
      }
      var criticalityLevelEnum = rowData?.criticalityLevel || 0;
      var criticalityLevel = "Low";
      if (criticalityLevelEnum === 0) {
        criticalityLevel = "Low";
      } else if (criticalityLevelEnum === 1) {
        criticalityLevel = "Medium";
      } else if (criticalityLevelEnum === 2) {
        criticalityLevel = "High";
      }
      setcriticalityLevel(criticalityLevel);
    }
  };

  // Handle input change
  const handleInputChange = (field, value) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    // onRowChange(updatedData); // Pass the updated row data to parent
  };
  const [sno, setSno] = useState("0");
  const [tripNo, setTripNo] = useState("");
  const [tripDate, setTripDate] = useState("");
  const [trainNo, setTrainNo] = useState("");
  const [division, setDivision] = useState(0);
  const [faultyStation, setFaultyStation] = useState("");
  const [divisionFirm, setDivisionFirm] = useState("");
  const [tcas, setTCAS] = useState("");
  const [signalNonCorrespondence, setSignalNonCorrespondence] = useState("No");
  const [criticalityLevel, setcriticalityLevel] = useState("Low");
  const [loco, setloco] = useState(null);
  const [locoFirm, setLocoFirm] = useState("");
  const [locoType, setLocoType] = useState("");
  const [briefDescription, setBriefDescription] = useState("");
  const [issueCategory, setIssueCategory] = useState("");
  const [possibleIssue, setpossibleIssue] = useState("");
  const [rootCauseDescription, setRootCauseDescription] = useState("");
  const [possibleRootCause, setPossibleRootCause] = useState("");
  const [rootCauseSubCategory, setRootCauseSubCategory] = useState("");
  const [remark, setRemark] = useState("");

  const [incidentTicket, setIncidentTicket] = useState(null);
  const [ticketItemDisable, setTicketItemDisable] = useState(true);

  const [lastTripDateNo, setLastTripDateNo] = useState(null);

  const [openTickets, setOpenTickets] = useState([]);

  const fetchOpenTickets = async () => {
    try {
      const token = serviceToken; // Replace with your actual token variable
      const response = await axios.get("/incidentTicket/getTicketsByStatus/", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        params: {
          divisionId: division.id,
          status: Boolean(true), // Ensures it's a boolean value
        },
      });

      // Handle the response, e.g., set state or process data
      setOpenTickets(response.data.data);
    } catch (error) {
      console.error("Error fetching open tickets:", error.message);
    }
  };

  const [possibleIssues, setPossibleIssues] = useState([]);
  const [rootCauseSubCategories, setRootCauseSubCategories] = useState([]);
  const [stations, setStations] = useState([]);

  // Add new state for checkbox
  const [assignTicket, setAssignTicket] = useState(false);

  // Add new state variable for incident time
  const [incidentTime, setIncidentTime] = useState("");

  // Add handler for checkbox
  const handleAssignTicketChange = (event) => {
    const checked = event.target.checked;

    if (!division && checked) {
      var failedMsg = "Please Select Division";
      // Show the result using SweetAlert
      Swal.fire({
        title: "Warning!",
        html: `<p><strong>${failedMsg}</strong></p>`,
        icon: "info",
        confirmButtonText: "OK",
        willOpen: () => {
          const swalContainer = Swal.getPopup().parentNode;
          swalContainer.style.zIndex = "2000";
        },
      });
      return;
    } else if (!tripNo && checked) {
      var failedMsg = "Please Enter Trip No";
      Swal.fire({
        title: "Warning!",
        html: `<p><strong>${failedMsg}</strong></p>`,
        icon: "info",
        confirmButtonText: "OK",
        willOpen: () => {
          const swalContainer = Swal.getPopup().parentNode;
          swalContainer.style.zIndex = "2000";
        },
      });
      return;
    } else if (!tripDate && checked) {
      var failedMsg = "Please Enter Trip Date";
      Swal.fire({
        title: "Warning!",
        html: `<p><strong>${failedMsg}</strong></p>`,
        icon: "info",
        confirmButtonText: "OK",
        willOpen: () => {
          const swalContainer = Swal.getPopup().parentNode;
          swalContainer.style.zIndex = "2000";
        },
      });
      return;
    }
    setAssignTicket(checked);

    // If unchecked, clear the ticket data
    if (!checked) {
      // setIncidentTicket(null);
      // handleInputChange('incidentTicket', null);
      var selectedTicket = { ticketNo: "" };
      setIncidentTicket(selectedTicket);
    } else {
      // Format the date using dayjs
      const date = dayjs(tripDate);
      const formattedTicketNo = `${division.code}/${date.format(
        "YY"
      )}/${date.format("MM")}/${date.format("DD")}/`;

      const newIncidentTicket = { ticketNo: formattedTicketNo };
      setIncidentTicket(newIncidentTicket);
      handleInputChange("incidentTicket", newIncidentTicket);

      // Show instructions via SweetAlert
      Swal.fire({
        title: "Ticket Number Instructions",
        html: `
                <p><strong>For New Tickets:</strong></p>
                <p>Format: DIV/YY/MM/DD/Number</p>
                <p>Example: HYB/24/12/31/1</p>
                <br>
                <p><strong>For Existing Tickets:</strong></p>
                <p>Simply search and select the ticket number</p>
                <p>Do not add 'R' for repeated tickets</p>
            `,
        icon: "info",
        confirmButtonText: "OK",
        willOpen: () => {
          const swalContainer = Swal.getPopup().parentNode;
          swalContainer.style.zIndex = "2000";
        },
      }).then(() => {});

      fetchOpenTickets();
    }

    // Update ticket field disabled state
    setTicketNoDisable(!checked);
  };

  // const handleDivisionChange = async (event, newValue) => {
  //     const divisionId = newValue.id;
  //     setDivision(newValue);
  //     handleInputChange('division', newValue);
  //     setFaultyStation(null);
  //     setDivisionFirm('');
  //     fetchStation(divisionId);
  // };
  const handleDivisionChange = async (event, newValue) => {
    const divisionId = newValue.id;
    setDivision(newValue);
    handleInputChange("division", newValue);
    setFaultyStation(null);
    setDivisionFirm("");
    fetchStation(divisionId);

    // Uncheck the assign ticket checkbox if it's currently checked
    if (assignTicket) {
      setAssignTicket(false);
      setIncidentTicket({ ticketNo: "" });
      setTicketNoDisable(true); // Disable the ticket field
    }
  };

  const handleTripNoChange = (event) => {
    if (!division) {
      var failedMsg = "Please Select Division";
      // Show the result using SweetAlert
      Swal.fire({
        title: "Warning!",
        html: `<p><strong>${failedMsg}</strong></p>`,
        icon: "info",
        confirmButtonText: "OK",
        willOpen: () => {
          // Directly style SweetAlert popup during rendering
          const swalContainer = Swal.getPopup().parentNode;
          swalContainer.style.zIndex = "2000"; // Higher than your dialog's z-index
        },
      }).then((result) => {
        if (result.isConfirmed || result.dismiss) {
          // Run the code after the alert is dismissed
          console.log("SweetAlert was closed. Running the next function...");
        }
      });
      return;
    }

    const value = event.target.value; // Get value from the event
    const numericValue = value.replace(/\D/g, ""); // Remove non-numeric characters
    setTripNo(numericValue);
    handleInputChange("tripNo", numericValue);

    // Clear previous timer if it exists
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set a new timer (e.g., 500ms delay)
    debounceTimer.current = setTimeout(() => {
      fetchLastTripDate(division.id);
    }, 1500); // 1500ms delay
  };

  // const handleDateChange = (newDate) => {
  //     const epochTime = dayjs(newDate).valueOf();
  //     // alert(epochTime);
  //     setTripDate(epochTime);
  //     handleInputChange('tripDate', epochTime);
  // };
  const handleDateChange = (newDate) => {
    const epochTime = dayjs(newDate).valueOf();
    setTripDate(epochTime);
    handleInputChange("tripDate", epochTime);
  };

  // Add new handler for incident time
  const handleIncidentTimeChange = (newTime) => {
    // Clear previous timer if it exists
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (tripDate) {
      // Convert tripDate epoch to dayjs object
      const tripDateObj = dayjs(tripDate);

      // Extract hours and minutes from newTime
      const hours = dayjs(newTime).hour();
      const minutes = dayjs(newTime).minute();
      const seconds = dayjs(newTime).second();

      // Create new datetime by setting hours and minutes to tripDate
      const incidentDateTime = tripDateObj
        .hour(hours)
        .minute(minutes)
        .second(seconds)
        .valueOf(); // Convert back to epoch

      setIncidentTime(incidentDateTime);
      handleInputChange("incidentDateTime", incidentDateTime);
    }

    // Set a new timer (e.g., 500ms delay)
    debounceTimer.current = setTimeout(() => {
      if (!tripDate) {
        var failedMsg = "Please Input Trip Date";
        Swal.fire({
          title: "Warning!",
          html: `<p><strong>${failedMsg}</strong></p>`,
          icon: "info",
          confirmButtonText: "OK",
          willOpen: () => {
            const swalContainer = Swal.getPopup().parentNode;
            swalContainer.style.zIndex = "2000";
          },
        });
        setIncidentTime(null);
        handleInputChange("incidentTime", null);
        return;
      }
    }, 5000); // 5000ms delay
  };

  const handleTrainNoChange = (event) => {
    const value = event.target.value; // Get value from the event
    setTrainNo(value);
    handleInputChange("trainNo", value);
  };

  const handleLocoChange = async (event, newValue) => {
    if (newValue) {
      setloco(newValue);
      handleInputChange("loco", newValue);

      try {
        const token = serviceToken;
        const response = await axios.get(`/loco/${newValue.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        setLocoFirm(response.data.data.firm.name); // Adjust based on actual response structure
        setLocoType(response.data.data.locoType.name); // Adjust based on actual response structure
      } catch (error) {
        console.error("Error:", error.message);
      }
    } else {
      setloco(null);
      handleInputChange("loco", null);
    }
  };

  const handleFaultyStationChange = (event, newValue) => {
    if (newValue === null) {
      setFaultyStation(null);
      setDivisionFirm(""); // Clear the section firm value
      handleInputChange("faultyStation", null);
      return;
    }

    const stationId = newValue.id;
    setFaultyStation(newValue);
    handleInputChange("faultyStation", newValue);

    const selectedStationInfo = stations.find(
      (station) => station.id === stationId
    );

    if (selectedStationInfo) {
      setDivisionFirm(selectedStationInfo.firm.name); // Example, adjust as per your API response
    }
  };

  const handleBriefDescriptionChange = (event) => {
    event.persist();
    const value = event.target.value; // Get value from the event
    setBriefDescription(value);
    handleInputChange("briefDescription", value);
  };

  const handleTcasNtcasChange = (event, newValue) => {
    if (newValue === null) {
      setTCAS(null); // Clear the TCAS value
      handleInputChange("tcas", null);
      return;
    }

    setTCAS(newValue);

    handleInputChange("tcas", newValue);
  };

  const handleSignalNonCorrespondenceChange = (event, value) => {
    setSignalNonCorrespondence(value || "No"); // Default to "No" if value is null

    handleInputChange("signalCorrespondence", value);
  };

  const handleIssueCategoryChange = (event, newValue) => {
    if (newValue === null) {
      setIssueCategory(null);
      setpossibleIssue(null);
      setPossibleIssues([]);
      handleInputChange("issueCategory", null);
      return;
    }
    setpossibleIssue(null);
    setIssueCategory(newValue);
    handleInputChange("issueCategory", newValue);

    fetchPossibleIssue(newValue.id);
  };

  const handlePossibleIssueChange = (event, newValue) => {
    if (newValue === null) {
      setpossibleIssue(null); // Clear the TCAS value
      handleInputChange("possibleIssue", null);
      return;
    }

    setpossibleIssue(newValue);
    handleInputChange("possibleIssue", newValue);
  };

  const handleRootCauseDescriptionChange = (event) => {
    const value = event.target.value; // Get value from the event
    setRootCauseDescription(value);
    handleInputChange("rootCauseDescription", value);
  };

  const handlePossibleRootCauseChange = (event, newValue) => {
    if (newValue === null) {
      setPossibleRootCause(null);
      setRootCauseSubCategory(null);
      setRootCauseSubCategories([]);
      handleInputChange("possibleRootCause", null);
      return;
    }
    setRootCauseSubCategory(null);
    setPossibleRootCause(newValue);
    handleInputChange("possibleRootCause", newValue);
    fetchRootCauseSubCategory(newValue.id);
  };

  const handleRootCauseSubCategoryChange = (event, newValue) => {
    if (newValue === null) {
      setRootCauseSubCategory(null); // Clear the TCAS value
      handleInputChange("rootCauseSubCategory", null);
      return;
    }

    setRootCauseSubCategory(newValue);
    handleInputChange("rootCauseSubCategory", newValue);
  };

  const handleRemarksChange = (event) => {
    const value = event.target.value; // Get value from the event

    if (value != null) {
      setRemark(value);
      handleInputChange("remark", value);
    }
  };

  const handleTicketNoChange = (event, newValue) => {
    var selectedTicketNo = newValue;

    // if (selectedTicketNo === null || selectedTicketNo === undefined || String(selectedTicketNo) === 'undefined') {
    //     setIncidentTicket(null);
    //     setTicketItemDisable(false);
    // } else
    if (selectedTicketNo != null) {
      if (!division) {
        var failedMsg = "Please Select Division";
        // Show the result using SweetAlert
        Swal.fire({
          title: "Warning!",
          html: `<p><strong>${failedMsg}</strong></p>`,
          icon: "info",
          confirmButtonText: "OK",
          willOpen: () => {
            // Directly style SweetAlert popup during rendering
            const swalContainer = Swal.getPopup().parentNode;
            swalContainer.style.zIndex = "2000"; // Higher than your dialog's z-index
          },
        }).then((result) => {
          if (result.isConfirmed || result.dismiss) {
            // Run the code after the alert is dismissed
            console.log("SweetAlert was closed. Running the next function...");
          }
        });
        return;
      }

      // Finding the ticket object with matching ticketNo
      var selectedTicket = openTickets.find(
        (item) => item.ticketNo === selectedTicketNo
      );
      if (selectedTicket == null) {
        selectedTicket = { ticketNo: selectedTicketNo };
        setIncidentTicket(selectedTicket);
        handleInputChange("incidentTicket", selectedTicket);
      } else {
        fetchIncidentTicketById(selectedTicket?.ticketNo);
      }

      if (selectedTicketNo == "") {
        setTicketItemDisable(true);
      } else {
        if (sessionData.role.name === "ROLE_OEM") {
          setTicketItemDisable(true);
        } else {
          setTicketItemDisable(false);
        }
      }
    }

    // setRootCauseSubCategory(newValue);
  };

  // const handleTicketDescriptionChange = (event) => {
  //   const value = event.target.value; // Get value from the event

  //   if (value != null) {
  //     const updatedData = { ...incidentTicket, ["description"]: value };
  //     setIncidentTicket(updatedData);
  //     handleInputChange("incidentTicket", updatedData);
  //   }
  // };

  const handleAssignmentChange = (event, newValue) => {
    // var value = newValue;

    if (newValue != null) {
      const updatedData = { ...incidentTicket, ["assignTo"]: newValue };
      setIncidentTicket(updatedData);
      handleInputChange("incidentTicket", updatedData);
    }
  };

  const handleAssignedFirmsChange = (event, newValue) => {
    var value = newValue;

    if (newValue != null) {
      const updatedData = {
        ...incidentTicket,
        assignedFirms: newValue, // Update assignedFirms
        assignTo: "OEM", // Update assignTo
      };

      setIncidentTicket(updatedData);
      handleInputChange("incidentTicket", updatedData);
    }
  };

  const handleStatusChange = (event, newValue) => {
    var value = newValue;

    if (newValue != null) {
      const updatedData = {
        ...incidentTicket,
        ["status"]: newValue === "Open",
      };
      setIncidentTicket(updatedData);
      handleInputChange("incidentTicket", updatedData);
    }
  };

  const handleCriticalityLevelChange = (event, value) => {
    setcriticalityLevel(value || "Low"); // Default to "No" if value is null

    var critLevelEnum = 0;
    if (value === "Low") {
      critLevelEnum = 0;
    } else if (value === "Medium") {
      critLevelEnum = 1;
    } else if (value === "High") {
      critLevelEnum = 2;
    }

    handleInputChange("criticalityLevel", critLevelEnum);
  };

  const handleTargetDateChange = (newDate) => {
    // Format the date to YYYY-MM-DD for backend submission
    //const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
    const epochTime = dayjs(newDate).valueOf();
    // alert(epochTime);
    // setTripDate(epochTime);
    // handleInputChange('tripDate', epochTime);

    const updatedData = { ...incidentTicket, ["targetDate"]: epochTime };
    setIncidentTicket(updatedData);
    handleInputChange("incidentTicket", updatedData);
  };

  const handleClosureDateTimeChange = (newDate) => {
    // Format the date to YYYY-MM-DD for backend submission
    //const formattedDateForBackend = dayjs(newDate).format('YYYY-MM-DD');
    const epochTime = dayjs(newDate).valueOf();
    // alert(epochTime);
    // setTripDate(epochTime);
    // handleInputChange('tripDate', epochTime);

    const updatedData = { ...incidentTicket, ["closureDateTime"]: epochTime };
    setIncidentTicket(updatedData);
    handleInputChange("incidentTicket", updatedData);
  };

  // for fetching stations with divisions
  const fetchStation = async (divisionId) => {
    try {
      const token = serviceToken;
      const response = await axios.get(
        `/station/getAllStationsByDivision/${divisionId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setStations(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  const fetchPossibleIssue = async (issueCategoryId) => {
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

      setPossibleIssues(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  const fetchRootCauseSubCategory = async (rootCauseId) => {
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
      setRootCauseSubCategories(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  // for fetching stations with divisions
  const fetchIncidentTicketById = async (ticketNo) => {
    try {
      const token = serviceToken;
      const params = {
        ticketNo: ticketNo,
      };
      const response = await axios.get(
        `/incidentTicket/getIncidentTicketByNo`,
        {
          params,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      // setStations(response.data.data);
      var ticket = response.data.data;
      setIncidentTicket(ticket);
      handleInputChange("incidentTicket", ticket);
    } catch (error) {
      console.error("Error fetching stations:", error.message);
    }
  };

  const fetchLastTripDate = async (divisionId) => {
    try {
      var params = {
        // zoneId: filterZone.id,
        divisionId: divisionId,
      };

      const response = await axios.get(`/dashboard/getLastTripDateNo`, {
        params: params,
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      const lastTripDateNo = response.data.data;

      setLastTripDateNo(lastTripDateNo);
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  function formatDateToDDMMYYYY(dateString) {
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  }

  useEffect(() => {
    if (lastTripDateNo && tripNo != "") {
      var lastTripNo = lastTripDateNo.tripNo;
      var formTripNo = tripNo;
      if (lastTripNo != formTripNo && formTripNo != lastTripNo + 1) {
        Swal.fire({
          title: "Warning!",
          html: `<p><strong>Last Trip No is: ${lastTripNo}</strong></p>`, // Add dynamic value here
          icon: "info",
          confirmButtonText: "OK",
          willOpen: () => {
            // Directly style SweetAlert popup during rendering
            const swalContainer = Swal.getPopup().parentNode;
            swalContainer.style.zIndex = "2000"; // Higher than your dialog's z-index
          },
        }).then((result) => {
          if (result.isConfirmed || result.dismiss) {
            // Run the code after the alert is dismissed
            console.log("SweetAlert was closed. Running the next function...");
          }
        });
      }
    }
  }, [lastTripDateNo]);

  var yesNo = ["Yes", "No"];
  var assignmentOptions = ["OEM", "DIV"];
  var statusList = ["Open", "Close"];

  // To store the timer ID for debouncing
  const debounceTimer = useRef(null);

  return (
    <div>
      <Grid
        container
        spacing={0}
        direction="row" // Ensures items are arranged horizontally
        wrap="nowrap" // Prevents items from wrapping to the next line
        sx={{ minWidth: "800px" }}
      >
        <Grid item>
          <Box
            width="100px"
            display="flex"
            alignItems="center"
            justifyContent="center" // Aligns content horizontally
            height="50px" // Set a fixed height to make vertical centering effective
          >
            <IconButton
              onClick={() => props.onAddEmptyRow(props.id)}
              sx={{ paddingLeft: 0, paddingRight: 1 }}
              disabled={addBtnDisable}
            >
              <AddIcon sx={{ color: "green" }} />
            </IconButton>

            <IconButton
              onClick={() => props.onCopyRow(props.id)}
              sx={{ paddingLeft: 0, paddingRight: 1 }}
              disabled={copyBtnDisable}
            >
              <FileCopyIcon sx={{ color: "teal" }} />
            </IconButton>

            <IconButton
              onClick={() => props.onRemoveRow(props.id)}
              sx={{ paddingLeft: 0, paddingRight: 1 }}
              disabled={removeBtnDisable}
            >
              <CloseIcon sx={{ color: "red" }} />
            </IconButton>
          </Box>
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="sno"
            placeholder="S No."
            value={props.id + 1}
            sx={{
              width: "70px", // Set a fixed width in pixels
              display: "none",
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={props.divisions}
            getOptionLabel={(option) => option.code}
            name="divisionId"
            value={division || null}
            isOptionEqualToValue={(option, value) => option.id === value.id} // Custom equality check
            onChange={handleDivisionChange}
            disabled={divisionDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Division"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "150px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="tripNo"
            placeholder="Trip No."
            onChange={handleTripNoChange}
            value={tripNo}
            disabled={tripNoDisable}
            inputMode="numeric" // Brings up numeric keyboard on mobile
            sx={{
              width: "100px", // Set a fixed width in pixels
            }}
          />
        </Grid>

        {/* <Grid item>
                    <FormControl>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                placeholder="Trip Date"
                                renderInput={(props) => <TextField {...props} required />}
                                value={tripDate ? dayjs(tripDate) : null}
                                onChange={handleDateChange}
                                name="tripDate"
                                format="DD-MM-YYYY"
                                maxDate={dayjs()}
                                disabled={tripDateDisable}
                                sx={{
                                    width: '150px',
                                }}
                            />
                        </LocalizationProvider>
                    </FormControl>
                </Grid> */}

        {/* <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                placeholder="Trip Date"
                renderInput={(props) => <TextField {...props} required />}
                value={tripDate ? dayjs(tripDate) : null}
                onChange={handleDateChange}
                name="tripDate"
                format="DD-MM-YYYY"
                minDate={dayjs("2024-09-01")} // ✅ Minimum date: 1st Sept 2023
                maxDate={dayjs()} // ✅ Maximum date: Today
                disabled={tripDateDisable}
                sx={{
                  width: "150px",
                }}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
       

        <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <TimePicker
                placeholder="Incident Time"
                renderInput={(props) => <TextField {...props} required />}
                value={
                  incidentTime
                    ? dayjs(incidentTime)
                    : dayjs().hour(0).minute(0).second(0)
                }
                onChange={handleIncidentTimeChange}
                name="incidentTime"
                format="HH:mm:ss"
                ampm={false}
                disabled={incidentTimeDisable}
                sx={{
                  width: "150px",
                }}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid> */}

        <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                placeholder="Trip Date"
                renderInput={(props) => <TextField {...props} required />}
                value={tripDate ? dayjs(tripDate) : null}
                onChange={handleDateChange}
                name="tripDate"
                format="DD-MM-YYYY"
                minDate={dayjs("2024-09-01")}
                maxDate={dayjs()}
                disabled={tripDateDisable}
                sx={{ width: "150px" }}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>

        <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <TimePicker
                placeholder="Incident Time"
                renderInput={(props) => <TextField {...props} required />}
                value={
                  incidentTime
                    ? dayjs(incidentTime)
                    : dayjs().hour(0).minute(0).second(0)
                }
                onChange={handleIncidentTimeChange}
                name="incidentTime"
                format="HH:mm:ss"
                ampm={false}
                disabled={incidentTimeDisable}
                sx={{ width: "150px" }}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>

        <Grid item>
          <TextField
            type="text"
            name="trainNo"
            placeholder="Train No."
            onChange={handleTrainNoChange}
            value={trainNo}
            disabled={trainNoDisable}
            sx={{
              width: "100px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={props.locos}
            getOptionLabel={(option) => option.locoNo}
            value={loco || null} // Ensure loco is not undefined
            onChange={handleLocoChange}
            disabled={locoNoDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Loco No"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "150px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="locoFirm"
            placeholder="Loco Kavach OEM"
            value={locoFirm}
            fullWidth
            sx={{
              width: "150px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="locoType"
            placeholder="Loco Type"
            value={locoType}
            fullWidth
            sx={{
              width: "150px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={stations}
            getOptionLabel={(option) => option.code}
            name="faultyStation"
            value={faultyStation || null}
            onChange={handleFaultyStationChange}
            disabled={stnDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Station"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "150px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="divisionFirm"
            placeholder="Station Kavach OEM"
            value={divisionFirm}
            fullWidth
            sx={{
              width: "170px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="briefDescription"
            placeholder="Brief Description"
            onChange={handleBriefDescriptionChange}
            value={briefDescription || ""}
            validators={["required"]}
            errorMessages={["this field is required"]}
            multiline
            minRows={1} // Minimum rows before it starts to expand
            maxRows={Infinity} // Allows unlimited expansion, or set a specific number if desired
            sx={{
              width: "400px", // Set a fixed width in pixels
            }}
            disabled={briefDescDisable}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={props.tcasNTcas}
            getOptionLabel={(option) => option.name}
            name="tcasNtcas"
            value={tcas || null}
            onChange={handleTcasNtcasChange}
            disabled={tcasDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="KAVACH/Non-KAVACH"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={["Yes", "No"]} // Options array with 'Yes' and 'No'
            name="signalNonCorrespondence"
            value={signalNonCorrespondence}
            onChange={handleSignalNonCorrespondenceChange}
            disabled={signalCorrespDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Signal Non-Correspondence"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={props.issueCategories}
            getOptionLabel={(option) => option.name}
            name="issueCategory"
            value={issueCategory || null}
            onChange={handleIssueCategoryChange}
            disabled={issueCatDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Category"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={possibleIssues}
            getOptionLabel={(option) => option.name}
            name="possibleIssue"
            value={possibleIssue || null}
            onChange={handlePossibleIssueChange}
            disabled={possibleIssueDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Sub Category"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="rootCause"
            placeholder="OEM Analysis (To be filled by OEM)"
            onChange={handleRootCauseDescriptionChange}
            value={rootCauseDescription || ""}
            multiline
            minRows={1} // Minimum rows before it starts to expand
            maxRows={Infinity} // Allows unlimited expansion, or set a specific number if desired
            sx={{
              width: "400px", // Set a fixed width in pixels
            }}
            disabled={rootCauseDescDisable}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={props.possibleRootCauses}
            getOptionLabel={(option) => option.name}
            name="possibleRootcause"
            value={possibleRootCause || null}
            onChange={handlePossibleRootCauseChange}
            disabled={rootCauseCatDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Failure Category"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "250px", // Set a fixed width in pixels
            }}
          />
        </Grid>

        <Grid item>
          <Autocomplete
            options={rootCauseSubCategories}
            getOptionLabel={(option) => option.name}
            name="rootCauseSubcategory"
            value={rootCauseSubCategory || null}
            onChange={handleRootCauseSubCategoryChange}
            disabled={rootCauseSubCatDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Failure Sub Category"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "250px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={["Low", "Medium", "High"]} // Options array with 'Yes' and 'No'
            name="criticalityLevel"
            value={criticalityLevel}
            onChange={handleCriticalityLevelChange}
            disabled={criticalityDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Criticality Level"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px", // Set a fixed width in pixels
            }}
          />
        </Grid>
        <Grid item>
          <TextField
            type="text"
            name="scrRemarks"
            placeholder="Division Remarks"
            onChange={handleRemarksChange}
            value={remark || ""}
            multiline
            minRows={1} // Minimum rows before it starts to expand
            maxRows={Infinity} // Allows unlimited expansion, or set a specific number if desired
            sx={{
              width: "400px", // Set a fixed width in pixels
            }}
            disabled={divisionRemarkDisable}
          />
        </Grid>
        <Grid item>
          <FormControlLabel
            control={
              <Checkbox
                checked={assignTicket}
                onChange={handleAssignTicketChange}
                disabled={sessionData.role.name === "ROLE_OEM"}
              />
            }
            label="Assign Ticket"
            sx={{
              width: "200px", // Fixed width of 200px
              margin: 0, // Remove default margins
              display: "flex",
              alignItems: "center", // Vertically center the checkbox and label
              justifyContent: "center", // Horizontally center the checkbox and label
              border: "1px solid rgba(0, 0, 0, 0.23)", // MUI default border color
              borderRadius: "4px", // MUI default border radius
              "&:hover": {
                borderColor: "rgba(0, 0, 0, 0.87)", // Darker border on hover (MUI default)
              },
            }}
          />
        </Grid>

        <Grid item>
          <Autocomplete
            options={openTickets}
            getOptionLabel={(option) => option.ticketNo}
            freeSolo
            onInputChange={handleTicketNoChange}
            value={incidentTicket || null}
            disabled={ticketNoDisable}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select or Enter ticket no"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px",
            }}
          />
        </Grid>

        {/* <Grid>
          <TextField
            type="text"
            name="ticketDescription"
            placeholder="Ticket Description"
            onChange={handleTicketDescriptionChange}
            value={incidentTicket?.description || ""}
            multiline
            minRows={1} // Minimum rows before it starts to expand
            maxRows={Infinity} // Allows unlimited expansion, or set a specific number if desired
            sx={{
              width: "400px", // Set a fixed width in pixels
            }}
            disabled={ticketItemDisable}
          />
        </Grid> */}

        <Grid item>
          <Autocomplete
            options={assignmentOptions}
            freeSolo // allows entering values not listed in the options
            onInputChange={handleAssignmentChange}
            value={incidentTicket?.assignTo || ""}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select Assignment"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px", // Set a fixed width in pixels
            }}
            disabled={ticketItemDisable}
          />
        </Grid>
        <Grid item>
          <Autocomplete
            options={props.firms}
            getOptionLabel={(option) => option.name}
            multiple // Enables multiple selection
            value={incidentTicket?.assignedFirms || []}
            onChange={handleAssignedFirmsChange}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select OEM"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "300px", // Set a fixed width in pixels
            }}
            disabled={ticketItemDisable}
          />
        </Grid>
        <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                placeholder="Target Date"
                renderInput={(props) => <TextField {...props} required />}
                value={
                  incidentTicket?.targetDate
                    ? dayjs(incidentTicket?.targetDate)
                    : null
                }
                onChange={handleTargetDateChange}
                name="targetDate"
                // Format date as DD-MM-YYYY for frontend display
                format="DD-MM-YYYY"
                minDate={dayjs("2024-09-01")} // ✅ Minimum date: 1st Sept 2023
                // maxDate={dayjs()}
                sx={{
                  width: "150px", // Set a fixed width in pixels
                }}
                disabled={ticketItemDisable}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
        <Grid item>
          <Autocomplete
            options={statusList} // ['Open', 'Close']
            value={
              incidentTicket?.status !== undefined
                ? incidentTicket?.status
                  ? "Open"
                  : "Close"
                : ""
            } // Map true/false to 'Open'/'Close'
            freeSolo // allows entering values not listed in the options
            onChange={handleStatusChange}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select Status"
                variant="outlined"
                fullWidth
              />
            )}
            sx={{
              width: "200px",
            }}
            disabled={ticketItemDisable}
          />
        </Grid>
        {/* <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateTimePicker
                placeholder="Closure Date & Time"
                renderInput={(props) => <TextField {...props} required />}
                value={
                  incidentTicket?.closureDateTime
                    ? dayjs(incidentTicket?.closureDateTime)
                    : null
                }
                onChange={handleClosureDateTimeChange}
                name="closureDateTime"
                // Format date and time as DD-MM-YYYY HH:mm for frontend display
                format="DD-MM-YYYY HH:mm"
                maxDateTime={dayjs()} // Restrict to dates and times up to the current moment
                sx={{
                  width: "200px", // Adjusted width to fit datetime
                  marginRight: "10px",
                }}
                disabled={ticketItemDisable}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid> */}
        {/* <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateTimePicker
                placeholder="Closure Date & Time"
                renderInput={(props) => <TextField {...props} required />}
                value={
                  incidentTicket?.closureDateTime
                    ? dayjs(incidentTicket.closureDateTime)
                    : null
                }
                onChange={handleClosureDateTimeChange}
                name="closureDateTime"
                format="DD-MM-YYYY HH:mm"
                // Combine tripDate and incidentTime for minDateTime
                minDateTime={
                  tripDate && incidentTime
                    ? dayjs(tripDate)
                        .hour(dayjs(incidentTime).hour())
                        .minute(dayjs(incidentTime).minute())
                        .second(0)
                    : null
                }
                maxDateTime={dayjs()} // current time
                disabled={ticketItemDisable}
                sx={{ width: "200px", marginRight: "10px" }}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid> */}
        <Grid item>
          <FormControl>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateTimePicker
                placeholder="Closure Date & Time"
                renderInput={(props) => <TextField {...props} required />}
                value={
                  incidentTicket?.closureDateTime
                    ? dayjs(incidentTicket.closureDateTime)
                    : null
                }
                onChange={(newValue) => {
                  handleClosureDateTimeChange(newValue);
                }}
                name="closureDateTime"
                format="DD-MM-YYYY HH:mm"
                // Minimum date/time
                minDateTime={
                  tripDate && incidentTime
                    ? dayjs(tripDate)
                        .hour(dayjs(incidentTime).hour())
                        .minute(dayjs(incidentTime).minute())
                        .second(0)
                    : null
                }
                // Maximum date/time: current date and time up to the second
                maxDateTime={dayjs()
                  .hour(dayjs().hour())
                        .minute(dayjs().minute())
                        .second(0)
                } // Set max to current time
                disabled={ticketItemDisable}
                sx={{ width: "200px", marginRight: "10px" }}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
      </Grid>
    </div>
  );
});

export default memo(IncidentFormSingleRow);
