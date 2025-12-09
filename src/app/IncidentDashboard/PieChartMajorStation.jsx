import { useTheme, Card, styled, Box } from '@mui/material';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as echarts from 'echarts';
import axios from 'axios.js';

const PieChartMajorStation = (props) => {
  const navigate = useNavigate();

  const Title = styled('span')(() => ({
    fontSize: '1rem',
    fontWeight: '500',
    marginRight: '.5rem',
    textTransform: 'capitalize',
  }));

  const SubTitle = styled('span')(({ theme }) => ({
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
  }));

  useEffect(() => {
    const { majorIncidentsStationWise } = props;

    if (!majorIncidentsStationWise || majorIncidentsStationWise.length === 0) {
      return;
    }

    const chartDiv = document.getElementById('div_station');
    if (!chartDiv) {
      return;
    }

    // Initialize the chart
    const stationChart = echarts.init(chartDiv);

    const option = {
      tooltip: {
        trigger: 'item',
        formatter: function (params) {
          return `${params.name}: ${params.value} (${params.percent}%)`;
        },
      },
      legend: {
        orient: 'vertical',
        left: 'right',
        formatter: function (name) {
          const item = majorIncidentsStationWise.find((data) => data.name === name);
          return item ? `${item.name}: ${item.count}` : name;
        },
      },
      series: [
        {
          type: 'pie',
          radius: '70%',
          center: ['50%', '50%'],
          data: majorIncidentsStationWise.map((item) => ({
            value: item.count,
            name: item.name,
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

    stationChart.setOption(option);

    // Add click event listener
    stationChart.on('click', async (params) => {
      // alert(params.name);
      const token = JSON.parse(localStorage.getItem('token'));
     
      const responseRootCause = await axios.get(`/possibleRootCause/getPossibleRootCauseByName/Station Kavach`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      var rootCause = responseRootCause.data.data;
    
      const response = await axios.get(`/station/getStationByCode/${params.name}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
     
      var station = response.data.data;
      if (station && rootCause) {
        window.open(
          `/incident?stationId=${encodeURIComponent(station.id)}&fromDate=${encodeURIComponent(props.fromDate)}&toDate=${encodeURIComponent(props.toDate)}&rootCauseId=${encodeURIComponent(rootCause.id)}`,
          '_blank'
        );
      }
    });

    return () => {
      stationChart.dispose();
    };
  }, [props.majorIncidentsStationWise, navigate]);

  return (
    <Card sx={{ px: 3, py: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ mb: 2 }}>
        <Title>Station Kavach</Title>
        <SubTitle>Incidents</SubTitle>
      </Box>

      <div id="div_station" style={{ 
        width: '100%', 
        height: '250px', 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}></div>
    </Card>
  );
};

export default PieChartMajorStation;
