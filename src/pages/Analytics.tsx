import { Button } from "@/components/ui/button";
import { IoFilterOutline } from "react-icons/io5";
import { HiTrendingUp } from "react-icons/hi";
// import { FiDownload } from "react-icons/fi";
import { useState } from "react";
import {} from // BarChart,
// Bar,
// XAxis,
// YAxis,
// CartesianGrid,
// Tooltip,
// Legend,
// ResponsiveContainer,
"recharts";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

// import { Pie, PieChart, Area, AreaChart } from "recharts";

// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
// ChartContainer,
// ChartTooltip,
// ChartTooltipContent,
//   type ChartConfig,
// } from "@/components/ui/chart";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";
import AnalyticsDataTable from "@/components/ui/AnalyticsDataTable";
import ApexMultipleChart from "@/components/ui/charts/ApexMultipleChart";
import TopSelling from "@/components/ui/charts/TopSelling";
import DailyRevenueChart from "@/components/ui/charts/DailyRevenueChart";
import TopServiceChart from "@/components/ui/charts/TopServiceChart";
import SaleAndExpenseChart from "@/components/ui/charts/SaleAndExpenseChart";

export const description = "A donut chart";

// const chartData = [{ browser: "chrome", visitors: 275, fill: "#E5BA41" }];

// const chartConfig = {
//   visitors: {
//     label: "Visitors",
//   },
// } satisfies ChartConfig;

// const chartData1 = [{ browser: "chrome", visitors: 275, fill: "#5B23FF" }];

// const chartConfig1 = {
//   visitors: {
//     label: "Visitors",
//   },
// } satisfies ChartConfig;

// const AreachartData = [
//   { month: "2025-12-01", desktop: 305 },
//   { month: "2025-12-02", desktop: 186 },
//   { month: "2025-12-03", desktop: 237 },
//   { month: "2025-12-04", desktop: 73 },
// ];

// const AreachartConfig = {
//   desktop: {
//     label: "Desktop",
//     color: "var(--chart-1)",
//   },
// } satisfies ChartConfig;

// bar chart Ageing and Revenue  data
// const data = [
//   {
//     name: "0-3 Months",
//     Risk: 4000,
//     VehicleCount: 2400,
//     amt: 2400,
//   },
//   {
//     name: "3-6 Months",
//     Risk: 3000,
//     VehicleCount: 1398,
//     amt: 2210,
//   },
//   {
//     name: "6-9 Months",
//     Risk: 2000,
//     VehicleCount: 9800,
//     amt: 2290,
//   },
//   {
//     name: "9-12 Months",
//     Risk: 2780,
//     VehicleCount: 3908,
//     amt: 2000,
//   },
//   {
//     name: "+12 Months",
//     Risk: 1890,
//     VehicleCount: 4800,
//     amt: 2181,
//   },
// ];

// bar chart service  data
// const serviceData = [
//   {
//     name: "0-3 Months",
//     Revenue: 4000,
//     ServiceCount: 2400,
//     amt: 2400,
//   },
//   {
//     name: "3-6 Months",
//     Revenue: 3000,
//     ServiceCount: 1398,
//     amt: 2210,
//   },
//   {
//     name: "6-9 Months",
//     Revenue: 2000,
//     ServiceCount: 9800,
//     amt: 2290,
//   },
//   {
//     name: "9-12 Months",
//     Revenue: 2780,
//     ServiceCount: 3908,
//     amt: 2000,
//   },
//   {
//     name: "+12 Months",
//     Revenue: 1890,
//     ServiceCount: 4800,
//     amt: 2181,
//   },
// ];

