import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

interface ChartState {
  series: ApexAxisChartSeries;
  options: ApexOptions;
}

const ApexMultipleChart: React.FC = () => {
  const [chartState] = useState<ChartState>({
    series: [
      {
        name: "Vehicle Count",
        type: "column",
        data: [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000],
      },
      {
        name: "Total Business In Risk",
        type: "column",
        data: [
          5000000, 10000000, 20000000, 40000000, 80000000, 160000000, 320000000,
          640000000,
        ],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        stacked: false,
      },

      // Series colors
      colors: ["#22c55e", "#f04438"],

      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: [1, 1],
      },
      title: {
        text: "Customer ageing and revenue in risk",
        align: "left",
      },
      xaxis: {
        categories: [
          "0-3 months",
          "3-6 months",
          "6-9 months",
          "9-12 months",
          "12-15 months",
          "15-18 months",
          "18-21 months",
          "21+ months",
        ],
      },
      yaxis: [
        {
          seriesName: "Vehicle Count",
          axisTicks: { show: true },
          axisBorder: { show: true, color: "#22c55e" },
          labels: {
            style: { colors: "#22c55e" },
          },
          title: {
            text: "Vehicle Count",
            style: { color: "#22c55e" },
          },
        },
        {
          seriesName: "Total Business In Risk",
          opposite: true,
          axisTicks: { show: true },
          axisBorder: { show: true, color: "#f04438" },
          labels: {
            style: { colors: "#f04438" },
          },
          title: {
            text: "Total Business In Risk",
            style: { color: "#f04438" },
          },
        },
      ],
      legend: {
        horizontalAlign: "center",
        offsetX: 0,
      },
    },
  });

  return (
    <div className="multiple_wrapper">
      <ReactApexChart
        options={chartState.options}
        series={chartState.series}
        type="line"
        height={350}
      />
    </div>
  );
};

export default ApexMultipleChart;
