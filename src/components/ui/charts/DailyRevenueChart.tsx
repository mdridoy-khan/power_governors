import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

interface ChartState {
  series: ApexAxisChartSeries;
  options: ApexOptions;
}

const DailyRevenueChart: React.FC = () => {
  const [chartState] = useState<ChartState>({
    series: [
      {
        name: "Revenue",
        type: "column",
        data: [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000],
      },
      {
        name: "Services Count",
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
      colors: ["#00B7B5", "#393D7E"],

      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: [1, 1],
      },
      title: {
        text: "Daily Revenue Vs Services Count",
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
          seriesName: "Revenue",
          axisTicks: { show: true },
          axisBorder: { show: true, color: "#00B7B5" },
          labels: {
            style: { colors: "#00B7B5" },
          },
          title: {
            text: "Revenue",
            style: { color: "#00B7B5" },
          },
        },
        {
          seriesName: "Services Count",
          opposite: true,
          axisTicks: { show: true },
          axisBorder: { show: true, color: "#393D7E" },
          labels: {
            style: { colors: "#393D7E" },
          },
          title: {
            text: "Services Count",
            style: { color: "#393D7E" },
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

export default DailyRevenueChart;
