import React, { useEffect, useMemo, useState } from "react";
import {
  styled,
  Grid,
  Box,
  Card,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Divider,
  Tooltip,
  Collapse,
  IconButton,
} from "@mui/material";
import dayjs from "dayjs";
import { useLocation } from "react-router-dom";
import axios from "axios.js";
import VisibilityIcon from "@mui/icons-material/Visibility";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
// ======= 1.  ORIGINAL ANALYSIS SECTION (ticket cards + list) =======
import AnalysisCard from "./AnalysisCard";
import AnalysisDashboardBarChart from "./AnalysisDashboardBarChart";
import AnalysisClosingGraph from "./AnalysisClosingGraph";
// ===================================================================

// ======= 2.  NEW ADVANCED ANALYTICS SECTION ========================
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  ReferenceLine,
  ComposedChart,
} from "recharts";
import { Stack } from "@mui/system";
// ===================================================================

// ---------- styles ----------
const Container = styled("div")(({ theme }) => ({
  marginLeft: 30,
  marginRight: 30,
  marginTop: 20,
  [theme.breakpoints.down("sm")]: { margin: 16 },
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  marginRight: ".5rem",
  textTransform: "capitalize",
}));

const SectionTitle = ({ children }) => (
  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
    {children}
  </Typography>
);

