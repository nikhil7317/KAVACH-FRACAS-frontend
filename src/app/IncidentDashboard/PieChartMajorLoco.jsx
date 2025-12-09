import { useTheme, Card, styled, Box } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios.js';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';
import { useNavigate } from 'react-router-dom';

const PieChartMajorLoco = (props) => {
  const navigate = useNavigate();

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

    const { majorIncidentsLocoWise } = props;

    if (!majorIncidentsLocoWise || majorIncidentsLocoWise.length === 0) {
      return;
    }

    // console.log(majorIncidentsLocoWise);

    const chartLoco = document.getElementById('div_loco');
    if (!chartLoco) {
      return;
    }

    // Initialize the chart
    const locoChart = echarts.init(chartLoco);

    const option = {
      // color: majorIncidentsLocoWise.map(item => item.colorCode),
      tooltip: {
        trigger: 'item',
        formatter: function (params) {
          return `${params.name}: ${params.value} (${params.percent}%)`;
        }
      },
      legend: {
        orient: 'vertical',
        left: 'right',
        formatter: function (name) {
          // Find the item in the series data
          const item = majorIncidentsLocoWise.find((data) => data.name === name);
          return item ? `${item.name}: ${item.count}` : name;
        },
      },
      series: [
        {
          type: 'pie',
          radius: '70%',
          center: ['50%', '50%'],
          top:'-15%',
          data: majorIncidentsLocoWise.map((item) => ({
            value: item.count,
            name: item.name,
          })),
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

    locoChart.setOption(option);

    // Add click event listener
    locoChart.on('click', async (params) => {
      // alert(params.name);
      const token = JSON.parse(localStorage.getItem('token'));

      const responseRootCause = await axios.get(`/possibleRootCause/getPossibleRootCauseByName/Onboard Kavach`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      var rootCause = responseRootCause.data.data;

      const response = await axios.get(`/loco/getLocoByNo/${params.name}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      // alert(response);
      var loco = response.data.data;
      if (loco && rootCause) {
        window.open(
          `/incident?locoId=${encodeURIComponent(loco.id)}&fromDate=${encodeURIComponent(props.fromDate)}&toDate=${encodeURIComponent(props.toDate)}&rootCauseId=${encodeURIComponent(rootCause.id)}`,
          '_blank'
        );
      }
    });

    return () => {
      locoChart.dispose();
    };
  }, [props.majorIncidentsLocoWise]);

  return (

    <>
      <Card sx={{ px: 3, py: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 2 }}>
          <Title>Onboard Kavach</Title>
          <SubTitle>Incidents</SubTitle>
        </Box>

        <div id="div_loco" style={{ 
          width: '100%', 
          height: '250px', 
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}></div>
      </Card>

    </>
  );
};

export default PieChartMajorLoco;
