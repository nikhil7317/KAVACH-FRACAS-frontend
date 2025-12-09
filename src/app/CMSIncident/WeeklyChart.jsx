import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material';

const WeeklyChart = ({ data, height, color = [] }) => {
  const theme = useTheme();
  const chartRef = useRef(null);

  var monthlyGraphDataList = data.monthlyGraphDataList;

  //console.log('monthlyGraphDataList- ', monthlyGraphDataList);

  useEffect(() => {
    loadDataOnlyOnce();
  }, []);

  const loadDataOnlyOnce = () => {
    getMonthlyChartData();
  };

  const getMonthlyChartData = () => {
    const array_month = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'June',
      'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'
    ];

    var stringAndCountListMain = monthlyGraphDataList[0].stringAndCountList || [];
    var barData = [];

    var legend_data = [];

    var barGroupTitles = stringAndCountListMain.map(item => item.name) || [];

    for (let i = 0; i < barGroupTitles.length; i++) {
    

      var data = [];


      legend_data.push(barGroupTitles[i]);


      for (let j = 0; j < monthlyGraphDataList.length; j++) {
        var stringAndCountList = monthlyGraphDataList[j].stringAndCountList;
        for (let k = 0; k < stringAndCountList.length; k++) {
          if (i == k) {
            var stringAndCount = stringAndCountList[k];
            data.push(stringAndCount.count);
            break;
          }
        }
      }
      barData.push(data);
    }

    //console.log("legend_data : ", legend_data);
    //console.log("barData : ", barData);

    const chartDom = chartRef.current;
    const myChart = echarts.init(chartDom);

    const option = {
      legend: { data: legend_data },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        formatter: (params) => {
          let tooltipContent = `${params[0].axisValueLabel}<br/>`;
          params.forEach(param => {
            tooltipContent += `${param.marker} ${param.seriesName}: ${param.value}<br/>`;
          });
          return tooltipContent;
        }
      },
     
      xAxis: {
        type: 'category',
        axisTick: { show: false },
        data: array_month
      },
      yAxis: {
        gridIndex: 0,
        type: 'value'
      },
      grid: { top: '10%', bottom: '10%', left: '5%', right: '5%' },
      series: barData.map((bar_count, index) => ({
        name: legend_data[index],
        type: 'line',
        barGap: 0,
        emphasis: {
          focus: 'series'
        },
        data: bar_count,
        smooth: true
      }))
    };

    myChart.setOption(option);

    return () => {
      myChart.dispose();
    };
  };




  return (
    <>
      <div ref={chartRef} style={{ width: '100%', height: height }}></div>
    </>
  );
};

export default WeeklyChart;
