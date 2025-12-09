import { useTheme, Card, styled, Box } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios.js';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';
import { useNavigate } from 'react-router-dom';

const PieChartMajorCause = (props) => {
  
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

    const { majorIncidentsCauseWise } = props;

    if (!majorIncidentsCauseWise || majorIncidentsCauseWise.length === 0) {
      return;
    }

    // console.log(majorIncidentsCauseWise);
   
    const chartCause = document.getElementById('div_cause');
    if (!chartCause) {
      return;
    }

    // Initialize the chart
    const causeChart = echarts.init(chartCause);

    const option = {
      // color: majorIncidentsCauseWise.map(item => item.colorCode),
      tooltip: {
        trigger: 'item',
        formatter: function (params) {
          return `${params.name}: ${params.value} (${params.percent}%)`;
        }
      },
      legend: {
        orient: 'horizontal',
        left: 'right',
        // bottom:0,
        formatter: function (name) {
          // Find the item in the series data
          const item = majorIncidentsCauseWise.find((data) => data.name === name);
          return item ? `${item.name}: ${item.count}` : name;
        },
      },
      series: [
        {
          type: 'pie',
          radius: '50%',
          center: ['50%', '50%'],
          // top:'-18%',
          data: majorIncidentsCauseWise.map((item) => ({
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

    causeChart.setOption(option);

    // Add click event listener
    causeChart.on('click', async (params) => {
      // alert(params.name);
      const token = JSON.parse(localStorage.getItem('token'));

      const response = await axios.get(`/rootCauseSubCategory/getRootCauseSubCategoryByName/${params.name}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      // alert(response);
      var rootCause = response.data.data;
      if (rootCause) {
        window.open(
          `/incident?rootCauseSubCategoryId=${encodeURIComponent(rootCause.id)}&fromDate=${encodeURIComponent(props.fromDate)}&toDate=${encodeURIComponent(props.toDate)}`,
          '_blank'
        );        
      }
    });

    return () => {
      causeChart.dispose();
    };
  }, [props.majorIncidentsCauseWise]);

  return (

    <>
      <Card sx={{ px: 3, py: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 2 }}>
          <Title>Major Failures</Title>
          <SubTitle>Incidents</SubTitle>
        </Box>

        <div id="div_cause" style={{ 
          width: '100%', 
          height: '300px', 
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}></div>
      </Card>
    </>
  );
};

export default PieChartMajorCause;
