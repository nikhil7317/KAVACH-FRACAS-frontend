import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import { useTheme, Grid, Card } from '@mui/material';

const BarchartgroupByKernex = ({ data, height, color = [] }) => {
  const theme = useTheme();
  const chartRef = useRef(null);

  useEffect(() => {
    const chartDom = chartRef.current;
    const myChart = echarts.init(chartDom);

    const months = data.map(item => item.month);
    const openData = data.map(item => item.open);
    const closeData = data.map(item => item.close);
    const totalData = data.map(item => item.total);

    const option = {
    //   color: color.length > 0 ? color : [theme.palette.primary.main, theme.palette.secondary.main, theme.palette.error.main],
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        data: ['Total', 'Open', 'Close'],
        formatter: function (name) {
          const value = name === 'Open' ? openData.reduce((a, b) => a + b, 0) :
                        name === 'Close' ? closeData.reduce((a, b) => a + b, 0) :
                        totalData.reduce((a, b) => a + b, 0);
          return `${name} (${value})`;
        }
      },
      xAxis: {
        type: 'category',
        data: months,
        axisLabel: {
          interval: 0,
        //   rotate: , // Rotate labels if they overlap
          formatter: function (value) {
            return value.length > 5 ? value.slice(0, 3) + '..' : value;
          }
        }
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: 'Open',
          type: 'line',
          data: openData,
          smooth: true
        },
        {
          name: 'Close',
          type: 'line',
          data: closeData,
          smooth: true
        },
        {
          name: 'Total',
          type: 'line',
          data: totalData,
          smooth: true
        }
      ]
    };

    myChart.setOption(option);

    return () => {
      myChart.dispose();
    };
  }, [data, color, theme]);

  return <div ref={chartRef} style={{ width: '100%', height: height }}></div>;
};

export default BarchartgroupByKernex;