const Analytics = () => {
  // const [date, setDate] = useState<Date>();
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);

  const [fromDate, setFromDate] = useState<Date | undefined>(undefined);
  const [toDate, setToDate] = useState<Date | undefined>(undefined);
  return (
    <section className="mt-20 md:mt-0">
      {/* page title */}
      <h1 className="text-xl mb-6 font-medium">Analytics</h1>
      <div className="space-y-4">
        {/* header */}
        <div className="flex items-center justify-between p-5 rounded-md bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
          <div className="space-y-2">
            <h2 className="text-base md:text-lg font-semibold">
              Analytics [PGL - HQ]
            </h2>
            <span className="text-[13px] text-(--grayV) font-medium block">
              Dec 1 2025 - Dec 4 2025
            </span>
          </div>

          {/* filter */}
          <Dialog>
            <form>
              <DialogTrigger asChild>
                <Button>
                  Filter <IoFilterOutline />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                {/* modal header */}
                <DialogHeader>
                  <DialogTitle>Filter Analytics</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4">
                  {/* catagories */}
                  <div className="grid gap-3 w-full">
                    <Label htmlFor="branch">Name</Label>
                    <Select>
                      <SelectTrigger
                        id="branch"
                        className="w-full border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
                      >
                        <SelectValue placeholder="PGL - HQ" />
                      </SelectTrigger>
                      <SelectContent className="border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                        <SelectGroup>
                          <SelectLabel>ALL BRANCHES</SelectLabel>
                          <SelectItem value="all branch">
                            ALL BRANCHES
                          </SelectItem>
                          <SelectItem value="mombasa">PGL - Mombasa</SelectItem>
                          <SelectItem value="ngara">PGL - Ngara</SelectItem>
                          <SelectItem value="thika road">
                            PACS - Thika Road
                          </SelectItem>
                          <SelectItem value="cable">Cable Car Co.</SelectItem>
                          <SelectItem value="nyahururu">
                            PACS - Nyahururu
                          </SelectItem>
                          <SelectItem value="narok">PACS - Narok</SelectItem>
                          <SelectItem value="kisumu">PACS - Kisumu</SelectItem>
                          <SelectItem value="nyeri">Cable Car Nyeri</SelectItem>
                          <SelectItem value="meru">PACS - Meru</SelectItem>
                          <SelectItem value="rider">Safe Rider LTD</SelectItem>
                          <SelectItem value="eldoret">
                            PACS - Eldoret
                          </SelectItem>
                          <SelectItem value="diesel">
                            N.Rift Auto Diesel
                          </SelectItem>
                          <SelectItem value="kisumu">
                            Combine Auto Kisumu
                          </SelectItem>
                          <SelectItem value="PGL">PGL - HQ</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* start date picker */}
                  <div className="grid gap-3">
                    <Label htmlFor="from_date">From Date</Label>
                    <Popover open={fromOpen} onOpenChange={setFromOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          id="from_date"
                          variant="outline"
                          className="w-full justify-between text-left font-normal border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
                        >
                          {fromDate ? (
                            format(fromDate, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <ChevronDownIcon />
                        </Button>
                      </PopoverTrigger>

                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={fromDate}
                          onSelect={(date) => {
                            setFromDate(date);
                            setFromOpen(false);
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* end date picker */}
                  <div className="grid gap-3">
                    <Label htmlFor="to_date">To Date</Label>
                    <Popover open={toOpen} onOpenChange={setToOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          id="to_date"
                          variant="outline"
                          className="w-full justify-between text-left font-normal border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
                        >
                          {toDate ? (
                            format(toDate, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <ChevronDownIcon />
                        </Button>
                      </PopoverTrigger>

                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={toDate}
                          onSelect={(date) => {
                            setToDate(date);
                            setToOpen(false);
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button
                      variant="outline"
                      className="border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
                    >
                      Cancel
                    </Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button type="submit">Filter</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </form>
          </Dialog>
        </div>

        {/* main kpis */}
        <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
          <h3 className="text-base md:text-lg font-semibold flex items-center gap-1 mb-2">
            <HiTrendingUp />
            Main KPIs
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <span className="text-sm md:text-base font-medium block mb-2">
                Car Count
              </span>
              <p className="text-[12px] md:text-sm text-gray-600">21</p>
            </div>
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <span className="text-sm md:text-base font-medium block mb-2">
                Avg Ticket
              </span>
              <p className="text-[12px] md:text-sm text-gray-600">Ksh6166.67</p>
            </div>
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <span className="text-sm md:text-base font-medium block mb-2">
                Total Sales
              </span>
              <p className="text-[12px] md:text-sm text-green-500">
                Ksh129500.00
              </p>
            </div>
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <span className="text-sm md:text-base font-medium block mb-2">
                GP(242.59%)
              </span>
              <p className="text-[12px] md:text-sm text-gray-600">
                KSh91700.00
              </p>
            </div>
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <span className="text-sm md:text-base font-medium block mb-2">
                Parts GP(242.59%)
              </span>
              <p className="text-[12px] md:text-sm text-gray-600">
                KSh91700.00
              </p>
            </div>
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <span className="text-sm md:text-base font-medium block mb-2">
                Avg SOS
              </span>
              <p className="text-[12px] md:text-sm text-gray-600">0.38 HR(s)</p>
            </div>
          </div>
        </div>

        {/* table */}
        <AnalyticsDataTable />

        {/* customer ageing and top selling chart */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] xl:grid-cols-[65%_35%]">
          <div className="border ageing_wrapper bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md mb-4 lg:mb-0">
            <ApexMultipleChart />
          </div>
          <div className="donut_wrapper ml-0 lg:ml-4">
            <TopSelling
              series={[35, 65]}
              labels={["REPLACEMENT CERTIFICATE", "RENEWAL CERTIFICATE"]}
              height={350}
              donutSize="80%"
              chartPadding={50}
              title="Top Selling Products"
              // subtitle="Jan 2026"
              className="w-full mx-auto"
            />
          </div>
        </div>

        {/* daily revenue and top service chart */}
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] xl:grid-cols-[35%_65%]">
          <div className="donut_wrapper services_wrapper mb-4 lg:mb-0">
            <TopServiceChart
              series={[100]}
              labels={["Speed Governor Installation / Certification"]}
              height={350}
              donutSize="80%"
              chartPadding={50}
              title="Top Services"
              className="w-full mx-auto"
            />
          </div>
          <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md ml-0 lg:ml-4">
            <DailyRevenueChart />
          </div>
        </div>

        {/* area chart */}
        <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
          <SaleAndExpenseChart />
        </div>
      </div>
    </section>
  );
};

export default Analytics;
