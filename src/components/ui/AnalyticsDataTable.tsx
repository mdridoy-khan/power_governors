import { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MdOutlineFileDownload } from "react-icons/md";
import { Button } from "./button";

type AnalyticsRow = {
  invoice: string;
  vehicle: string;
  vehicleReg: string;
  bookingDate: string;
  completedOn: string;
  total: string;
  profit: string;
  sos?: string;
};

/* ---------------- TABLE DATA ---------------- */
const analyticsData: AnalyticsRow[] = [
  {
    invoice: "#PGL77292",
    vehicle: "Toyota Hiace",
    vehicleReg: "KDA 369P",
    bookingDate: "Dec 3, 2025",
    completedOn: "Dec 3, 2025",
    total: "KSh5500.00",
    profit: "KSh3700.00(205.56%)",
    sos: "0.05 HR(s)",
  },
  {
    invoice: "#PGL21933",
    vehicle: "Mitsubushi Fh 215",
    vehicleReg: "KBR 273K",
    bookingDate: "Dec 3, 2025",
    completedOn: "Dec 3, 2025",
    total: "KSh5500.00",
    profit: "KSh3700.00(205.56%)",
    sos: "0.01 HR(s)",
  },
  {
    invoice: "#PGL44216",
    vehicle: "Toyota Hiace",
    vehicleReg: "KCV 809H",
    bookingDate: "Dec 3, 2025",
    completedOn: "Dec 3, 2025",
    total: "KSh5500.00",
    profit: "KSh3700.00(205.56%)",
    sos: "0.2 HR(s)",
  },
  {
    invoice: "#PGL81498",
    vehicle: "Isuzu Frr",
    vehicleReg: "KCH 240Q",
    bookingDate: "Dec 3, 2025",
    completedOn: "Dec 3, 2025",
    total: "KSh5500.00",
    profit: "KSh3700.00(205.56%)",
    sos: "0.07 HR(s)",
  },
  {
    invoice: "#PGL27323",
    vehicle: "Tata Lpk 2516/38 6*4 Bs2",
    vehicleReg: "KDK 291Q",
    bookingDate: "Dec 3, 2025",
    completedOn: "Dec 3, 2025",
    total: "KSh7000.00",
    profit: "KSh5200.00(288.89%)",
    sos: "2.35 HR(s)",
  },
  {
    invoice: "#PGL74992",
    vehicle: "Foton Aumark",
    vehicleReg: "KDH 338K",
    bookingDate: "Dec 2, 2025",
    completedOn: "Dec 2, 2025",
    total: "KSh5500.00",
    profit: "KSh3700.00(205.56%)",
    sos: "0.38 HR(s)",
  },
];

export default function AnalyticsDataTable() {
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  /* ---------------- FILTER ---------------- */
  const filteredData = useMemo(() => {
    return analyticsData.filter((row) =>
      Object.values(row).join(" ").toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = filteredData.slice(start, end);

  return (
    <div className="bg-white p-5 rounded-lg border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
      <h3 className="text-base md:text-lg font-semibold flex items-center justify-center md:justify-self-start gap-1 mb-2">
        Analytics Table
      </h3>
      {/* Top Controls */}
      <div className="flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="border border-gray-300 rounded px-2 py-1"
          >
            {[10, 25, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <span>entries</span>
        </div>

        <div className="flex flex-col lg:flex-row md:items-start lg:items-center gap-2">
          <Button
            variant="outline"
            className="text-[13px] font-medium rounded h-[34px] border border-primary text-primary hover:text-white hover:bg-primary"
          >
            Export <MdOutlineFileDownload />
          </Button>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border border-gray-300 rounded px-3 py-1.5 text-sm w-60"
          />
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-scroll scrollbar-hide mb-4">
        <Table className="border border-gray-200">
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              {[
                "Invoice No.",
                "Vehicle",
                "Booking Date",
                "Completed On",
                "Total",
                "Profit",
                "SOS",
              ].map((h) => (
                <TableHead
                  key={h}
                  className="text-sm font-normal text-gray-800 px-4 py-3 border-r last:border-r-0 border-gray-200"
                >
                  <div className="flex items-center gap-1 cursor-pointer select-none">
                    {h}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedData.map((row) => (
              <TableRow
                key={row.invoice}
                className="border-b border-gray-200 hover:bg-gray-50/40"
              >
                <TableCell className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
                  {row.invoice}
                </TableCell>

                <TableCell className="px-4 py-3 border-r border-gray-200">
                  <div className="text-sm text-gray-900">{row.vehicle}</div>
                  <div className="text-xs text-gray-500">{row.vehicleReg}</div>
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {row.bookingDate}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {row.completedOn}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {row.total}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {row.profit}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm">{row.sos}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between text-sm">
        <span>
          Showing {start + 1} to {Math.min(end, filteredData.length)} of{" "}
          {filteredData.length} entries
        </span>

        <div className="flex gap-1">
          {["«", "‹", "›", "»"].map((btn, i) => (
            <button
              key={i}
              onClick={() => {
                if (btn === "«") setPage(1);
                if (btn === "‹") setPage((p) => Math.max(p - 1, 1));
                if (btn === "›") setPage((p) => Math.min(p + 1, totalPages));
                if (btn === "»") setPage(totalPages);
              }}
              className="px-3 py-1 border rounded"
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
