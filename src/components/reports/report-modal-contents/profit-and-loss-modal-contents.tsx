import { Pagination } from "@/components/shared/paination";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils/cn";
import type { ProfitAndLoss } from "@/types/report";
import { GoDownload } from "react-icons/go";

export const profitAndLossData: ProfitAndLoss[] = [
    { amount: 12000, account: "Sales Revenue" },
    { amount: 8500, account: "Service Revenue" },
    { amount: -3000, account: "Cost of Goods Sold" },
    { amount: -1200, account: "Office Rent" },
    { amount: -800, account: "Utilities Expense" },
    { amount: -450, account: "Internet & Communication" },
    { amount: -2200, account: "Salaries Expense" },
    { amount: -600, account: "Marketing Expense" },
    { amount: 900, account: "Other Income" },
    { amount: -350, account: "Office Supplies" },
    { amount: -500, account: "Maintenance Expense" },
    { amount: -250, account: "Software Subscriptions" },
    { amount: 1500, account: "Consulting Income" },
    { amount: -700, account: "Transportation Expense" }
];


export default function ProfitAndLossModalContents() {
    return (
        <div className="">
            <div className="flex items-center justify-between sticky top-0 z-10  bg-white pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    <div className="flex items-center gap-2">
                        <p className="text-sm text-muted-foreground">
                            From:
                        </p>
                        {/* <DatePicker buttonClassName="py-[19px]! border-primary! w-[185px]" iconClassName="text-primary!" /> */}
                    </div>
                    <div className="flex items-center gap-2">
                        <p className="text-sm text-muted-foreground">
                            To:
                        </p>
                        {/* <DatePicker buttonClassName="py-[19px]! border-primary! w-[185px]" iconClassName="text-primary!" /> */}
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 sticky top-0 z-10 bg-white">
                    <div className="flex items-center gap-2">
                        <Button className="border border-primary h-7! rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
                            <GoDownload /> PDF
                        </Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button className="border border-primary h-7! rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
                            <GoDownload /> XLSX
                        </Button>
                    </div>
                </div>
            </div>
            <Table className="border border-gray-200 bg-white rounded-sm">
                <TableHeader className="bg-gray-50">
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Account",
                            "Amount",
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Amount" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {profitAndLossData.length > 0 ? (
                        profitAndLossData.map((item, indx) => (
                            <TableRow
                                key={indx}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.account}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                                    KSh {item?.amount}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={6}
                                className="h-24 text-center text-gray-500"
                            >
                                No items found in
                                {/* {tab.name} */}
                            </TableCell>
                        </TableRow>
                    )}
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Total Income
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh1234880723.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Sales Taxes
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 bg-gray-200 hover:bg-gray-200 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Total Sale Taxes
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r-0">
                            OPERATING EXPENSES
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r-0 text-right">

                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Total Operating Expenses
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Net Profit
                            <span className="text-gray-400 font-light text-xs">As a percentage of Total Income</span>
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            <div className=" flex flex-col gap-1">
                                KSh1234880723.00
                                <span className="text-gray-400 font-light text-xs">100%</span>
                            </div>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
            <Pagination
                className="mt-4"
                // onPageChange={() => { }}
                page={1}
                totalPages={1}
            />
        </div>
    )
}
