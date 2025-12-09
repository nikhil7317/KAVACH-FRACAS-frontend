import React, { useEffect, useState } from "react";
import {
  Box,
  styled,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import axios from "axios.js";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
}));

function LocoStatus() {
  const [runningLoco, setRunningLoco] = useState([]);
  const serviceToken = JSON.parse(localStorage.getItem("token"));
  const [hoveredCard, setHoveredCard] = useState(null);
  const [tableLoading, setTableLoading] = useState(true);

  useEffect(() => {
    const fetchRunningLoco = async () => {
      try {
        setTableLoading(true); // Start loading

        const response = await axios.get("/locomovement/running-locos", {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
        });

        const data = response.data.data;

        if (Object.keys(data).length === 0) {
          setRunningLoco([]);
        } else {
          const locoArray = Object.entries(data).map(([locoNo, time]) => ({
            locoNo,
            time,
          }));
          setRunningLoco(locoArray);
        }
      } catch (error) {
        console.error("Error:", error.message);
        setRunningLoco([]); // fallback to empty array
      } finally {
        setTableLoading(false); // Stop loading in all cases
      }
    };

    fetchRunningLoco();

    const intervalId = setInterval(fetchRunningLoco, 5 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  const hoverColors = [
    "rgba(206, 178, 252, 0.2)",
    "rgba(255, 99, 132, 0.2)",
    "rgba(54, 162, 235, 0.2)",
    "rgba(75, 192, 192, 0.2)",
    "rgba(255, 159, 64, 0.2)",
    "rgba(238,232,170, 0.2)",
    "rgba(189,183,107, 0.2)",
    "rgba(255, 215, 0, 0.2)",
    "rgba(255, 182, 193, 0.2)",
    "rgba(144, 238, 144, 0.2)",
    "rgba(173, 216, 230, 0.2)",
    "rgba(221, 160, 221, 0.2)",
    "rgba(240, 230, 140, 0.2)",
    "rgba(250, 128, 114, 0.2)",
    "rgba(238, 130, 238, 0.2)",
    "rgba(255, 228, 181, 0.2)",
    "rgba(255, 250, 205, 0.2)",
  ];

  const getRandomColor = () =>
    hoverColors[Math.floor(Math.random() * hoverColors.length)];

  const handleMouseEnter = (locoNo) => {
    setHoveredCard({ key: locoNo, color: getRandomColor() });
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  

  return (
    <Container>
      {tableLoading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="200px"
        >
          <CircularProgress />
        </Box>
      ) : runningLoco.length === 0 ? (
        <Typography variant="h6" align="center" color="textSecondary">
          No Data Available
        </Typography>
      ) : (
        <Grid container spacing={2}>
          {runningLoco.map((item) => (
            <Grid item xs={12} sm={6} md={3} lg={3} key={item.locoNo}>
              <Card
                variant="outlined"
                sx={{
                  px: { xs: 2, sm: 3 },
                  py: { xs: 1, sm: 1.5 },
                  transition:
                    "transform 0.4s ease-out, box-shadow 0.4s ease-out, background-color 0.3s ease",
                  boxShadow: "0 10px 20px rgba(0, 0, 0, 0.07)",
                  backgroundColor:
                    hoveredCard?.key === item.locoNo
                      ? hoveredCard.color
                      : "white",
                  "&:hover": {
                    transform: "translateY(-3px) scale(1.05)",
                    boxShadow:
                      "0 20px 40px rgba(0, 0, 0, 0.1), 0 20px 40px rgba(0, 0, 0, 0.4)",
                  },
                }}
                onMouseEnter={() => handleMouseEnter(item.locoNo)}
                onMouseLeave={handleMouseLeave}
              >
                <CardContent>
                  <Box display="flex" alignItems="center">
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{ marginRight: 1 }}
                    >
                      Loco No:
                    </Typography>
                    <Typography variant="h6" sx={{ color: "#44bd32" }}>
                      {item.locoNo}
                    </Typography>
                  </Box>

                  <Box display="flex" alignItems="center">
                    <Typography
                      variant="body2"
                      color="textPrimary"
                      sx={{ mt: 1 }}
                    >
                      Last Seen:
                    </Typography>{" "}
                    &nbsp;
                    <Typography
                      variant="h6"
                      sx={{
                        color: "rgb(254, 211, 48)",
                        textAlign: "center",
                        animation: "highlight 1s ease-in-out 0.5s infinite",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {item.time}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default LocoStatus;
