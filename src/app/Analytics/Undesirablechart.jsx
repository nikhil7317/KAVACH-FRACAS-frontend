import { useTheme } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';

const Undesirablechart = ({ data, height = "300px", color = [] }) => {
  const theme = useTheme();
 // Ensure data is defined and has the necessary structure
 const chartData = data || [];
 const labels = chartData.map(item => item.firm);
 const values = chartData.map(item => item.total);

 // Define the chart options
 const option = {
   title: {
     text: 'OEM Based Undesirable Breaking',
     left: 'center',
     textStyle: {
       color: theme.palette.text.primary,
     },
   },
   tooltip: {
     trigger: 'item',
     formatter: function (params) {
      return `${params.name}: ${params.value} (${params.percent}%)`;
    }
   },
   legend: {
     orient: 'vertical',
     left: 'left',
   },
   series: [
     {
       name: 'Undesirable Breaking',
       type: 'pie',
       radius: '50%',
       data: chartData.map(item => ({
         value: item.total,
         name: item.firm,
       })),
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

export default Undesirablechart;
