import { useTheme, Card, styled } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios.js';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';

const PieChartMajorStation = (props) => {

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

  useEffect(() => {

    const { majorIncidentsStationWise } = props;

    if (!majorIncidentsStationWise || majorIncidentsStationWise.length === 0) {
      return;
    }

    // console.log(majorIncidentsStationWise);
   
    const chartDiv = document.getElementById('div_station');
    if (!chartDiv) {
      return;
    }

    // Initialize the chart
    const stationChart = echarts.init(chartDiv);

    const option = {
      // color: majorIncidentsStationWise.map(item => item.colorCode),
      tooltip: {
        trigger: 'item',
        formatter: function (params) {
          return `${params.name}: ${params.value} (${params.percent}%)`;
        }
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        formatter: function (name) {
          // Find the item in the series data
          const item = majorIncidentsStationWise.find((data) => data.name === name);
          return item ? `${item.name}: ${item.count}` : name;
        },
      },
      series: [
        {
          type: 'pie',
          radius: '80%',
          left: '20%',
          data: majorIncidentsStationWise.map(item => ({ value: item.count, name: item.name })),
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

    stationChart.setOption(option);

    // Add click event listener
    stationChart.on('click', async (params) => {
      // alert(params.name);
      const token = JSON.parse(localStorage.getItem('token'));

      const response = await axios.get(`/station/getStationByCode/${params.name}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      // alert(response);
      var station = response.data.data;
      if (station) {
        window.open(
          `/CMSABN?stationId=${encodeURIComponent(station.id)}&fromDate=${encodeURIComponent(props.fromDate)}&toDate=${encodeURIComponent(props.toDate)}`,
          '_blank'
        );
      }
    });

    return () => {
      stationChart.dispose();
    };
  }, [props.majorIncidentsStationWise]);

  return (

    <>
      <Card sx={{ px: 3, py: 2 }}>
        <Title>Major 5 Station</Title>
        <SubTitle>Incidents</SubTitle>

        <div id="div_station" style={{ width: '100%', height: '200px' }}></div>
      </Card>
      
    </>
  );
};

export default PieChartMajorStation;
