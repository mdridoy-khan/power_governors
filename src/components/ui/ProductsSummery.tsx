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

/* ---------------- TYPES ---------------- */
type StatusType = "Pending" | "Add Card" | "Delivered";

type TransactionRow = {
  id: string;
  invoiceNo: string;
  customerName: string;
  vehicleName: string;
  vehicleRegNo: string;

  bookingDate: string;
  completedOn: string;

  totalAmount: string;
  costAmount: string;
  profit: string;

  sosResponseTime: string;
  paymentMethod: string;
  status: StatusType;
};

/* ---------------- INITIAL DATA ---------------- */
const initialData: TransactionRow[] = [
  {
    id: "1",
    invoiceNo: "#PGL88921",
    customerName: "Ahmed Hassan",
    vehicleName: "Toyota Hiace",
    vehicleRegNo: "KDA 369P",
    bookingDate: "Dec 1, 2025",
    completedOn: "Dec 1, 2025",
    totalAmount: "KSh 5,500.00",
    costAmount: "KSh 1,800.00",
    profit: "KSh 3,700.00 (205.56%)",
    sosResponseTime: "0.05 HR(s)",
    paymentMethod: "M-Pesa",
    status: "Pending",
  },
  {
    id: "2",
    invoiceNo: "#PGL88922",
    customerName: "Brian Otieno",
    vehicleName: "Isuzu FRR",
    vehicleRegNo: "KCH 240Q",
    bookingDate: "Dec 2, 2025",
    completedOn: "Dec 2, 2025",
    totalAmount: "KSh 6,800.00",
    costAmount: "KSh 2,400.00",
    profit: "KSh 4,400.00 (183.33%)",
    sosResponseTime: "0.18 HR(s)",
    paymentMethod: "Cash",
    status: "Delivered",
  },
  {
    id: "3",
    invoiceNo: "#PGL88923",
    customerName: "John Doe",
    vehicleName: "Isuzu NPR",
    vehicleRegNo: "KCH 241Q",
    bookingDate: "Dec 3, 2025",
    completedOn: "Dec 3, 2025",
    totalAmount: "KSh 7,200.00",
    costAmount: "KSh 2,900.00",
    profit: "KSh 4,300.00 (148.28%)",
    sosResponseTime: "0.20 HR(s)",
    paymentMethod: "Card",
    status: "Delivered",
  },
  {
    id: "4",
    invoiceNo: "#PGL88924",
    customerName: "Ridoy Khan",
    vehicleName: "Toyota Prado",
    vehicleRegNo: "KDA 450T",
    bookingDate: "Dec 4, 2025",
    completedOn: "Dec 4, 2025",
    totalAmount: "KSh 12,500.00",
    costAmount: "KSh 5,000.00",
    profit: "KSh 7,500.00 (150%)",
    sosResponseTime: "0.10 HR(s)",
    paymentMethod: "M-Pesa",
    status: "Pending",
  },
  {
    id: "5",
    invoiceNo: "#PGL88925",
    customerName: "Samuel Mwangi",
    vehicleName: "Nissan Caravan",
    vehicleRegNo: "KBT 112A",
    bookingDate: "Dec 5, 2025",
    completedOn: "Dec 5, 2025",
    totalAmount: "KSh 4,800.00",
    costAmount: "KSh 1,500.00",
    profit: "KSh 3,300.00 (220%)",
    sosResponseTime: "0.08 HR(s)",
    paymentMethod: "Cash",
    status: "Delivered",
  },
  {
    id: "6",
    invoiceNo: "#PGL88926",
    customerName: "Daniel Ochieng",
    vehicleName: "Isuzu FRR",
    vehicleRegNo: "KCH 555X",
    bookingDate: "Dec 6, 2025",
    completedOn: "Dec 6, 2025",
    totalAmount: "KSh 9,000.00",
    costAmount: "KSh 3,000.00",
    profit: "KSh 6,000.00 (200%)",
    sosResponseTime: "0.15 HR(s)",
    paymentMethod: "Card",
    status: "Delivered",
  },
  {
    id: "7",
    invoiceNo: "#PGL88927",
    customerName: "Ibrahim Ali",
    vehicleName: "Toyota Hilux",
    vehicleRegNo: "KCY 902M",
    bookingDate: "Dec 7, 2025",
    completedOn: "Dec 7, 2025",
    totalAmount: "KSh 10,200.00",
    costAmount: "KSh 4,100.00",
    profit: "KSh 6,100.00 (148.78%)",
    sosResponseTime: "0.12 HR(s)",
    paymentMethod: "M-Pesa",
    status: "Pending",
  },
  {
    id: "8",
    invoiceNo: "#PGL88928",
    customerName: "Kevin Mutua",
    vehicleName: "Mazda Bongo",
    vehicleRegNo: "KBZ 778R",
    bookingDate: "Dec 8, 2025",
    completedOn: "Dec 8, 2025",
    totalAmount: "KSh 3,600.00",
    costAmount: "KSh 1,200.00",
    profit: "KSh 2,400.00 (200%)",
    sosResponseTime: "0.06 HR(s)",
    paymentMethod: "Cash",
    status: "Delivered",
  },
  {
    id: "9",
    invoiceNo: "#PGL88929",
    customerName: "Peter Njoroge",
    vehicleName: "Toyota Wish",
    vehicleRegNo: "KDG 556Y",
    bookingDate: "Dec 9, 2025",
    completedOn: "Dec 9, 2025",
    totalAmount: "KSh 5,900.00",
    costAmount: "KSh 2,100.00",
    profit: "KSh 3,800.00 (180.95%)",
    sosResponseTime: "0.09 HR(s)",
    paymentMethod: "Card",
    status: "Delivered",
  },
  {
    id: "10",
    invoiceNo: "#PGL88930",
    customerName: "Ali Hassan",
    vehicleName: "Nissan X-Trail",
    vehicleRegNo: "KCR 119B",
    bookingDate: "Dec 10, 2025",
    completedOn: "Dec 10, 2025",
    totalAmount: "KSh 8,400.00",
    costAmount: "KSh 3,200.00",
    profit: "KSh 5,200.00 (162.5%)",
    sosResponseTime: "0.11 HR(s)",
    paymentMethod: "M-Pesa",
    status: "Pending",
  },
  {
    id: "11",
    invoiceNo: "#PGL88931",
    customerName: "Chris Kamau",
    vehicleName: "Isuzu D-Max",
    vehicleRegNo: "KCU 778D",
    bookingDate: "Dec 11, 2025",
    completedOn: "Dec 11, 2025",
    totalAmount: "KSh 11,300.00",
    costAmount: "KSh 4,700.00",
    profit: "KSh 6,600.00 (140.42%)",
    sosResponseTime: "0.14 HR(s)",
    paymentMethod: "Cash",
    status: "Delivered",
  },
  {
    id: "12",
    invoiceNo: "#PGL88932",
    customerName: "David Mwangi",
    vehicleName: "Toyota Axio",
    vehicleRegNo: "KDD 908H",
    bookingDate: "Dec 12, 2025",
    completedOn: "Dec 12, 2025",
    totalAmount: "KSh 4,200.00",
    costAmount: "KSh 1,600.00",
    profit: "KSh 2,600.00 (162.5%)",
    sosResponseTime: "0.07 HR(s)",
    paymentMethod: "Card",
    status: "Delivered",
  },
  {
    id: "13",
    invoiceNo: "#PGL88933",
    customerName: "Mohamed Ali",
    vehicleName: "Toyota Fortuner",
    vehicleRegNo: "KCN 321L",
    bookingDate: "Dec 13, 2025",
    completedOn: "Dec 13, 2025",
    totalAmount: "KSh 14,000.00",
    costAmount: "KSh 6,000.00",
    profit: "KSh 8,000.00 (133.33%)",
    sosResponseTime: "0.13 HR(s)",
    paymentMethod: "M-Pesa",
    status: "Pending",
  },
  {
    id: "14",
    invoiceNo: "#PGL88934",
    customerName: "Joseph Kariuki",
    vehicleName: "Nissan Note",
    vehicleRegNo: "KDA 777Z",
    bookingDate: "Dec 14, 2025",
    completedOn: "Dec 14, 2025",
    totalAmount: "KSh 3,900.00",
    costAmount: "KSh 1,400.00",
    profit: "KSh 2,500.00 (178.57%)",
    sosResponseTime: "0.04 HR(s)",
    paymentMethod: "Cash",
    status: "Delivered",
  },
  {
    id: "15",
    invoiceNo: "#PGL88935",
    customerName: "Eric Omondi",
    vehicleName: "Toyota Crown",
    vehicleRegNo: "KCE 665M",
    bookingDate: "Dec 15, 2025",
    completedOn: "Dec 15, 2025",
    totalAmount: "KSh 9,800.00",
    costAmount: "KSh 3,900.00",
    profit: "KSh 5,900.00 (151.28%)",
    sosResponseTime: "0.16 HR(s)",
    paymentMethod: "Card",
    status: "Delivered",
  },
];

