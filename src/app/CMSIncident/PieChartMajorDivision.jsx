import { useTheme, Card, styled } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios.js';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';

const PieChartMajorDivision = (props) => {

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

    const { majorIncidentsDivisionWise } = props;

    if (!majorIncidentsDivisionWise || majorIncidentsDivisionWise.length === 0) {
      return;
    }

    // console.log(majorIncidentsDivisionWise);
   
    const chartDivision = document.getElementById('div_division');
    if (!chartDivision) {
      return;
    }

    // Initialize the chart
    const divisionChart = echarts.init(chartDivision);

    const option = {
      // color: majorIncidentsDivisionWise.map(item => item.colorCode),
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
          const item = majorIncidentsDivisionWise.find((data) => data.name === name);
          return item ? `${item.name}: ${item.count}` : name;
        },
      },
      series: [
        {
          type: 'pie',
          radius: '80%',
          left: '20%',
          data: majorIncidentsDivisionWise.map(item => ({ value: item.count, name: item.name })),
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

    divisionChart.setOption(option);

    // Add click event listener
    divisionChart.on('click', async (params) => {
      // alert(params.name);
      const token = JSON.parse(localStorage.getItem('token'));

      const response = await axios.get(`/division/getDivisionByCode/${params.name}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      // alert(response);
      var division = response.data.data;
      if (division) {
        window.open(
          `/CMSABN?divisionId=${encodeURIComponent(division.id)}&fromDate=${encodeURIComponent(props.fromDate)}&toDate=${encodeURIComponent(props.toDate)}`,
          '_blank'
        );
      }

    });

    return () => {
      divisionChart.dispose();
    };
  }, [props.majorIncidentsDivisionWise]);

  return (

    <>
      <Card sx={{ px: 3, py: 2 }}>
        <Title>Division wise</Title>
        <SubTitle>Incidents</SubTitle>

        <div id="div_division" style={{ width: '100%', height: '200px' }}></div>
      </Card>
      
    </>
  );
};

export default PieChartMajorDivision;
