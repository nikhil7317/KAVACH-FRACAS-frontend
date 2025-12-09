import 'react-toastify/dist/ReactToastify.css';
import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha"; // Import reCAPTCHA
import { LoadingButton } from "@mui/lab";
import {
  Card,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { Box, styled, useTheme } from "@mui/material";
import useAuth from "app/hooks/useAuth";
import { Formik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import "./styles.css";
import FooterLogin from "app/components/FooterLogin";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import HelpSupport from "app/components/HelpSupport";
import { toast, ToastContainer } from "react-toastify";


const FlexBox = styled(Box)(() => ({ display: "flex", alignItems: "center" }));

const JustifyBox = styled(FlexBox)(() => ({ justifyContent: "center" }));

const ContentBox = styled(Box)(() => ({
  height: "100%",
  padding: "32px",
  position: "relative",
  background: "rgba(0, 0, 0, 0.01)",
}));

const JWTRoot = styled(JustifyBox)(() => ({
  // background: 'azure',
  backgroundImage: "url(/assets/images/login_background/login_bg_9.png)",
  backgroundSize: "101% 100%",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundAttachment: "fixed",

  minHeight: "100% !important",
  "& .card": {
    maxWidth: 750,
    minHeight: 300,
    margin: "1rem",
    display: "flex",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    // position:'fixed',
  },
}));

const FooterWrapper = styled(Box)(() => ({
  width: "100%",
  position: "fixed",
  bottom: 0,
  left: 0,
  backgroundColor: "rgba(255, 255, 255, 0.7)", // White with 70% opacity

}));

// inital login credentials
const initialValues = {
  username: "",
  password: "",
  remember: true,
};

// form field validation schema
const validationSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, "Password must be 6 character long")
    .required("Password is required!"),
  username: Yup.string()
    .min(6, "Username must be 6 character long")
    .required("Username is required!"),
});

const RECAPTCHA_SITE_KEY = "6LeyflorAAAAAFfoZUf8cANLYLZixl-rlgfvGUOr";

