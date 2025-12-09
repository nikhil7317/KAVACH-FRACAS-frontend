import { Card } from '@mui/material';
import ReactEcharts from 'echarts-for-react';
import axios from 'axios.js';
import { useEffect, useState, useRef } from 'react';
import * as echarts from 'echarts';
import { Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const OEMBasedPieChart = ({ data, chartId }, { height, color = [] }) => {
  const navigate = useNavigate();
  const sessionData = JSON.parse(localStorage.getItem('sessionData'));
  var user_id = sessionData.user_id;
  var user_role = sessionData.user_role;
  // const [data, setData] = useState(null);

  var chartDataList = data.chartDataList;

  const chartRefs = useRef([]);

  useEffect(() => {
    chartDataList.forEach((chartData, index) => {
      const chartDom = chartRefs.current[index];
      if (!chartDom) return;

      const myChart = echarts.init(chartDom);

      const center = index === 0 ? ['65%', '60%'] : index === 1 ? ['70%', '40%'] : ['70%', '50%'];

      const option = {
        color: chartData.chartDataList.map(item => item.colorCode),
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          formatter: function (name) {
            // Find the item in the current chart's data
            const item = chartData.chartDataList.find((obj) => obj.name === name);
         
            return item ? `${item.name}: ${item.count}` : name;
          },
        },
        series: [
          {
            type: 'pie',
            radius: '45%',
            // center: center,
            data: chartData.chartDataList.map(item => ({ value: item.count, name: item.name })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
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
    <Grid container spacing={1}>
      {chartDataList.map((_, index) => {
        
        let gridSize;

        // Handle grid size based on conditions
        if (chartDataList.length === 2) {
          // If there are only two items
          gridSize = index === 0 ? 5 : 7;
        } else {
          // General case
          gridSize = index === 0 ? 5 : index === chartDataList.length - 1 ? 12 : 7;
        }

        const containerHeight = index < 2 ? '280px' : '400px';

        return (
          <Grid
            item
            xs={12}
            sm={gridSize}
            md={gridSize}
            lg={gridSize}
            key={index}
          >
            <Card
              sx={{
                p: 1,
                marginTop: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                key={index}
                ref={(el) => (chartRefs.current[index] = el)}
                style={{ width: '100%', height: containerHeight }}
              ></div>
            </Card>
          </Grid>
        );
      })}
    </Grid>

  );
};

export default OEMBasedPieChart;
