import { useTheme } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios.js';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';

const DailyChart = ({ data, chartId }, { height, color = [] }) => {
  const sessionData = JSON.parse(localStorage.getItem('sessionData'));
  var user_id = sessionData.user_id;
  var user_role = sessionData.user_role;
 

  var chartDataList = data.chartDataList;

  const chartRefs = useRef([]);

  useEffect(() => {
    chartDataList.forEach((data, index) => {
      const chartDom = chartRefs.current[index];
      if (!chartDom) return;

      const myChart = echarts.init(chartDom);

      const option = {
        color: data.chartDataList.map(item => item.colorCode),
        tooltip: {
          trigger: 'item',
          formatter: function (params) {
            return `${params.name}: ${params.value} (${params.percent}%)`;
          }
        },
        // legend: {
        //   orient: 'vertical',
        //   left: 'left',
          
        // },
        series: [
          {
            type: 'pie',
            radius: '50%',
            data: data.chartDataList.map(item => ({ value: item.count, name: item.name })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      };

      myChart.setOption(option);

      return () => {
        myChart.dispose();
      };
    });
  }, [chartDataList]);

  return (
    // <ReactEcharts style={{ height: height, width: '100%' }} option={{ ...option }} />;

    <>
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around' }}>
        {chartDataList.map((_, index) => (
          <div
            key={index}
            ref={el => chartRefs.current[index] = el}
            style={{ flex: 1, minWidth: '300px', height: '300px' }}
          ></div>
        ))}
      </div>
    </>
  );
};

export default DailyChart;
