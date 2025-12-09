import {
  Button,
  Grid,
  Icon,
  styled,
  Box,
  MenuItem,
  FormControl,
  Typography,
  Select,
  Card,
} from "@mui/material";
import { Span } from "app/components/Typography";
import { useEffect, useState } from "react";
import { Breadcrumb, SimpleCard } from "app/components";
import { TextValidator, ValidatorForm } from "react-material-ui-form-validator";
import axios from "axios.js";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { InputLabel } from "@mui/material";
import * as React from "react";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const TextField = styled(TextValidator)(() => ({
  width: "100%",
  marginBottom: "10px",
}));

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "20px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const UserProfile = (props) => {
  const [state, setState] = useState({});
  const [name, setName] = useState("");
  const [designations, setDesignations] = useState([]);
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [openSuccessAlert, setOpenSuccessAlert] = useState(false);
  const [openErrorAlert, setOpenErrorAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState({});
  const [finalMessage, setFinalMessage] = useState("");
  const [success_status, setSuccessStatus] = useState("");
  const [error_status, setErrorStatus] = useState("");
  const [openExistingAlert, setOpenExistingAlert] = useState();
  const [existingText, setExistingText] = useState();

  const sessionData = JSON.parse(localStorage.getItem("sessionData"));
  var user_id = sessionData.id;

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);
  const serviceToken = JSON.parse(localStorage.getItem("token"));
  const loadDataOnlyOnce = () => {
    async function getUserData() {
      try {
        const token = serviceToken;
        const response = await axios.get(`/user/${user_id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const response_data = response.data.data;
        setName(response_data.name);
        setDesignation(response_data.designation?.id);
        setContact(response_data.contact);
        setEmail(response_data.email);
        setPassword(response_data.password);
      } catch (error) {
        console.error("response", error.message);
      }
    }
    getUserData();
  };

  const handleDataSubmit = async () => {
    setLoading(true);

    const sessionData = JSON.parse(localStorage.getItem("sessionData"));
    var id = sessionData.id;

    try {
      const token = serviceToken;
      const response = await axios.put(
        "/user/",
        {
          name,
          email,
          designation: {
            id: parseInt(designation),
          },
          contact,
          id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data == "success") {
        setSuccessStatus("User Data Updated Successfully.");
        setOpenSuccessAlert(true);
        // setState({});
        loadDataOnlyOnce();
      }
    } catch (error) {
      setLoading(false);
      setOpenErrorAlert(true);
    }
    // }
  };

  // const serviceToken = JSON.parse(localStorage.getItem('token'));
  const handlePasswordSubmit = async () => {
    setLoading(true);

    const sessionData = JSON.parse(localStorage.getItem("sessionData"));
    var id = sessionData.id;

    try {
      const token = serviceToken;
      const response = await axios.put(
        "/user/",
        {
          password,
          id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status == 200) {
        setSuccessStatus("User Password Updated Successfully.");
        setOpenSuccessAlert(true);
        // setState({});
        loadDataOnlyOnce();
      }
    } catch (error) {
      setLoading(false);
      setOpenErrorAlert(true);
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
  }, []); // Empty dependency array to run effect only once when component  

  const handleExistingClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenExistingAlert(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Profile Update Section */}
        <Grid item xs={12}>
          <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h6" mb={2}>
              Update Profile
            </Typography>
            <ValidatorForm onSubmit={handleDataSubmit} onError={() => null}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    name="name"
                    label="Name"
                    value={name || ""}
                    onChange={(e) => setName(e.target.value)}
                    validators={["required"]}
                    errorMessages={["This field is required"]}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    name="email"
                    label="Email"
                    value={email || ""}
                    validators={["required"]}
                    errorMessages={["this field is required"]}
                    disabled={true}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <FormControl sx={{ minWidth: 170 }} fullWidth>
                    <InputLabel id="demo-select-small-label">
                      {" "}
                      Select Designation
                    </InputLabel>
                    <Select
                      labelId="demo-select-small-label"
                      id="demo-select-small"
                      name="designation"
                      value={designation || ""}
                      label="Select Designation"
                      onChange={(e) => setDesignation(e.target.value)}
                      fullWidth
                      required
                      errorMessages={[
                        "this field is required",
                        "Please Select Designation",
                      ]}
                    >
                      <MenuItem value=""></MenuItem>
                      {designations.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextValidator
                    fullWidth
                    name="contact"
                    label="Mobile Number"
                    value={contact || ""}
                    onChange={(e) => setContact(e.target.value)}
                    inputProps={{ maxLength: 10 }}
                    validators={["required", "matchRegexp:^[0-9]+$"]}
                    errorMessages={[
                      "This field is required",
                      "Only numbers are allowed",
                    ]}
                  />
                </Grid>

                <Grid
                  item
                  xs={12}
                  md={8}
                  display="flex"
                  justifyContent="flex-end"
                  alignItems="center"
                >
                  <Button variant="outlined" color="secondary" sx={{ mr: 1 }}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    startIcon={<Icon>send</Icon>}
                  >
                    Update
                  </Button>
                </Grid>
              </Grid>
            </ValidatorForm>
          </Card>
        </Grid>

        {/* Password Update Section */}
        <Grid item xs={12}>
          <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Typography variant="h6" mb={2}>
              Update Password
            </Typography>
            <ValidatorForm onSubmit={handlePasswordSubmit} onError={() => null}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    name="password"
                    type="password"
                    label="New Password"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    fullWidth
                    name="confirmPassword"
                    type="password"
                    label="Confirm Password"
                    value={confirmPassword || ""}
                    onChange={(e) => setconfirmPassword(e.target.value)}
                  />
                </Grid>

                <Grid
                  item
                  xs={12}
                  md={4}
                  display="flex"
                  justifyContent="flex-end"
                  alignItems="center"
                >
                  <Button variant="outlined" color="secondary" sx={{ mr: 1 }}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    startIcon={<Icon>send</Icon>}
                  >
                    Update
                  </Button>
                </Grid>
              </Grid>
            </ValidatorForm>
          </Card>
        </Grid>
      </Grid>

      {/* Snackbars */}
      <Snackbar
        open={openSuccessAlert}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="success" sx={{ width: "100%" }}>
          {success_status}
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
    </Container>
  );
};

export default UserProfile;
