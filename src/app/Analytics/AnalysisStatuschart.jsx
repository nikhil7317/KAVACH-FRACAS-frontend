import { Grid, Card, Typography } from '@mui/material';
import axios from 'axios';
import { useTheme } from '@mui/material';
import { useEffect, useState } from 'react';
import ReactEcharts from 'echarts-for-react';
import * as echarts from 'echarts';

const AnalysisStatuschart = ({ data, title, height = "300px" }) => {
  const theme = useTheme();
  
  const option = {
    title: {
      text: title,
      left: 'center',
      textStyle: {
        color: theme.palette.text.primary,
      },
    },
    tooltip: {
      trigger: 'item',
    },
    legend: {
      orient: 'vertical',
      left: 'left',
    //   bottom: '10px', // Adjust the bottom position to add margin
      padding: [0, 0, 20, 0], // Add padding to the bottom of the legend box
      itemGap: 10, // Optional: Adds space between legend items
      
    },
    series: [
      {
        name: 'Incident Status',
        type: 'pie',
        radius: '50%',
        data: [
            { value: data.total, name: `Total: ${data.total}` },
            { value: data.open, name: `Open: ${data.open}` },
            { value: data.close, name: `Closed: ${data.close}` },
          ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  return (
    <ReactEcharts
      style={{ height: height, width: '100%' }}
      option={option}
    />
  );
};
export default AnalysisStatuschart;