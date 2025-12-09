import React from 'react';
import ReactECharts from 'echarts-for-react';

function LineChartAnalysis() {
    const option = {
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        },
        yAxis: {
            type: 'value',
        },
        legend: {
            data: ['Root Cause', 'Issue', 'Sub Category', 'No. of Cases'], // Legend labels
            top: '10px', // Position of the legend
        },
        series: [
            {
                name: 'Root Cause', // First dataset name
                data: [120, 180, 140, 100, 90, 70, 110],
                type: 'bar', // Chart type for this dataset
                itemStyle: {
                    color: '#34495e', // Color for this dataset
                },
            },
            {
                name: 'Issue', // Second dataset name
                data: [150, 200, 170, 80, 60, 50, 140],
                type: 'bar', // Chart type for this dataset
                itemStyle: {
                    color: '#40a9ff', // Color for this dataset
                },
            },
            {
                name: 'Sub Category', // Third dataset name
                data: [100, 90, 120, 130, 140, 150, 160],
                type: 'bar', // Chart type for this dataset
                itemStyle: {
                    color: '#36cfc9', // Color for this dataset
                },
            },
            {
                name: 'No. of Cases', // Fourth dataset name
                data: [80, 60, 70, 50, 40, 30, 20],
                type: 'bar', // Chart type for this dataset
                itemStyle: {
                    color: '#0a3d62', // Color for this dataset
                },
            },
        ],
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', marginTop: '20px' }}>
            <ReactECharts option={option} style={{ height: '400px', width: '700px' }} />
        </div>
    )
}

export default LineChartAnalysis;
