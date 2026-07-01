
import ApexDonutChart from "@/components/ui/charts/ApexDonutChart";
import {
  FaMoneyBillWave,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import { Field, FieldLabel } from "@/components/ui/field"
import { Progress } from "@/components/ui/progress"
import { LuChevronsRight } from "react-icons/lu";
import Avatar1 from "../assets/avatar/3.jpg"
import Avatar2 from "../assets/avatar/4.jpg"
import Avatar3 from "../assets/avatar/5.jpg"
import Avatar4 from "../assets/avatar/6.jpg"
import { IoIosTrendingUp } from "react-icons/io";
import { CiBookmark } from "react-icons/ci";
import { HiOutlineDotsHorizontal } from "react-icons/hi";

import { IoCaretUp } from "react-icons/io5";
import {
  MdEventAvailable,
  // MdOutlineSchedule,
} from "react-icons/md";

import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const dashboardCards = [
  {
    id: 1,
    title: "Expiry Status (Day)",
    description: "KSh.0.00",
    content: "Since Yesterday",
    icon: FaMoneyBillWave,
  },
  {
    id: 2,
    title: "Expiry Status (Week)",
    description: "0",
    content: "Since Yesterday",
    icon: MdEventAvailable,
  },
  {
    id: 3,
    title: "Expiry Status (Month)",
    description: "KSh25",
    content: "Since Yesterday",
    icon: FaFileInvoiceDollar,
  }
];

const uploads = [
  { id: 1, progress: 20, color: "bg-red-500", country: "India", sale: "$3200" },
  { id: 2, progress: 60, color: "bg-blue-500", country: "Bangladesh", sale: "$60200" },
  { id: 3, progress: 35, color: "bg-green-500", country: "Pakistan", sale: "$2200" },
  { id: 4, progress: 75, color: "bg-yellow-500", country: "USA", sale: "$39200" },
  { id: 5, progress: 45, color: "bg-purple-500", country: "Ireland", sale: "$43200" },
  { id: 6, progress: 90, color: "bg-pink-500", country: "Denmark", sale: "$113200" },
]

export const description = "A donut chart";
import TransactionTable from "@/components/ui/ProductsSummery";
import SaleAndExpenseChart from "@/components/ui/charts/SaleAndExpenseChart";

export const descriptionP = "A donut chart with text";


const Dashboard = () => {
  return (
    <section className="space-y-4 mt-4 md:mt-0">
      <h1 className="text-xl font-medium">Dashboard</h1>

        <div className="xl:flex main_wrapper gap-4">
          <div className="left_grid space-y-4">
            {/* cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
              {dashboardCards.map((card) => {
                const ActionIcon = card.icon;

                return (
                  <Card
                    style={{
                      boxShadow: "1px 1px 7px rgba(154,154,204,0.1)",
                    }}
                    key={card.id}
                    className="shadow-none bg-white border1 p-5 rounded-none"
                  >
                    <CardHeader className="px-0">
                      <div className="flex w-full gap-4">
                        <CardAction className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
                          <ActionIcon className="text-base text-white" />
                        </CardAction>
                        <div>
                          <CardTitle className="text-[13px] font-medium text-black mb-2">
                            {card.title}
                          </CardTitle>

                          <CardDescription className="text-black text-base font-medium">
                            {card.description}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-1 py-0.5 px-1.5 text-[10px] bg-emerald-500 text-white rounded-full max-h-[20px]">
                          <IoCaretUp /> 0.23%
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
            {/* SALE ACTIVITIES */}
            <div className="border bg-white border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] p-5 rounded-md">
              <SaleAndExpenseChart />
            </div>
            {/* COUNTRY STATISTICS */}
            <div className="bg-white border border-[var(--border200)] p-5 rounded-md shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
              <h3 className="text-base font-semibold pl-2 card_title mb-6">COUNTRY STATISTICS</h3>
              <div className="space-y-8">
                {uploads.map((item) => (
                  <Field key={item.id} className="w-full">
                    <FieldLabel htmlFor={`progress-${item.id}`}>
                      <span>{item.country}</span>
                      <div className="ml-auto flex items-center gap-2"><IoIosTrendingUp color="green" size={18} /><span>{item.sale}</span>{item.progress}%</div>
                    </FieldLabel>

                    <Progress
                      id={`progress-${item.id}`}
                      value={item.progress}
                      indicatorClassName={item.color}
                    />
                  </Field>
                ))}
              </div>
            </div>

          </div>
          <div className="right_grid space-y-4">
            {/* recent transictation */}
            <div className="bg-white border border-[var(--border200)] p-5 rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)] mt-4 xl:mt-0">
              <h3 className="text-base font-semibold pl-2 card_title mb-6">RECENT TRANSACTIONS</h3>
              <div className="space-y-6">
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-red-300 text-white flex items-center justify-center"><LuChevronsRight size={18} /></div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Khabib</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <span className="text-sm font-medium block text-green-600">Processing</span>
                    <span className="text-sm font-medium block text-green-600">$156,347</span>
                  </div>
                </div>
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-indigo-300 text-white flex items-center justify-center"><CiBookmark size={18} color="white" /></div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Islam Mackachav</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <span className="text-sm font-medium block text-red-600">$6,347</span>
                  </div>
                </div>
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-red-300 text-white flex items-center justify-center"><LuChevronsRight size={18} /></div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Ridoy</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <span className="text-sm font-medium block text-green-600">Processing</span>
                    <span className="text-sm font-medium block text-green-600">$5347</span>
                  </div>
                </div>
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-pink-300 text-white flex items-center justify-center"><HiOutlineDotsHorizontal size={18} /></div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">John Jones</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <span className="text-sm font-medium block text-green-600">$86,347</span>
                  </div>
                </div>
              </div>
            </div>

            {/* recent customers */}
            <div className="bg-white border border-[var(--border200)] p-5 rounded shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
              <h3 className="text-base font-semibold pl-2 card_title mb-6 uppercase">renewals by unit count</h3>
              <div className="space-y-6">
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                      <img src={Avatar1} alt="avatar image" className="w-9 h-9 rounded-full"/>
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Alle Rae</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <button className="text-[12px] font-medium py-0.5 px-2 rounded bg-teal-400 text-white">
                      Paid
                    </button>
                  </div>
                </div>
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                      <img src={Avatar2} alt="avatar image" className="w-9 h-9 rounded-full"/>
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Rose</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <button className="text-[12px] font-medium py-0.5 px-2 rounded bg-primary text-white">
                      Pending
                    </button>
                  </div>
                </div>
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                      <img src={Avatar3} alt="avatar image" className="w-9 h-9 rounded-full"/>
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Angillina Zolie</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <button className="text-[12px] font-medium py-0.5 px-2 rounded bg-primary text-white">
                      Pending
                    </button>
                  </div>
                </div>
                {/* single item */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                      <img src={Avatar4} alt="avatar image" className="w-9 h-9 rounded-full"/>
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-medium block">Sara Khan</span>
                      <p className="text-sm text-gray-400">
                        24-08-2021
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end flex-col justify-end">
                    <button className="text-[12px] font-medium py-0.5 px-2 rounded bg-teal-400 text-white">
                      Paid
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* my team */}
            <div className="donut_wrapper">
              <ApexDonutChart
                series={[25, 50, 25]}
                labels={[
                  "Open",
                  "Inprogress",
                  "Closed ",
                ]}
                height={320}
                donutSize="80%"
                chartPadding={50}
                title="TICKETING ISSUES/COMPLAINTS"
                subtitle="Jan 2026"
                className="w-full mx-auto"
              />
            </div>
          </div>
        </div>

      {/* transaction */}
      <div>
        <TransactionTable />
      </div>
    </section>
  );
};

export default Dashboard;
