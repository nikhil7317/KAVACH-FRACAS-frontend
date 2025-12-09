import React from 'react';
import ReactEcharts from 'echarts-for-react';

function PieChartAnalysis({ option }) {
  return <ReactEcharts option={option} style={{ height: 400, width: '100%' }} />;
}

export default PieChartAnalysis;
