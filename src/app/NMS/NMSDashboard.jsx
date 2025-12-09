import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Grid,
  MenuItem,
  Select,
  Typography,
  Box,
  Button,
  Stack,
  CircularProgress,
  Icon,
  Tooltip,
} from "@mui/material";
import {
  Download as DownloadIcon,
  Router,
  Schedule,
  TrendingUp,
} from "@mui/icons-material";

import SingleDSChart from "app/components/NMS_Graph/SingleDSChart";
import TrafficChart from "app/components/NMS_Graph/TrafficChart";
import { fetchRRD, fetchReport } from "app/api/rrdService";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import TextField from "@mui/material/TextField";

const DEVICES = [
  "Device 1",
  "Device 2",
  "Device 3",
  "Device 4",
  "CTC_UNION_SWITCH",
];
const RRD_MAP = {
  "Device 1": ["ctc_switch_traffic_in_10", "ctc_switch_traffic_in_8"],
  "Device 2": ["ctc_switch_uptime_6", "ctc_switch_ping_7"],
  "Device 3": ["ctc_switch_polling_time_5"],
  "Device 4": ["ctc_switch_traffic_in_9"],
  CTC_UNION_SWITCH: [
    "ctc_switch_traffic_in_10",
    "ctc_switch_polling_time_5",
    "ctc_switch_traffic_in_8",
    "ctc_switch_uptime_6",
    "ctc_switch_ping_7",
    "ctc_switch_traffic_in_9",
  ],
};

