import React from 'react';
import ReactECharts from 'echarts-for-react';

function AnalysisDoughnutChart() {
  const option = {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      top: '3%',
      left: 'center',
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '50%'], // Center position of the chart
        startAngle: 180, // Start angle
        endAngle: 360, // End angle
        data: [
          { value: 1048, name: 'Search Engine' },
          { value: 735, name: 'Direct' },
          { value: 580, name: 'Email' },
          { value: 484, name: 'Union Ads' },
          { value: 300, name: 'Video Ads' },
        ],
      },
    ],
  };

  return(
<div style={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%',marginTop:'20px'}}>

   <ReactECharts option={option} style={{ height: '400px', width: '300px' }} />
   </div>
  )
}

export default AnalysisDoughnutChart;
