import React, { useEffect, useRef, useMemo } from "react";
import * as echarts from "echarts";
import { Box, LinearProgress, Typography } from "@mui/material";

const AnalysisClosingGraph = ({ data = { closed: 0, open: 0, total: 0 } }) => {
  const chartRef = useRef(null);

  // percentage (0-100) for the gauge
  const percent = useMemo(() => {
    const { closed, total } = data;
    return total ? Math.round((closed / total) * 100) : 0;
  }, [data]);

  useEffect(() => {
    const myChart = echarts.init(chartRef.current);

    const gaugeData = [
      {
        value: percent,
        title: { offsetCenter: ["0%", "0%"] },
        detail: { valueAnimation: true, offsetCenter: ["0%", "10%"] },
      },
    ];

    const option = {
      series: [
        {
          type: "gauge",
          startAngle: 90,
          endAngle: -270,
          pointer: { show: false },
          progress: {
            show: true,
            overlap: false,
            roundCap: true,
            clip: false,
          },
          axisLine: { lineStyle: { width: 40 } },
          splitLine: { show: false },
          axisTick: { show: false },
          axisLabel: { show: false },
          data: gaugeData,
          title: { fontSize: 14 },
          detail: {
            width: 50,
            height: 14,
            fontSize: 14,
            color: "inherit",
            formatter: "{value}%",
          },
        },
      ],
    };

    myChart.setOption(option);

    // update when percent changes
    myChart.setOption({
      series: [{ data: [{ value: percent }] }],
    });

    return () => myChart.dispose();
  }, [percent]);

  return (
    <Box>
      <div ref={chartRef} style={{ width: "100%", height: "250px" }} />
      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" sx={{ fontWeight: 200, mb: 0.5 }}>
          {percent}% Closed ({data.closed} / {data.total})
        </Typography>
        <LinearProgress
          variant="determinate"
          value={percent}
          sx={{
            height: 10,
            borderRadius: 2,
            backgroundColor: "#1289A7",
            "& .MuiLinearProgress-bar": { backgroundColor: "#1289A7" },
          }}
        />
      </Box>
    </Box>
  );
};

export default AnalysisClosingGraph;