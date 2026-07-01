// import React from "react";
// import ReactApexChart from "react-apexcharts";
// import type { ApexOptions } from "apexcharts";

// type FiveNumbers = [number, number, number, number, number];
// type FiveStrings = [string, string, string, string, string];

// interface ApexBarChartProps {
//   data: FiveNumbers;
//   categories: FiveStrings;
//   height?: number;
//   title?: string;
//   className?: string;
// }

// const colors = ["#2563eb", "#16a34a", "#dc2626", "#ca8a04", "#7c3aed"];

// const ApexBarChart: React.FC<ApexBarChartProps> = ({
//   data,
//   categories,
//   height = 350,
//   title = "Values",
//   className = "",
// }) => {
//   const options: ApexOptions = {
//     chart: {
//       type: "bar",
//       height,
//       toolbar: { show: false },
//     },
//     colors,
//     plotOptions: {
//       bar: {
//         columnWidth: "45%",
//         distributed: true,
//         borderRadius: 4,
//       },
//     },
//     dataLabels: { enabled: false },
//     legend: { show: false },
//     xaxis: {
//       categories,
//       labels: {
//         style: { colors, fontSize: "12px" },
//       },
//     },
//   };

//   return (
//     <div className={className}>
//       <ReactApexChart
//         options={options}
//         series={[{ name: title, data }]}
//         type="bar"
//         height={height}
//       />
//     </div>
//   );
// };

// export default ApexBarChart;

import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

interface ChartState {
  series: ApexAxisChartSeries;
  options: ApexOptions;
}

const WorkChart: React.FC = () => {
  const [chartState] = useState<ChartState>({
    series: [
      {
        name: "Work",
        type: "column",
        data: [500, 1000, 1500, 2000, 2500],
      },
      {
        name: "",
        type: "",
        data: [],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        stacked: false,
      },

      // Series colors
      colors: ["#0C7779", "#ffffff"],

      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: [1, 1],
      },
      title: {
        text: "Work",
        align: "left",
      },
      xaxis: {
        categories: [
          "Estimates",
          "Bookings",
          "In Progress",
          "P-Payment",
          "Completed",
        ],
      },
      yaxis: [
        {
          seriesName: "Jan 2026",
          axisTicks: { show: true },
          axisBorder: { show: true, color: "#0C7779" },
          labels: {
            style: { colors: "#0C7779" },
          },
          title: {
            text: "Jan 2026",
            style: { color: "#0C7779" },
          },
        },
        {
          seriesName: "",
          opposite: true,
          axisTicks: { show: true },
          axisBorder: { show: true, color: "#0C7779" },
          labels: {
            style: { colors: "#0C7779" },
          },
          title: {
            text: "",
            style: { color: "#0C7779" },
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

export default WorkChart;
