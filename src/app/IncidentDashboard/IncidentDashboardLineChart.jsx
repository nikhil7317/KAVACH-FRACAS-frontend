import React, { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material';
import * as echarts from 'echarts';  // Ensure ECharts is imported

function IncidentDashboardLineChart({ data, height }) {
    const theme = useTheme();
    const chartRef = useRef(null);


    // Map the data to extract barGraphDataSetList
    const monthlyData = data?.map(item => ({
        month: item.month,
        barGraphData: item.barGraphDataSetList,
    }));

    useEffect(() => {
        if (data && data.length > 0 && chartRef.current) {
            loadDataOnlyOnce();
        }
    }, [data]);

    const loadDataOnlyOnce = () => {
        getMonthlyChartData();
    };

    const getMonthlyChartData = () => {
        // Check if the chartRef is initialized
        if (!chartRef.current) {
            console.error("Chart reference is null!");
            return;
        }

        const chart = echarts.init(chartRef.current);

        // Extract months for the x-axis
        const months = monthlyData.map(item => item.month);

        // Extract unique legend names (series names)
        const seriesNames = Array.from(
            new Set(monthlyData.flatMap(item => item.barGraphData.map(data => data.name)))
        );

        // Prepare series data for each legend name
        const series = seriesNames.map(seriesName => {
            const dataValues = monthlyData.map(item => {
                const barData = item.barGraphData.find(data => data.name === seriesName);
                return barData ? barData.value : 0; // If no data, set value to 0
            });

            return {
                name: seriesName,
                type: 'line', // or 'bar' depending on your preference
                data: dataValues,
                label: {
                    show: true,
                    position: 'top',
                },
                color: monthlyData[0]?.barGraphData.find(data => data.name === seriesName)?.colorCode || '#000', // Use the color from the first month's data
            };
        });

        // Setup chart options
        const option = {
            title: {
                text: 'Monthly Tickets',
            },
            tooltip: {
                trigger: 'item', // Show tooltip on hover
                formatter: '{a}<br/>{b}: {c}', // Format: Series Name<br/>Month: Value
            },
            xAxis: {
                type: 'category',
                data: months,  // Categories for x-axis
            },
            yAxis: {
                type: 'value',
            },
            legend: {
                data: seriesNames,  // Display the series names in the legend
            },
            series: series,
        };

        // Set the chart options
        try {
            chart.setOption(option);
        } catch (error) {
            console.error('Error setting chart option:', error);
        }
    };

    return (
        <div
            ref={chartRef}
            style={{
                height: height || 400,  // Set the height, default 400px
                width: '100%',  // Ensure it takes full width
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {/* Chart container */}
        </div>
    );
}

export default IncidentDashboardLineChart;
