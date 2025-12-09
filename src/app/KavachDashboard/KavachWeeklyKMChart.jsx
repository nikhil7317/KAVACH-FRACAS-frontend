import * as echarts from 'echarts';
import { useEffect, useState } from 'react';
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

const KavachWeeklyKMChart = () => {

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
      const totalTimeMinData = apiResponse.map(item => item.totalTimeMin);
      //const totalTimeMinData = apiResponse.map(item => (item.totalTimeMin / 60).toFixed(2));

      const chartCause = document.getElementById('div_kavach_running');
      if (!chartCause) {
        return;
      }

      // Initialize the chart
      const causeChart = echarts.init(chartCause);

      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: ['Running Minutes']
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
            name: 'Running Minutes',
            type: 'line',
            smooth: true,
            
            
            data: totalTimeMinData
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
      <Title>Kavach Loco Running Minutes</Title>
      <SubTitle>Last Week</SubTitle>

      <div id="div_kavach_running" style={{ width: '100%', height: '300px' }}></div>
    </Card>
      
  );
};

export default KavachWeeklyKMChart;