const JwtLogin = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const [captchaToken, setCaptchaToken] = useState(null);
  const [highlightCaptcha, setHighlightCaptcha] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  // useEffect(() => {
  //   const timer = setTimeout(() => setLoading(false), 1000); // Adjust the duration as needed
  //   return () => clearTimeout(timer);
  // }, []);

  const handleFormSubmit = async (values) => {
    setLoading(true); // Start loading
    if (!captchaToken) {
      toast.error('Please complete the reCAPTCHA.');
      setHighlightCaptcha(true);
      setTimeout(() => setHighlightCaptcha(false), 2000);
      setLoading(false);
      return;
    }
    try {
      // Send recaptchaToken with login values
      login(values.username, values.password, captchaToken);
    } catch (e) {
      setLoading(false);
    }
  };
  return (
    <>
      <JWTRoot>
        <p
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            textDecoration: "none",
            zIndex: 10,
            textAlign: "left", // Ensure the overall block aligns to the left
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "70px",
              fontWeight: "bold",
              color: "#fffbf1",
              textShadow: "0 20px 25px #2e2e31, 0 40px 60px #2e2e31",
              letterSpacing: "-2px",
              lineHeight: "1",
              position: "relative",
            }}
          >
            FRACAS
            <span
              style={{
                display: "block",
                fontSize: "25px", // Smaller size for the slogan
                fontWeight: "normal",
                color: "#fffbf1",
                textShadow: "0 10px 15px #2e2e31",
                letterSpacing: "0px",
                position: "absolute", // Align relative to FRACAS
                top: "100%", // Place below FRACAS
                right: "0", // Align to the extreme right of FRACAS
                marginTop: "5px", // Add spacing between lines
              }}
            >
              for Kavach 3.2
            </span>
          </span>
          <span style={{ paddingLeft: "2%" }}>
            {/* <img src="/assets/images/fracas_logo.png" width="12%" alt='' /> */}
          </span>
        </p>

        <Card
          sx={{
            background: "white", // Light grey background with slight opacity
            boxShadow: "0px 20px 50px rgba(0, 0, 0, 0.6)", // Modern shadow
            borderRadius: "20px", // Rounded corners
            border: "none", // Remove border
            position: "relative",
            left: "34%",
            transform: "translateX(-10%)",
            width: "50vh",
            overflow: "hidden", // Ensure child elements don’t overflow the card
          }}
        >
          {/* Decorative Element */}
          <Box
            sx={{
              position: "absolute",
              top: "-30%", // Start well above the top of the card
              left: "-52%", // Start well left of the card
              width: "55%", // Make it wide enough to cover the left side
              height: "160%", // Make it tall enough to cover the full height
              background: "rgba(63, 81, 181, 0.2)", // Subtle accent color
              borderRadius: "30%", // Perfect circular shape
              zIndex: 0, // Place behind other elements
            }}
          />
          <JustifyBox sx={{ padding: "15px", position: "relative", zIndex: 2 }}>
            <img
              className="logo"
              src="/assets/images/login-images/Indian_Railway_Logo_2.png"
              style={{ maxWidth: "100px", height: "auto" }}
              alt=""
            />
          </JustifyBox>
          <Grid container>
            <Grid item sm={12} xs={12}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                className="animate-charcter"
                style={{
                  textAlign: "center",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: "bold",
                  padding: "0px",
                  marginBottom: "5px",
                  color: "#37474f", // Darker text color
                  position: "relative",
                  zIndex: 2,
                }}
              >
                FRACAS
              </Typography>
              <ContentBox>
                <Formik
                  onSubmit={handleFormSubmit}
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                >
                  {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                  }) => (
                    <form onSubmit={handleSubmit}>
                      <TextField
                        fullWidth
                        size="small"
                        type="username"
                        name="username"
                        label="Username"
                        variant="outlined"
                        onBlur={handleBlur}
                        value={values.username}
                        onChange={handleChange}
                        helperText={touched.username && errors.username}
                        error={Boolean(errors.username && touched.username)}
                        sx={{
                          mb: 2,
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px", // Rounded text fields
                          },
                        }}
                      />

                      <TextField
                        fullWidth
                        size="small"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        label="Password"
                        variant="outlined"
                        onBlur={handleBlur}
                        value={values.password}
                        onChange={handleChange}
                        helperText={touched.password && errors.password}
                        error={Boolean(errors.password && touched.password)}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          mb: 2,
                          "& .MuiOutlinedInput-root": {
                            borderRadius: "10px",
                          },
                        }}
                      />

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          width: "100%",
                          padding: "1px",
                        }}
                      >
                        <ReCAPTCHA
                          sitekey={RECAPTCHA_SITE_KEY}
                          style={{ marginBottom: 16 }}
                          className={highlightCaptcha ? "captcha-highlight" : ""}
                          onChange={token => {
                            setCaptchaToken(token);
                          }}
                          onExpired={() => setCaptchaToken('')}
                        />
                        <LoadingButton
                          type="submit"
                          variant="contained"
                          size="large"
                          sx={{
                            width: "100%",
                            borderRadius: "20px", // Fully rounded button
                            fontWeight: "bold",
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            transition: "all 0.3s ease",
                            background: "linear-gradient(135deg, #1976d2, #42a5f5)", // Gradient button
                            color: "#fff",
                            ":hover": {
                              transform: "scale(1.05)", // Slight scale effect
                              background: "linear-gradient(135deg, #1565c0, #2196f3)", // Darker gradient
                            },
                          }}
                          loadingIndicator="Signing In..."
                          loading={loading}
                        >
                          Login
                        </LoadingButton>
                      </Box>
                    </form>
                  )}
                </Formik>
              </ContentBox>
            </Grid>
          </Grid>
        </Card>


      </JWTRoot>
      <ToastContainer position="top-right" autoClose={3000} />
      <HelpSupport />
      <FooterWrapper>
        <FooterLogin />
      </FooterWrapper>
    </>
  );

};

export default JwtLogin;
