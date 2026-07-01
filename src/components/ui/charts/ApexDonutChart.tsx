import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

interface ApexDonutChartProps {
  series: number[];
  labels: string[];
  height?: number;
  donutSize?: string;
  chartPadding?: number;
  className?: string;
  title?: string;
  subtitle?: string;
}

const ApexDonutChart: React.FC<ApexDonutChartProps> = ({
  series,
  labels,
  height = 280,
  donutSize = "70%",
  chartPadding = 50,
  className = "",
  title = "Dashboard",
  subtitle = "Analytics Overview",
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const options: ApexOptions = {
    chart: {
      type: "donut",
      height,
      width: "100%",
      parentHeightOffset: 0,
      animations: { enabled: false },
    },
    labels,
    legend: {
      position: "bottom",
    },
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: donutSize,
        },
      },
    },
    grid: {
      padding: {
        top: chartPadding,
        bottom: chartPadding,
        left: chartPadding,
        right: chartPadding,
      },
    },
  };

  const handleDownloadSVG = () => {
    alert("Downloading SVG... (implement export here)");
    setIsOpen(false);
  };

  const handleDownloadPNG = () => {
    alert("Downloading PNG... (implement export here)");
    setIsOpen(false);
  };

  const handleDownloadCSV = () => {
    const csvContent = [
      ["Label", "Value"],
      ...labels.map((label, i) => [label, series[i]]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chart-data.csv";
    a.click();
    URL.revokeObjectURL(url);

    setIsOpen(false);
  };

  return (
    <div
      className={`bg-white rounded-md p-6 max-h-[470px] shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-[var(--border200)] ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-800">{title}</h2>
          <p className="text-sm text-(--grayV)">{subtitle}</p>
        </div>

        {/* Dropdown trigger */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none cursor-pointer"
            aria-label="Download options"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
              />
            </svg>
          </button>

          {/* Dropdown menu */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
              <button
                onClick={handleDownloadSVG}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Download SVG
              </button>
              <button
                onClick={handleDownloadPNG}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Download PNG
              </button>
              <button
                onClick={handleDownloadCSV}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Download CSV
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 mt-8">
        <div className="text-center">
          <h4 className="text-lg font-semibold">7.89M</h4>
          <span className="text-sm text-green-600">Daily Users</span>
        </div>
        <div className="text-center">
          <h4 className="text-lg font-semibold">17.5M</h4>
          <span className="text-sm text-blue-600">Weekly Users</span>
        </div>
        <div className="text-center">
          <h4 className="text-lg font-semibold">40M</h4>
          <span className="text-sm text-orange-600">Monthly Users</span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height }}>
        <ReactApexChart
          options={options}
          series={series}
          type="donut"
          height={height}
          width="100%"
        />
      </div>
    </div>
  );
};

export default ApexDonutChart;
