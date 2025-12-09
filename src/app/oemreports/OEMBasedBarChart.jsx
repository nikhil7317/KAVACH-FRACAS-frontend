import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material';

const OEMBasedBarChart = ({ data, height, color = [] }) => {
  const theme = useTheme();
  const chartRef = useRef(null);

  var barGroupList = data.barGroupList;

  //console.log('barGroupList- ', barGroupList);

  useEffect(() => {
    loadDataOnlyOnce();
  }, []);

  const loadDataOnlyOnce = () => {
    getMonthlyChartData();
  };

  const getMonthlyChartData = () => {
   

    const xAxisTitles = barGroupList.map(group => group.title);
    var stringAndCountListMain = barGroupList[0].barDataList || [];
   
    var barData = [];



    var legend_data = [];

    var barGroupTitles = stringAndCountListMain.map(item => item.name) || [];

    for (let i = 0; i < barGroupTitles.length; i++) {
  

      var data = [];


      legend_data.push(barGroupTitles[i]);


      for (let j = 0; j < barGroupList.length; j++) {
        var stringAndCountList = barGroupList[j].barDataList;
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
        data: xAxisTitles,
      },
      yAxis: {
        gridIndex: 0,
        type: 'value'
      },
      grid: { top: '10%', bottom: '10%', left: '5%', right: '5%' },
      series: barData.map((data, index) => ({
        name: legend_data[index],
        type: 'bar',
        barGap: 0,
        emphasis: {
          focus: 'series'
        },
        data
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

export default OEMBasedBarChart;
