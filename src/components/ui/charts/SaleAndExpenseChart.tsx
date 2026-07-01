import React, { useState, useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import ApexCharts from "apexcharts";
import { HiMiniBars3 } from "react-icons/hi2";

const rangeData = {
  Week: [12, 18, 9, 22, 15, 27, 19],
  Month: [30, 15, 60, 50, 135, 62, 98, 40, 175, 76, 33, 180],
  Year: [120, 150, 90, 220, 300, 270, 310, 260, 340, 380, 420, 500],
};

function calcStats(values: number[]) {
  const total = values.reduce((a, b) => a + b, 0);
  const today = values[values.length - 1] ?? 0;
  const prev = values[values.length - 2] ?? 0;
  const change = prev ? ((today - prev) / prev) * 100 : 0;
  return { total, today, change };
}

const SaleAndExpenseChart: React.FC = () => {
  const [range, setRange] = useState<keyof typeof rangeData>("Month");

  const data = useMemo(() => rangeData[range], [range]);
  const stats = useMemo(() => calcStats(data), [data]);
  const [isOpen, setIsOpen] = useState(false);

  const chartId = "sales-chart";

  const options: ApexOptions = {
    chart: {
      id: chartId,              
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.35,
        opacityTo: 0.05,
        stops: [0, 90, 100],
      },
    },
    grid: { borderColor: "#eee" },
    xaxis: {
      categories: data.map((_, i) => `${i + 1}`),
      labels: { style: { colors: "#9ca3af" } },
    },
    yaxis: {
      labels: { style: { colors: "#9ca3af" } },
    },
    tooltip: { theme: "light" },
    colors: ["#22c55e"],
  };

  const series = [{ name: "Sales", data }];

  const handleDownload = async (type: "png" | "svg" | "csv") => {
    if (type === "csv") {
      try {
        const headers = ["Period", "Sales"];
        const rows = data.map((value, i) => [`${i + 1}`, value]);

        let csv = headers.join(",") + "\n";
        rows.forEach((row) => {
          csv += row.map((v) => `"${v}"`).join(",") + "\n";
        });

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `sales-data-${range.toLowerCase()}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (err) {
        console.error("CSV creation failed:", err);
      }
      setIsOpen(false);
      return;
    }

    try {
      const result = await ApexCharts.exec(chartId, "dataURI");

      if (!result || !result.imgURI || !result.svgURI) {
        console.warn("dataURI returned invalid result");
        return;
      }

      const uri = type === "png" ? result.imgURI : result.svgURI;
      const extension = type;

      const link = document.createElement("a");
      link.href = uri;
      link.download = `sales-chart-${range.toLowerCase()}.${extension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error(`Failed to export ${type.toUpperCase()}:`, err);
    }

    setIsOpen(false);
  };

  return (
    <div className="">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
        <h2 className="text-base font-semibold pl-2 card_title mb-4 sm:mb-0 uppercase">
          Revenue and outstanding payments
        </h2>
        <div className="flex gap-2 bg-gray-100 rounded p-1">
          {(Object.keys(rangeData) as (keyof typeof rangeData)[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-0.5 rounded text-[12px] transition ${
                range === r ? "bg-white shadow text-gray-800" : "text-gray-500"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-1 lg:ml-28 lg:mr-8">
        <StatCard title="Total Sales" value={stats.total} label={`This ${range}`} change={stats.change} />
        <StatCard
          title="Average"
          value={Math.round(stats.total / data.length)}
          label="Per period"
          change={stats.change / 2}
        />
        <StatCard title="Today" value={stats.today} label="Latest" change={stats.change} />
      </div>

      {/* Download Button and Dropdown */}
      <div className="flex justify-end">
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded bg-gray-100 hover:bg-gray-200 transition cursor-pointer focus:outline-none"
            aria-label="Download options"
          >
            <HiMiniBars3 size={18} />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
              <button
                onClick={() => handleDownload("png")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Download PNG
              </button>
              <button
                onClick={() => handleDownload("svg")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Download SVG
              </button>
              <button
                onClick={() => handleDownload("csv")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Download CSV
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <ReactApexChart options={options} series={series} type="area" height={320} />
    </div>
  );
};

const StatCard = ({ title, value, label, change }: any) => {
  const positive = change >= 0;
  return (
    <div className="space-y-1">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-base font-semibold text-gray-800">${value.toLocaleString()}</p>
      <div className="flex items-center gap-2 text-sm">
        <span className="text-gray-400">{label}</span>
        <span
          className={`px-2 py-0.5 rounded text-white text-xs ${
            positive ? "bg-emerald-500" : "bg-red-500"
          }`}
        >
          {positive ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
        </span>
      </div>
    </div>
  );
};

export default SaleAndExpenseChart;