/* ---------------- COMPONENT ---------------- */
export default function ProductsSummery() {
  const [data, setData] = useState<TransactionRow[]>(initialData);
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);

  /* ---------------- STATUS COLOR ---------------- */
  const getStatusStyle = (status: StatusType) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Add Card":
        return "bg-blue-100 text-blue-700";
      case "Delivered":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  /* ---------------- DELETE ROW ---------------- */
  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((row) => row.id !== id));
  };

  /* ---------------- FILTER ---------------- */
  const filteredData = useMemo(() => {
    return data.filter((row) =>
      Object.values(row).join(" ").toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedData = filteredData.slice(start, end);

  return (
    <div className="bg-white p-5 rounded-lg border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
      <h3 className="text-base font-semibold mb-6">
        Product Summary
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
                "Customer Name",
                "Vehicle",
                "Booking Date",
                "Completed On",
                "Total",
                "Profit",
                "SOS",
                "Status",
                "Action",
              ].map((h) => (
                <TableHead
                  key={h}
                  className="text-sm font-normal text-gray-800 px-4 py-3 border-r last:border-r-0 border-gray-200"
                >
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedData.map((row) => (
              <TableRow
                key={row.id}
                className="border-b border-gray-200 hover:bg-gray-50/40"
              >
                <TableCell className="px-4 py-3 border-r">{row.invoiceNo}</TableCell>
                <TableCell className="px-4 py-3 border-r">{row.customerName}</TableCell>

                <TableCell className="px-4 py-3 border-r">
                  <div className="text-sm">{row.vehicleName}</div>
                  <div className="text-xs text-gray-500">{row.vehicleRegNo}</div>
                </TableCell>

                <TableCell className="px-4 py-3 border-r">{row.bookingDate}</TableCell>
                <TableCell className="px-4 py-3 border-r">{row.completedOn}</TableCell>
                <TableCell className="px-4 py-3 border-r">{row.totalAmount}</TableCell>
                <TableCell className="px-4 py-3 border-r">{row.profit}</TableCell>
                <TableCell className="px-4 py-3 border-r">{row.sosResponseTime}</TableCell>

                {/* STATUS */}
                <TableCell className="px-4 py-3 border-r">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                      row.status
                    )}`}
                  >
                    {row.status}
                  </span>
                </TableCell>

                {/* ACTION */}
                <TableCell className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => alert(`Edit row ${row.id}`)}
                      className="px-3 py-1 text-xs rounded bg-primary text-white hover:opacity-90"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(row.id)}
                      className="px-3 py-1 text-xs rounded bg-red-500 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </TableCell>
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

