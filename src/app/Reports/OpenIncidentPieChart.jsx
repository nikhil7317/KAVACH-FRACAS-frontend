import React, { useCallback } from "react";
import ReactECharts from "echarts-for-react";
import axios from "axios.js";

const OpenIncidentPieChart = ({ data, chartId, fromDate, toDate }) => {
  const pieChartData = data.chartDataList.map((item) => ({
    value: item.count,
    name: item.name,
    itemStyle: { color: item.colorCode },
  }));

  const options = {
    title: {
      text: data.name,
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    legend: {
      orient: "horizontal",
      bottom: "0%",
      left: "center",
      formatter: function (name) {
        const item = data.chartDataList.find((d) => d.name === name);
        return item ? `${item.name}: ${item.count}` : name;
      },
    },
    series: [
      {
        name: "Incidents",
        type: "pie",
        radius: "55%",
        top: "10%",
        bottom: "25%",
        center: ["50%", "40%"],
        data: pieChartData,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };

  const handleChartClick = useCallback(
    async (params) => {
      try {
        const token = JSON.parse(localStorage.getItem("token"));
        const response = await axios.get(
          `/rootCauseSubCategory/getRootCauseSubCategoryByName/${params?.name}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const rootCauseList = response.data.data;
        const rootCause = Array.isArray(rootCauseList) && rootCauseList.length > 0 ? rootCauseList[0] : null;

        if (rootCause?.id) {
          window.open(
            `/OpenIncidentTicketsReport?rootCauseSubCategoryId=${encodeURIComponent(
              rootCause.id
            )}&fromDate=${encodeURIComponent(
              fromDate
            )}&toDate=${encodeURIComponent(toDate)}`,
            "_blank"
          );
        }
      } catch (error) {
        console.error("Error fetching root cause subcategory:", error);
      }
    },
    [fromDate, toDate]
  );

  const onEvents = {
    click: handleChartClick,
  };

  return <ReactECharts option={options} onEvents={onEvents} />;
};

export default OpenIncidentPieChart;
