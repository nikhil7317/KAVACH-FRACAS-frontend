import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material';

const PerformanceReportLineChart = ({ data, height, width, color = [] }) => {

  const theme = useTheme();
  const chartRef = useRef(null);

  useEffect(() => {
    if (data && data.length > 0) {
      loadChart(data);
    }
  }, [data]);

  const loadChart = (chartData) => {
    const chartDom = chartRef.current;
    const myChart = echarts.init(chartDom);

    // Extract dynamic legend and series
    const months = chartData.map((item) => item.month);
    const keys = Object.keys(chartData[0]).filter((key) => key !== 'month'); 

    const legendData = keys;
    const seriesData = keys.map((key) => ({
      name: key,
      type: 'bar',
      data: chartData.map((item) => item[key]),
      smooth: true,
    }));

    const option = {
      legend: {
        data: legendData,
        top: '0%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
        formatter: (params) => {
          let tooltipContent = `${params[0].axisValueLabel}<br/>`;
          params.forEach((param) => {
            tooltipContent += `${param.marker} ${param.seriesName}: ${param.value}<br/>`;
          });
          return tooltipContent;
        },
      },
      xAxis: {
        type: 'category',
        data: months,
      },
      yAxis: {
        type: 'value',
      },
      grid: { top: '15%', bottom: '15%', left: '5%', right: '5%' },
      series: seriesData,
    };

    myChart.setOption(option);

    return () => {
      myChart.dispose();
    };
  };

  return (
    <>
      <div ref={chartRef} 
        style={{ height: height ,display:'flex',justifyContent:'center',alignItems:'center',width:'100%',overflowX:'auto'}}></div>
    </>
  );
};

export default PerformanceReportLineChart;
