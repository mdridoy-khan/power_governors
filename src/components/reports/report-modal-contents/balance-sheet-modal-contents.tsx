import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { BalanceSheet } from "@/types/report";
import { cn } from "@/utils/cn";
import { GoDownload } from "react-icons/go";

export const balanceSheetData: BalanceSheet[] = [
    { type: "Accounts Receivable", amount: 125000 },
    { type: "Cash on Bank", amount: 84200 },
    { type: "Cash on Hand", amount: 5600 },
    { type: "Cash on MPESA", amount: 23150 },
    { type: "Cash on Wallet", amount: 4200 },
    { type: "Depreciation and Amortization", amount: -15000 },
    { type: "Inventory", amount: 98000 },
    { type: "Money in Transit", amount: 12750 },
    { type: "Other Long-Term Asset", amount: 45000 },
    { type: "Other Short-Term Asset", amount: 18200 },
    { type: "Property, Plant, Equipment", amount: 265000 },
];



export default function BalanceSheetModalContents() {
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
                            "Transfer Type",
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
                    {balanceSheetData.length > 0 ? (
                        balanceSheetData.map((item, indx) => (
                            <TableRow
                                key={indx}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.type}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                                    KSh {item?.amount.toFixed(2)}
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
                            Total Assets
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh1234880723.00
                        </TableCell>
                    </TableRow>

                    {/* Liabilities */}
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-200 bg-gray-200 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r-0">
                            Liabilities
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r-0 text-right">

                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Accounts Payable
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200  hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Credit Card
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Customer Prepayments and Customer Credits
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Due For Payroll
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Due to You and Other Business Owners
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Loan and Line of Credit
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Other Long-Term Liability
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Other Short-Term Liability
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Sales Taxes
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Total Liabilities
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>

                    {/* equity */}
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-200 bg-gray-200 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r-0">
                            Equity
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r-0 text-right">
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Owner Investment / Drawings
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 flex flex-col gap-1">
                            Owner's Equity
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                    <TableRow
                        className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer font-bold"
                    >
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                            Total Equity
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                            KSh0.00
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
            {/* <Pagination
                className="mt-4"
                onPageChange={() => { }}
                page={1}
                totalPages={1}
            /> */}
        </div>
    )
}