export default function AnalysisReport() {
  const location = useLocation();

  const {
    issueCategory,
    possibleRootCause,
    rootCauseSubCategory,
    id,
    station: legacyStationId,
    divisionId: legacyDivisionId,
    locoNumber: legacyLocoNumber,
  } = location.state || {};

  // ----------------------------------------------------------------
  // 2)  NEW ANALYTICS PARAMETERS
  // ----------------------------------------------------------------
  const {
    fromDate: passedFromDate,
    toDate: passedToDate,
    zoneId: passedZoneId,
    divisionId: passedDivisionId,
    station: passedStationId,
    locoNumber: passedLocoNumber,
  } = location.state || {};

  // ----------------------------------------------------------------
  // 3)  COMMON / DERIVED STATE
  // ----------------------------------------------------------------
  const fromDate =
    passedFromDate ||
    dayjs().subtract(1, "month").startOf("month").format("YYYY-MM-DD");
  const toDate = passedToDate || dayjs().format("YYYY-MM-DD");
  // const locoNumber = passedLocoNumber ?? legecyLocoNumber ?? 0; // Removed duplicate declaration

  const getStationByCode = async (code, serviceToken) => {
    try {
      const response = await axios.get(`station/getStationByCode/${code}`, {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      // Extract "data" field directly

      return response.data?.data?.id || 0;
    } catch (error) {
      console.error(`Error fetching station by code ${code}:`, error.message);
      return 0; // return null if error
    }
  };

  const serviceToken = JSON.parse(localStorage.getItem("token"));

  const zoneId = passedZoneId ?? 0;
  const divisionId = passedDivisionId ?? legacyDivisionId ?? 0;
  const stationCode = passedStationId ?? legacyStationId ?? 0;
  const [stationId, setStationId] = useState(0);
  const [stationParam, setStationParam] = useState({ id: 0, code: "ALL" });

  // useEffect(() => {
  //   let cancelled = false;

  //   const resolveStation = async () => {
  //     if (!stationCode) {
  //       setStationId(0);
  //       return;
  //     }
  //     const id = await getStationByCode(stationCode, serviceToken);
  //     if (!cancelled) setStationId(id);
  //   };

  //   resolveStation();

  //   return () => (cancelled = true);
  // }, [stationCode, serviceToken]);

  const station = stationId;
  //  const station = "";

  // Use the correct variable for locoNumber, fallback to 0 if not available
  const locoNumber = passedLocoNumber ?? legacyLocoNumber ?? 0;

  // ----------------------------------------------------------------
  // 4)  STATE FOR LEGACY SECTION
  // ----------------------------------------------------------------
  const [analysisData, setAnalysisData] = useState({
    uniqueOpenTickets: 0,
    uniqueClosedTickets: 0,
    totalUniqueTickets: 0,
    totalTickets: 0,
  });
  const [ticketDetails, setTicketDetails] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // ----------------------------------------------------------------
  // 5)  STATE FOR NEW ANALYTICS SECTION
  // ----------------------------------------------------------------
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [resp, setResp] = useState(null);
  const [expanded, setExpanded] = useState(false);

  // ----------------------------------------------------------------
  // 6)  LEGACY DATA FETCH
  // ----------------------------------------------------------------
  useEffect(() => {
    if (!issueCategory || !possibleRootCause || !rootCauseSubCategory) return;

    let apiEndpoint = "/report/getRepeatedIncidentAnalysis";
    let params = {
      fromDate,
      toDate,
      issueCategory,
      possibleRootCause,
      rootCauseSubCategory,
    };

    // if (id) {
    //   apiEndpoint = "/report/getLocoRepeatedIncidentAnalysis";
    //   params.locoId = id;
    // }
    // else if (station) {
    //   apiEndpoint = "/report/getStationRepeatedIncidentAnalysis";
    //   params.stationId = station;
    //   params.divisionId = divisionId;
    // }

    axios
      .get(apiEndpoint, {
        params,
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => setAnalysisData(res.data.data))
      .catch((err) => console.error("legacy fetch error", err));
  }, [
    fromDate,
    toDate,
    issueCategory,
    possibleRootCause,
    rootCauseSubCategory,
    // id,
    // station,
    // divisionId,
  ]);

  useEffect(() => {
    if (!issueCategory || !possibleRootCause || !rootCauseSubCategory) return;

    let apiEndpoint = "/report/getRepeatedIncidentTicketDetails";
    let params = {
      fromDate,
      toDate,
      issueCategory,
      possibleRootCause,
      rootCauseSubCategory,
    };

    // if (id) {
    //   apiEndpoint = "/report/getLocoIncidentTicketDetails";
    //   params.locoId = id;
    // } else if (station) {
    //   apiEndpoint = "/report/getStationIncidentTicketDetails";
    //   params.stationId = station;
    //   params.divisionId = divisionId;
    // }

    axios
      .get(apiEndpoint, {
        params,
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        const raw = res.data.data.ticketDetails || [];
        const map = new Map();
        raw.forEach((t) => {
          if (!map.has(t.ticketNo)) {
            map.set(t.ticketNo, { ...t, nameList: new Set([t.name]) });
          } else {
            map.get(t.ticketNo).nameList.add(t.name);
          }
        });
        const finalList = Array.from(map.values()).map((ticket) => ({
          ...ticket,
          name: Array.from(ticket.nameList).join(", "),
        }));
        setTicketDetails(finalList);
      })
      .catch((err) => console.error("ticket details error", err));
  }, [
    fromDate,
    toDate,
    issueCategory,
    possibleRootCause,
    rootCauseSubCategory,
    // id,
    // station,
  ]);

  // 7)  NEW ANALYTICS DATA FETCH
  useEffect(() => {
    const token = serviceToken;
    let isMounted = true;
    const doFetch = async () => {
      try {
        const body = {
          fromDate,
          toDate,
          // zoneId,
          // divisionId,
          stationCode,
          locoNumber,
          token,
          content: {
            issueCategory,
            possibleRootCause,
            rootCauseSubCategory,
          },
        };
        const { data } = await axios.post("/analysis/send", body, {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            "Content-Type": "application/json",
          },
          timeout: 5000, // optional – fail fast
        });
        if (!isMounted) return;
        setResp(data);
      } catch (e) {
        if (!isMounted) return;
        console.warn("Advanced analytics unavailable:", e); // keep resp === null so the section is simply skipped
      } finally {
        if (isMounted) setLoading(false); // spinner only for this section
      }
    };

    // only call if we have the required fields
    if (issueCategory && possibleRootCause && rootCauseSubCategory) {
      doFetch();
    } else {
      setLoading(false); // nothing to load
    }

    return () => (isMounted = false);
  }, [
    fromDate,
    toDate,
    zoneId,
    divisionId,
    station,
    issueCategory,
    possibleRootCause,
    rootCauseSubCategory,
  ]);
  // ----------------------------------------------------------------
  // 8)  HELPERS – LEGACY
  // ----------------------------------------------------------------
  const formatEpochDate = (epoch) =>
    epoch ? dayjs(epoch).format("DD-MM-YYYY") : "";

  const buildMonthlyTrend = (tickets = []) => {
    const unique = new Map();
    tickets.forEach(
      (t) => !unique.has(t.ticketNo) && unique.set(t.ticketNo, t)
    );

    const monthMap = {};
    unique.forEach((t) => {
      const mk = dayjs(t.closeDateTime).format("YYYY-MM");
      monthMap[mk] = monthMap[mk] || { open: 0, close: 0 };
      t.status ? monthMap[mk].open++ : monthMap[mk].close++;
    });

    return Array.from({ length: 12 }, (_, i) => {
      const m = dayjs().month(i);
      const mk = m.format("YYYY-MM");
      const d = monthMap[mk] || { open: 0, close: 0 };
      return { month: m.format("MMM"), ...d };
    });
  };

  // ----------------------------------------------------------------
  // 9)  HELPERS – NEW ANALYTICS (updated for new response shape)
  // ----------------------------------------------------------------
  const charts = resp?.charts || {};
  const eda = resp?.eda || {};
  const prediction = resp?.prediction?.overall || {};
  const prophet7 = resp?.prediction?.prophet?.["7d"] || []; // NEW
  const shap = resp?.xai?.global_importance || []; // NEW
  const monthlyBar = resp?.charts?.bar_timeseries || []; // NEW

  /* -------  old charts still work (mapped to new keys)  ------- */
  const dailySeries = useMemo(
    () =>
      (charts.line_daily || []).map((d) => ({
        date: d.date,
        value: Number(d.value || 0),
      })),
    [charts]
  );
  const byStation = (eda.stations_list || [])
    .sort((a, b) => b.count - a.count) // new key -> count
    .map((s) => ({ name: s.name, value: s.count }));
  const dayOrder = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const dayOfWeek =
    (eda.seasonality?.day_of_week &&
      Object.entries(eda.seasonality.day_of_week)
        .map(([k, v]) => ({
          name: k,
          value: v,
        }))
        .sort((a, b) => dayOrder.indexOf(a.name) - dayOrder.indexOf(b.name))) ||
    [];

  const stationPareto = useMemo(() => {
    const total = byStation.reduce((s, r) => s + (r.value || 0), 0) || 1;
    let cum = 0;
    return byStation.map((r) => {
      cum += r.value || 0;
      return {
        name: r.name,
        value: r.value,
        cumPct: +((100 * cum) / total).toFixed(1),
      };
    });
  }, [byStation]);

  const predBars = useMemo(() => {
    if (!prediction?.pred_7d) return [];
    const mk = (hor, obj) =>
      obj && {
        horizon: hor,
        expected: obj.expected_events,
        low: obj.expected_events_95ci?.[0],
        high: obj.expected_events_95ci?.[1],
      };
    return ["pred_7d", "pred_15d", "pred_30d"]
      .map((k) => mk(k.replace("pred_", "").replace("d", "d"), prediction[k]))
      .filter(Boolean);
  }, [prediction]);

  /* -------  NEW helper for monthly bar  ------- */
  // const monthlyData = useMemo(
  //   () => monthlyBar.map((m) => ({ month: m.month, Incidents: m.count })),
  //   [monthlyBar]
  // );
  const monthlyData = useMemo(
    () =>
      monthlyBar.map((m) => ({
        month: m.month,
        Incidents: m.barGraphDataSetList?.[0]?.count || 0, // match dataKey
      })),
    [monthlyBar]
  );

  /* -------  NEW helper for prophet 7d  ------- */
  const prophetData = useMemo(
    () =>
      prophet7.map((p) => ({
        date: p.ds,
        yhat: +p.yhat.toFixed(2),
        yhat_lower: +p.yhat_lower.toFixed(2),
        yhat_upper: +p.yhat_upper.toFixed(2),
      })),
    [prophet7]
  );


const highlightSummaryText = (text = "") => {
  if (!text) return null;

  // Match numbers, decimals, percentages, and key words
  const regex =
    /(\b\d+(?:\.\d+)?%?\b|\b(high|critical|severe|low|medium|risk|alert)\b)/gi;

  const matches = [...text.matchAll(regex)];
  if (matches.length === 0) return text;

  const parts = [];
  let lastIndex = 0;

  matches.forEach((match, idx) => {
    const [value] = match;
    const start = match.index ?? 0;
    const end = start + value.length;

    // Push normal text before match
    if (start > lastIndex) {
      parts.push(<span key={`text-${idx}`}>{text.slice(lastIndex, start)}</span>);
    }

    // Push highlighted match
    parts.push(
      <Box
        key={`highlight-${idx}`}
        component="span"
        sx={{
          color: "#fff",
          bgcolor: "#2563eb",
          px: 0.7,
          py: 0.2,
          mx: 0.3,
          borderRadius: "6px",
          fontWeight: 700,
          display: "inline-block",
        }}
      >
        {value}
      </Box>
    );

    lastIndex = end;
  });

  // Add any remaining text after the last match
  if (lastIndex < text.length) {
    parts.push(<span key="remaining">{text.slice(lastIndex)}</span>);
  }

  return parts;
};



  return (
    <Container>
      {/* Top stats */}
      <Grid container spacing={2} sx={{ mb: 1 }}>
        <Grid item xs={12}>
          <Typography variant="subtitle2" color="text.secondary">
            Station: {stationCode || "ALL"} · {issueCategory} →{" "}
            {possibleRootCause} → {rootCauseSubCategory}
          </Typography>
        </Grid>
      </Grid>
      {/* ============================================================
          LEGACY – four summary cards
      ============================================================ */}
      <Grid container spacing={1} sx={{ mb: 1 }}>
        {[
          "Unique OpenTickets",
          "Unique CloseTickets",
          "Total Unique Tickets",
          "Total Tickets",
        ].map((title, idx) => (
          <Grid item xs={12} sm={6} lg={3} key={idx}>
            <AnalysisCard
              title={title}
              value={
                [
                  analysisData.uniqueOpenTickets,
                  analysisData.uniqueClosedTickets,
                  analysisData.totalUniqueTickets,
                  analysisData.totalTickets,
                ][idx]
              }
              trend="up"
              data={[5, 10, 15, 12, 20, 18, 22, 25, 23, 27, 30, 28]}
              borderBottomColor={
                ["#EA2027", "#7bed9f", "#1289A7", "#833471"][idx]
              }
              imagePath={
                [
                  "../assets/images/checklist.png",
                  "../assets/images/file.png",
                  "../assets/images/documents.png",
                  "../assets/images/stamp.png",
                ][idx]
              }
            />
          </Grid>
        ))}
      </Grid>

      {/* ============================================================
          LEGACY – ticket list
      ============================================================ */}

      <Card
        sx={{
          maxHeight: 350,
          overflowY: "auto",
          p: 2,
          background: "#ffffff",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
          borderRadius: "8px",
          mt: 2,
          mb: 2,
        }}
      >
        <Typography variant="h6" sx={{ mt: 1, mb: 1 }}>
          Ticket Summary
        </Typography>
        <Grid container spacing={2}>
          {ticketDetails.map((ticket, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card
                sx={{
                  p: 2,
                  borderRadius: "16px",
                  background: "#f1f2f6",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                  position: "relative",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1}
                >
                  <Typography fontWeight="bold" fontSize="1rem">
                    {ticket.ticketNo}
                  </Typography>
                  <VisibilityIcon
                    onClick={() => {
                      setSelectedTicket(ticket);
                      setDialogOpen(true);
                    }}
                    sx={{ color: "#192a56", cursor: "pointer" }}
                  />
                </Box>
                <Typography fontSize="0.8rem">
                  <strong>Assign To:</strong> {ticket.assignTo || ""}
                </Typography>
                <Typography
                  fontSize="0.8rem"
                  display="flex"
                  alignItems="center"
                >
                  <strong>Loco No:</strong>&nbsp;
                  {Array.isArray(ticket.locoNo)
                    ? ticket.locoNo[0]
                    : ticket.locoNo || ""}
                  {Array.isArray(ticket.locoNo) && ticket.locoNo.length > 1 && (
                    <Tooltip
                      title={
                        <div>
                          {ticket.locoNo.map((loco, i) => (
                            <div key={i}>{loco}</div>
                          ))}
                        </div>
                      }
                      arrow
                      placement="top"
                      sx={{
                        "& .MuiTooltip-tooltip": {
                          backgroundColor: "#2c3e50",
                          color: "#ecf0f1",
                          fontSize: "0.75rem",
                          borderRadius: "8px",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        },
                      }}
                    >
                      <InfoOutlinedIcon
                        fontSize="small"
                        sx={{ ml: 0.5, color: "#192a56", cursor: "pointer" }}
                      />
                    </Tooltip>
                  )}
                </Typography>
                <Box
                  sx={{
                    height: 6,
                    width: "100%",
                    borderRadius: "0 0 16px 16px",
                    backgroundImage: `linear-gradient(to right, ${
                      ticket.status ? "#c0392b, #e74c3c" : "#27ae60, #2ecc71"
                    })`,
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Card>
      {/* -----------------------------------------------------------
          NEW ANALYTICS UI (kept old cards + 3 new cards)
      ----------------------------------------------------------- */}
      {loading ? (
  <Box
    sx={{
      mt: 4,
      mb: 4,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress size={50} />
  </Box>
) : resp ? (
        <>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 600,
              mt: 2,
              mb: 2,
              letterSpacing: 1,
              background: "linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textAlign: "center",
            }}
          >
            Incidents AI Analysis
          </Typography>

          {/* -------  Insights / Recommended Actions  ------- */}
          <Card
            sx={{
              p: 3,
              mt: 2,
              mb: 2,
              borderRadius: 3,
              background: "linear-gradient(135deg,#fff 0%,#f9fafb 100%)",
            }}
          >
            <Box sx={{ mb: 1 }}>
              <Typography
                variant="h6"
                sx={{ mb: 1, fontWeight: 700, color: "primary.main" }}
              >
                Insights
              </Typography>

              <Stack spacing={1.5}>
                {/* Always show the first summary */}
                <Box
                  onClick={() => setExpanded(!expanded)}
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: "rgba(59,130,246,0.1)",
                    border: "1px solid rgba(59,130,246,0.3)",
                    transition: "all 0.3s ease",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    "&:hover": { bgcolor: "rgba(59,130,246,0.15)" },
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#1e3a8a",
                      fontWeight: 600,
                      lineHeight: 1.5,
                    }}
                  >
                    {highlightSummaryText((resp?.insights?.summary || [])[0])}
                  </Typography>

                  {resp?.insights?.summary?.length > 1 && (
                    <IconButton sx={{ color: "#1e3a8a" }} disableRipple>
                      {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </IconButton>
                  )}
                </Box>

                {/* Expandable section */}
                <Collapse in={expanded}>
                  <Stack spacing={1.5} mt={1}>
                    {(resp?.insights?.summary || []).slice(1).map((t, idx) => (
                      <Box
                        key={`extra-${idx}`}
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: "rgba(59,130,246,0.1)",
                          border: "1px solid rgba(59,130,246,0.3)",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <Typography
                          variant="body1"
                          sx={{
                            color: "#1e3a8a",
                            fontWeight: 600,
                            lineHeight: 1.5,
                          }}
                        >
                          {highlightSummaryText(t)}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Collapse>
              </Stack>
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ mb: 1, fontWeight: 700, color: "success.main" }}
              >
                Recommended Actions
              </Typography>
              <Stack spacing={1.5}>
                {(resp?.insights?.recommended_actions || [])
                  .concat(resp?.insights?.selection_recommended_actions || [])
                  .map((t, idx) => (
                    <Box
                      key={`act-${idx}`}
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: "rgba(16,185,129,0.1)",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{ color: "#065f46", fontWeight: 600 }}
                      >
                        {t}
                      </Typography>
                    </Box>
                  ))}
              </Stack>
            </Box>
          </Card>

          {/* -------  NEW CARDS START  ------- */}
          <Grid container spacing={2} sx={{ mb: 2 }}>
            {/* Monthly trend */}
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  Monthly Incidents
                </Typography>
                <Box sx={{ height: 260 }}>
                  <ResponsiveContainer>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis allowDecimals={false} />
                      <ReTooltip />
                      <Bar
                        dataKey="Incidents"
                        fill="#06b6d4"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </Card>
            </Grid>

           
          </Grid>

          {/* -------  ORIGINAL CHARTS ( untouched )  ------- */}
          <Card
            sx={{
              p: 2,
              background: "#fff",
              boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
              borderRadius: "8px",
              mb: 2,
            }}
          >
            <Grid container spacing={2}>
              {/* Daily trend */}
              <Grid item xs={12}>
                <Card sx={{ p: 2 }}>
                  <SectionTitle>Trends Over Time</SectionTitle>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={dailySeries}
                        margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="date"
                          tick={{ fontSize: 11 }}
                          minTickGap={20}
                        />
                        <YAxis allowDecimals={false} />
                        <ReTooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="value"
                          name="Incidents"
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              {/* Day of week */}
              <Grid item xs={12} md={6}>
                <Card sx={{ p: 2 }}>
                  <SectionTitle>Average Incidents Per Day of Week</SectionTitle>
                  <Box sx={{ height: 260 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dayOfWeek}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis allowDecimals={false} />
                        <ReTooltip />
                        <Bar
                          dataKey="value"
                          name="Incidents"
                          radius={[6, 6, 0, 0]}
                        >
                          {(dayOfWeek || []).map((_, i) => (
                            <Cell
                              key={`cell-${i}`}
                              fill={
                                [
                                  "#4e79a7",
                                  "#f28e2b",
                                  "#e15759",
                                  "#76b7b2",
                                  "#59a14f",
                                  "#edc949",
                                  "#af7aa1",
                                ][i % 7]
                              }
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              {/* Prediction bars */}
              <Grid item xs={12} md={6}>
                <Card sx={{ p: 2 }}>
                  <SectionTitle>Pattern Prediction (%)</SectionTitle>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mb: 1, display: "block" }}
                  >
                    Bars show expected counts · error whiskers show 95% CI
                  </Typography>
                  <Box sx={{ height: 260 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={predBars}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="horizon" type="category" />
                        <YAxis dataKey="expected" allowDecimals={false} />
                        <ReTooltip />
                        <Legend />
                        <Scatter
                          name="Expected"
                          data={predBars}
                          fill="#f28e2b"
                        />
                        <Line
                          type="monotone"
                          dataKey="expected"
                          stroke="#f28e2b"
                          strokeWidth={2}
                          strokeDasharray="4 4"
                          dot={false}
                          isAnimationActive={false}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              {/* Station pareto */}
              <Grid item xs={12}>
                <Card sx={{ p: 2 }}>
                  <SectionTitle>Station wise Incidents</SectionTitle>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mb: 1, display: "block" }}
                  >
                    Bars: incidents by station · Line: cumulative %
                  </Typography>
                  <Box sx={{ height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stationPareto}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          interval={0}
                          angle={-35}
                          textAnchor="end"
                          height={70}
                        />
                        <YAxis yAxisId="left" allowDecimals={false} />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          domain={[0, 100]}
                          tickFormatter={(v) => `${v}%`}
                        />
                        <ReTooltip />
                        <Legend />
                        <defs>
                          <linearGradient
                            id="modernGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="50%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                        </defs>
                        <Bar
                          yAxisId="left"
                          dataKey="value"
                          name="Incidents"
                          fill="#06b6d4"
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="cumPct"
                          name="Cumulative %"
                          dot={false}
                          stroke="#6366f1"
                          strokeWidth={2}
                        />
                        <ReferenceLine
                          yAxisId="right"
                          y={80}
                          stroke="url(#modernGradient)"
                          strokeWidth={3}
                          strokeDasharray="6 6"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Card>
        </>
      ) : null}
      {/* ============================================================
          LEGACY – ticket detail dialog
      ============================================================ */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 2,
            backgroundColor: "#fdfdfd",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            fontSize: "1.25rem",
            color: "#0a3d62",
          }}
        >
          Ticket Details
        </DialogTitle>

        <DialogContent dividers>
          {selectedTicket && (
            <Box
              display="grid"
              gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr" }}
              columnGap={3}
              rowGap={2}
            >
              <Typography>
                <strong>Zone:</strong> {selectedTicket.zone?.code}
              </Typography>
              <Typography>
                <strong>Division:</strong> {selectedTicket.division?.code}
              </Typography>
              <Typography>
                <strong>Firm:</strong> {selectedTicket.name}
              </Typography>
              <Typography>
                <strong>Description:</strong> {selectedTicket.description}
              </Typography>

              {selectedTicket.status === false && (
                <Typography>
                  <strong>Ticket Close Date:</strong>{" "}
                  {formatEpochDate(selectedTicket.closeDateTime)}
                </Typography>
              )}

              {selectedTicket.status === true && selectedTicket.tripDate && (
                <Typography>
                  <strong>Ticket Open Days:</strong>{" "}
                  {Math.floor(
                    (new Date() - new Date(selectedTicket.tripDate)) /
                      (1000 * 60 * 60 * 24)
                  )}
                </Typography>
              )}

              <Typography>
                <strong>Status:</strong>
                <Box
                  component="span"
                  sx={{
                    ml: 1,
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "12px",
                    backgroundColor: selectedTicket.status
                      ? "#ffe0e0"
                      : "#e0f2f1",
                    color: selectedTicket.status ? "#c62828" : "#2e7d32",
                    fontWeight: 600,
                  }}
                >
                  {selectedTicket.status ? "Open" : "Closed"}
                </Box>
              </Typography>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setDialogOpen(false)}
            variant="contained"
            sx={{ borderRadius: "8px", fontWeight: 600 }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
