import * as echarts from 'echarts';
import { useEffect, useRef, useState } from 'react';
import { Grid, Card, styled } from '@mui/material';
import axios from 'axios.js';

const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
}));

const Title = styled('span')(() => ({
  fontSize: '1rem',
  fontWeight: '500',
  marginRight: '.5rem',
  textTransform: 'capitalize'
}));

const SubTitle = styled('span')(({ theme }) => ({
  fontSize: '0.875rem',
  color: theme.palette.text.secondary
}));

const KavachWeeklyTimeChart = () => {

  useEffect(() => {
    loadDataOnlyOnce();
  }, [loadDataOnlyOnce]);

  const loadDataOnlyOnce = () => {
    getWeeklyChartData();
  };

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  const getWeeklyChartData = async () => {
    try {
      const response = await axios.get('/locomovement/weekly-summary', {
        headers: {
          'Authorization': `Bearer ${serviceToken}`,
          'Content-Type': 'application/json'
        }
      });

      var apiResponse = response.data;
      const days = apiResponse.map(item => item.day);
      //const travelledMeterData = apiResponse.map(item => item.travelledMeter);
      const travelledMeterData = apiResponse.map(item => (item.travelledMeter / 1000).toFixed(2));

      const chartCause = document.getElementById('div_kavach');
      if (!chartCause) {
        return;
      }

      // Initialize the chart
      const causeChart = echarts.init(chartCause);

      const option = {
        color: ['#00DDFF', '#37A2FF', '#FF0087', '#FFBF00'],
        // title: {
        //   text: 'Gradient Stacked Area Chart'
        // },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            label: {
              backgroundColor: '#6a7985'
            }
          }
        },
        legend: {
          data: ['Total KM Run']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            boundaryGap: false,
            data: days
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: 'Total KM Run',
            type: 'line',
            stack: 'Total',
            smooth: true,
            lineStyle: {
              width: 0
            },
            showSymbol: false,
            areaStyle: {
              opacity: 0.8,
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: 'rgb(0, 221, 255)'
                },
                {
                  offset: 1,
                  color: 'rgb(77, 119, 255)'
                }
              ])
            },
            emphasis: {
              focus: 'series'
            },
            data: travelledMeterData
          }
        ]
      };

      causeChart.setOption(option);

      // Cleanup on component unmount
      return () => {
        causeChart.dispose();
      };

    } catch (error) {
      console.error('Error:', error.message);
    }

    

  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      getWeeklyChartData();
    }, 300000); // 300000 ms = 5 min

    // Cleanup the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);

  return (
    
    <Card sx={{ px: 3, py: 2 }}>
      <Title>Kavach Loco Total KM Run</Title>
      <SubTitle>Last Week</SubTitle>

      <div id="div_kavach" style={{ width: '100%', height: '300px' }}></div>
    </Card>
      
  );
};

export default KavachWeeklyTimeChart;
