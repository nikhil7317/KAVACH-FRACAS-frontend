import { Card, useTheme } from '@mui/material';
import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios.js';

const IncidentDashboardPieChart = ({ data, chartId, height = "400px", fromDate, toDate }) => {
  const navigate = useNavigate();
  const chartRefs = useRef([]);
  

  const titleMap = {
  'Root Cause': 'Failure Category',
  'Root Cause Sub Category': 'Failure Sub Category',
};



  const chartDataList = data.chartDataList;
  const chartTitle = data.chartTitle;

  useEffect(() => {
    chartDataList.forEach((chartData, index) => {
      const chartDom = chartRefs.current[index];
      if (!chartDom) return;

      const myChart = echarts.init(chartDom);

      const option = {
        
        title: {
          // text: chartData.name,
          // text: chartData.name === 'Root Cause' ? 'Failure Category' : chartData.name,
          text: titleMap[chartData.name] || chartData.name,
          left: "center",
        },
        tooltip: {
          trigger: 'item',
          formatter: (params) => `${params.name}: ${params.value} (${params.percent}%)`,
        },
        legend: {
          orient: 'horizontal',
          bottom: 'bottom',
          formatter: function (name) {
            const item = chartData.chartDataList.find((data) => data.name === name);
            return item ? `${item.name}: ${item.count}` : name;
          },
        },
        series: [
          {
            type: 'pie',
            radius: '50%',
            center: ['50%', '50%'],
            data: chartData.chartDataList.map((item) => ({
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

      myChart.setOption(option);

      // Define the click handler
      const handleClick = async (params) => {
        const token = JSON.parse(localStorage.getItem('token'));
        if (chartTitle === 'Overall Summary') {
          if (index === 0) {
            const response = await axios.get(`/issueCategory/getIssueCategoryByName/${params.name}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            const issueCategory = response.data.data;
            if (issueCategory) {
              window.open(`/incident?issueCategoryId=${encodeURIComponent(issueCategory.id)}&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`, '_blank');
            }
          } else if (index === 1) {
            const response = await axios.get(`/possibleRootCause/getPossibleRootCauseByName/${params.name}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            const rootCause = response.data.data;
            if (rootCause) {
              window.open(`/incident?rootCauseId=${encodeURIComponent(rootCause.id)}&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`, '_blank');
            }
          } else if (index === 2) {
            const response = await axios.get(`/rootCauseSubCategory/getRootCauseSubCategoryByName/${params.name}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            const rootCauseSubCategory = response.data.data;
            if (rootCauseSubCategory) {
              window.open(`/incident?rootCauseSubCategoryId=${encodeURIComponent(rootCauseSubCategory.id)}&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`, '_blank');
            }
          }
        } else {
          let issueCat = "";
          if (chartTitle === 'Summary of Mode Change') {
            issueCat = "Mode Change";
          } else if (chartTitle === 'Summary of Undesirable Braking') {
            issueCat = "Undesirable Braking";
          } else if (chartTitle === 'Summary of Desirable Braking') {
            issueCat = "Desirable Braking";
          }
          const response = await axios.get(`/issueCategory/getIssueCategoryByName/${issueCat}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const issueCategory = response.data.data;
          if (index === 0) {
            const response = await axios.get(`/possibleIssue/getPossibleIssueByNameAndCategoryId`, {
              params: {
                name: params.name,
                categoryId: issueCategory.id
              },
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            const possibleIssue = response.data.data;
            if (issueCategory && possibleIssue) {
              window.open(
                `/incident?possibleIssueId=${encodeURIComponent(possibleIssue.id)}&issueCategoryId=${encodeURIComponent(issueCategory.id)}&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`,
                '_blank'
              );
            }
          } else if (index === 1) {
            const response = await axios.get(`/possibleRootCause/getPossibleRootCauseByName/${params.name}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            const rootCause = response.data.data;
            if (issueCategory && rootCause) {
              window.open(
                `/incident?rootCauseId=${encodeURIComponent(rootCause.id)}&issueCategoryId=${encodeURIComponent(issueCategory.id)}&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`,
                '_blank'
              );
            }
          } else if (index === 2) {
            const response = await axios.get(`/rootCauseSubCategory/getRootCauseSubCategoryByName/${params.name}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            });
            const rootCauseSubCategory = response.data.data;
            if (issueCategory && rootCauseSubCategory) {
              window.open(
                `/incident?rootCauseSubCategoryId=${encodeURIComponent(rootCauseSubCategory.id)}&issueCategoryId=${encodeURIComponent(issueCategory.id)}&fromDate=${encodeURIComponent(fromDate)}&toDate=${encodeURIComponent(toDate)}`,
                '_blank'
              );
            }
          }
        }
      };

      // Add click event listener
      myChart.on('click', handleClick);

      // Cleanup function to remove the event listener
      return () => {
        myChart.off('click', handleClick);
        myChart.dispose();
      };
    });
  }, [chartDataList, fromDate, toDate]); // Ensure the effect re-runs when these props change

  return (
    <Grid container spacing={1}>
      {chartDataList.map((_, index) => {
        const isLastObject = index === chartDataList.length - 1 && chartDataList.length % 2 !== 0;

        return (
          <Grid
            item
            xs={12}
            sm={isLastObject ? 12 : 6}
            md={isLastObject ? 12 : 4}
            lg={isLastObject ? 12 : 6}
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
                ref={(el) => (chartRefs.current[index] = el)}
                style={{ width: '100%', height }}
              ></div>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default IncidentDashboardPieChart;