export default function NMSDashboard() {
  /* ---------- existing states ---------- */
  const [device, setDevice] = useState("CTC_UNION_SWITCH");
  const [selectedFile, setSelectedFile] = useState(
    RRD_MAP["CTC_UNION_SWITCH"][0]
  );
  const [chartData, setChartData] = useState([]);
  const [dsNames, setDsNames] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [unit, setUnit] = useState("Minutes");
  const [reportHost, setReportHost] = useState(null);
  const [reportSummary, setReportSummary] = useState([]);
  const [excelDownloadLoading, setExcelDownloadLoading] = useState(false);

  const hostId = "2";

  async function exportToExcel(device, start, end, host, reports) {
    try {
      setExcelDownloadLoading(true);

      const rows = [
        ["Device", host?.description || device],
        ["IP", host?.hostname || "-"],
        ["Location", host?.snmp_sysLocation || "-"],
        ["System Name", host?.snmp_sysName || "-"],
        ["SNMP Community", host?.snmp_community || "-"],
        ["Device Id", host?.id || "-"],
        ["Traffic Summary"],
        ["Metric", "Current", "Average", "Minimum", "Maximum", "Unit"],
        ...reports.map((r) => [
          r.dataSourceName,
          r.currentValue,
          r.avgValue,
          r.minValue,
          r.maxValue,
          r.unit,
        ]),
      ];

      const csvContent =
        "data:text/csv;charset=utf-8," +
        rows.map((r) => r.join(",")).join("\n");

      const fileName = `${host?.description || device}_${start || "all"}_${
        end || "all"
      }.csv`;

      const link = document.createElement("a");
      link.setAttribute("href", encodeURI(csvContent));
      link.setAttribute("download", fileName);
      link.click();
    } catch (error) {
      console.error("Error exporting Excel:", error);
      alert("Failed to export file. Please try again.");
    } finally {
      setExcelDownloadLoading(false);
    }
  }

  const Row = ({ label, value }) => (
    <Typography variant="body2">
      <b>{label}:</b> {value}
    </Typography>
  );

  const MetricRow = ({ label, value }) => {
    const isNumber = typeof value === "number";

    return (
      <Typography variant="body2">
        {label}: <b>{isNumber ? value.toFixed(4) : value}</b>
      </Typography>
    );
  };

  const formatDateFromEpochMillis = (epochMillis) => {
    if (!epochMillis) {
      return "";
    }

    const date = new Date(epochMillis);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  function calculateUptimeScale(values) {
    const flat = values.flat().filter((v) => v !== null);
    if (flat.length === 0) return { divider: 1, unit: "Minutes" };
    const max = Math.max(...flat);
    const mins = max / 60;
    if (mins < 180) return { divider: 1, unit: "Minutes" };
    if (mins < 1440) return { divider: 60, unit: "Hours" };
    return { divider: 1440, unit: "Days" };
  }

  const loadChart = async () => {
    const data = await fetchRRD(selectedFile, startDate, endDate);
    let uptimeScale = { divider: 1, unit: "Minutes" };
    if (selectedFile.includes("uptime")) {
      uptimeScale = calculateUptimeScale(data.values);
      setUnit(uptimeScale.unit);
    }
    const formatted = data.timestamps.map((t, idx) => {
      const row = { time: t, displayTime: new Date(t).toLocaleString() };
      data.values[idx].forEach((v, i) => {
        if (v === null) {
          row[data.dsNames[i]] = null;
          return;
        }
        let val = v;
        if (selectedFile.includes("uptime")) {
          val = v / 60 / uptimeScale.divider;
        }
        row[data.dsNames[i]] = Number(val.toFixed(2));
      });
      return row;
    });
    setChartData(formatted);
    setDsNames(data.dsNames);
  };

  const loadReport = async () => {
    const data = await fetchReport(selectedFile, hostId, startDate, endDate);
    setReportHost(data.cactiHost?.host || null);
    setReportSummary(data.reports || []);
  };

  useEffect(() => {
    loadChart();
    loadReport();
    const i = setInterval(() => {
      loadChart();
      loadReport();
    }, 5000);
    return () => clearInterval(i);
  }, [selectedFile, startDate, endDate]);

  function getYAxisLabel(file) {
    if (file.includes("traffic")) return "Bits per second (bps)";
    if (file.includes("uptime")) return unit;
    if (file.includes("polling")) return "Seconds";
    if (file.includes("ping")) return "Milliseconds (ms)";
    return "Value";
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box p={3}>
        <Typography variant="h5" mb={2}>
          Network System Monitoring Dashboard
        </Typography>

        <Grid container spacing={2} mb={3}>
          {/* Device */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: 120 }}>
              <CardContent>
                <Typography fontWeight={600}>Select Device</Typography>
                <Select
                  fullWidth
                  value={device}
                  onChange={(e) => {
                    setDevice(e.target.value);
                    setSelectedFile(RRD_MAP[e.target.value][0]);
                  }}
                  sx={{ mt: 1 }}
                >
                  {DEVICES.map((d) => (
                    <MenuItem key={d} value={d}>
                      {d}
                    </MenuItem>
                  ))}
                </Select>
              </CardContent>
            </Card>
          </Grid>

          {/* Graph Type */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: 120 }}>
              <CardContent>
                <Typography fontWeight={600}>Select Graph Name</Typography>
                <Select
                  fullWidth
                  value={selectedFile}
                  onChange={(e) => setSelectedFile(e.target.value)}
                  sx={{ mt: 1 }}
                >
                  {RRD_MAP[device].map((file) => (
                    <MenuItem key={file} value={file}>
                      {file}
                    </MenuItem>
                  ))}
                </Select>
              </CardContent>
            </Card>
          </Grid>

          {/* Start Date */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: 120 }}>
              <CardContent>
                <Typography fontWeight={600}>Start Date & Time</Typography>
                <DateTimePicker
                  value={startDate ? dayjs(startDate) : null}
                  onChange={(newValue) =>
                    setStartDate(newValue ? newValue.valueOf() : null)
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      size="small"
                      sx={{ mt: 1 }}
                    />
                  )}
                  inputFormat="DD-MM-YYYY HH:mm"
                  maxDateTime={dayjs()}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* End Date */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: 120 }}>
              <CardContent>
                <Typography fontWeight={600}>End Date & Time</Typography>
                <DateTimePicker
                  value={endDate ? dayjs(endDate) : null}
                  onChange={(newValue) =>
                    setEndDate(newValue ? newValue.valueOf() : null)
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      size="small"
                      sx={{ mt: 1 }}
                    />
                  )}
                  inputFormat="DD-MM-YYYY HH:mm"
                  maxDateTime={dayjs()}
                />
              </CardContent>
            </Card>
          </Grid>

          {/* Reset button */}
          <Grid item xs={12}>
            <Box display="flex" justifyContent="flex-end">
              <Button
                variant="contained"
                onClick={() => {
                  setStartDate(null);
                  setEndDate(null);
                }}
              >
                Reset Date
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* ---------------- REPORT PANEL ----------------*/}
        {reportHost && (
          <Card
            sx={{
              mb: 3,
              p: 3,
              borderRadius: 3,
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            }}
          >
            {/* Header */}
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={3}
            >
              <Typography variant="h6" fontWeight={700}>
                Device Report
              </Typography>

              <Tooltip title="Export to Excel">
                <Button
                  color="primary"
                  variant="outlined"
                  onClick={() =>
                    exportToExcel(
                      device,
                      formatDateFromEpochMillis(startDate) || "all",
                      formatDateFromEpochMillis(endDate) || "all",
                      reportHost,
                      reportSummary
                    )
                  }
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
            </Stack>

            {/* Content grid */}
            <Grid container spacing={3}>
              {/* Device Info */}
              <Grid item xs={12} md={4}>
                <Card
                  variant="outlined"
                  sx={{
                    borderRadius: 3,
                    p: 2,
                    height: "100%",
                    borderColor: "#E0E0E0",
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    mb={2}
                    display="flex"
                    alignItems="center"
                    gap={1}
                  >
                    <Schedule fontSize="small" /> Device Info
                  </Typography>

                  <Stack spacing={1.2}>
                    <Row label="Name" value={reportHost.description} />
                    <Row label="IP Address" value={reportHost.hostname} />
                    <Row
                      label="Location"
                      value={reportHost.snmp_sysLocation || "-"}
                    />
                    <Row label="Device ID" value={reportHost.id || "-"} />
                    <Row
                      label="SNMP Community"
                      value={reportHost.snmp_community || "-"}
                    />
                    <Row
                      label="SNMP Port"
                      value={reportHost.snmp_port || "-"}
                    />
                  </Stack>
                </Card>
              </Grid>

              {/* Traffic Summary */}
              <Grid item xs={12} md={8}>
                <Card
                  variant="outlined"
                  sx={{
                    borderRadius: 3,
                    p: 2,
                    borderColor: "#E0E0E0",
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    mb={2.5}
                    display="flex"
                    alignItems="center"
                    gap={1}
                  >
                    <TrendingUp color="success" fontSize="small" /> Traffic
                    Summary
                  </Typography>

                  <Grid container spacing={2}>
                    {reportSummary.map((r) => (
                      <Grid item xs={6} md={3} key={r.dataSourceName}>
                        <Card
                          sx={{
                            p: 2,
                            borderRadius: 3,
                            boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
                            background: "#fafafa",
                          }}
                        >
                          <Typography variant="body2" fontWeight={600}>
                            {r.dataSourceName}
                          </Typography>

                          <MetricRow label="Current" value={r.currentValue} />
                          <MetricRow label="Average" value={r.avgValue} />
                          <MetricRow label="Min" value={r.minValue} />
                          <MetricRow label="Max" value={r.maxValue} />
                          <MetricRow label="Unit" value={r.unit} />
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Card>
              </Grid>
            </Grid>
          </Card>
        )}

        <Card sx={{ p: 2 }}>
          {chartData.length === 0 ? (
            <Typography align="center" color="gray" fontSize={20}>
              No Data Available
            </Typography>
          ) : dsNames.length === 1 ? (
            <SingleDSChart
              data={chartData}
              dsNames={dsNames}
              yLabel={getYAxisLabel(selectedFile)}
            />
          ) : (
            <TrafficChart
              data={chartData}
              dsNames={dsNames}
              yLabel={getYAxisLabel(selectedFile)}
            />
          )}
        </Card>
      </Box>
    </LocalizationProvider>
  );
}
