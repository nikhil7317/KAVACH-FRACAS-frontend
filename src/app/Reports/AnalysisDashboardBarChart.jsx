import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material';

const AnalysisDashboardBarChart = ({ data = [], height = '300px', width = '100%', color = [] }) => {
  const theme = useTheme();
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0) return;

    const chart = echarts.init(chartRef.current);

    const months = data.map(item => item.month);
    const datasetList = data[0]?.barGraphDataSetList || [];

    const legendData = datasetList.map(item => item.name);

    // Alternate between bar and line (you can customize this logic)
    const series = legendData.map((legendName, index) => {
      const seriesData = data.map(monthItem => monthItem.barGraphDataSetList[index]?.value || 0);
      return {
        name: legendName,
        type: index % 2 === 0 ? 'bar' : 'line',  // Even index as bar, odd index as line
        stack: index % 2 === 0 ? 'total' : undefined,
        emphasis: { focus: 'series' },
        smooth: true,
        data: seriesData
      };
    });

    const option = {
      color,
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' }
      },
      legend: { data: legendData },
      xAxis: {
        type: 'category',
        data: months
      },
      yAxis: {
        type: 'value'
      },
      series
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      chart.dispose();
      window.removeEventListener('resize', handleResize);
    };
  }, [data, color]);

  return (
    <div
      ref={chartRef}
      style={{
        height,
        width,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // overflowX: 'auto',
      }}
    />
  );
};

export default AnalysisDashboardBarChart;
