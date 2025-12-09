import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';

const OEMBasedBarTicket = ({ data, height, width }) => {
  useEffect(() => {
    const chartDom = document.getElementById('chart');
    const myChart = echarts.init(chartDom);

    // Chart options
    const chartOptions = {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params) => {
          const month = params[0].axisValue;
          const details = params
            .map(
              (item) =>
                `<span style="color:${item.color};">●</span> <b>${item.seriesName}</b>: ${item.data.label}`
            )
            .join('<br>');
          return `<b>Month:</b> ${month}<br>${details}`;
        },
      },
      legend: {
        data: [], // Dynamically populated with firm names
      },
      xAxis: {
        type: 'category',
        data: [], // Dynamically populated with month names
        axisLabel: {
          rotate: 0, // Rotate month labels for better readability
        },
      },
      yAxis: {
        type: 'value',
        name: 'Time',
      },
      series: [], // Dynamically populated with series data
    };

    // Transform the data
    const months = data.map(item => item.month);
    const firmNames = new Set();
    const seriesData = {};

    // Populate series data
    data.forEach(item => {
      item.barGraphDataSetList.forEach(barData => {
        const firmName = barData.name;
        firmNames.add(firmName);

        if (!seriesData[firmName]) {
          seriesData[firmName] = {
            name: firmName,
            type: 'bar',
            label: {
              show: true,
              position: 'top',
              formatter: (params) => params.data.name,
            },
            data: [],
          };
        }

        seriesData[firmName].data.push({
          value: barData.value,
          name: barData.name,
          label: barData.label,
        });
      });
    });

    // Assign data to chart options
    chartOptions.xAxis.data = months;
    chartOptions.legend.data = Array.from(firmNames);
    chartOptions.series = Object.values(seriesData);

    // Render chart
    myChart.setOption(chartOptions);

    // Cleanup on unmount
    return () => {
      myChart.dispose();
    };
  }, [data]);

  return (
    <div
      id="chart"
      style={{ width: width || '100%', height: height || '600px' }}
    ></div>
  );
};

export default OEMBasedBarTicket;
