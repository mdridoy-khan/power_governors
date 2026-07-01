import { Pagination } from "@/components/shared/paination";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import SearchInput from "@/components/ui/search-input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils/cn";
import type { ProfitAndMargin } from "@/types/report";
import { GoDownload } from "react-icons/go";

export const profitAndMarginData: ProfitAndMargin[] = [
    {
        productName: "Toyota Corolla 2022",
        soldCount: 12,
        buyingPrice: 18000,
        sellingPrice: 21000,
        profit: 36000,
        margin: 16.67,
    },
    {
        productName: "Honda Civic 2021",
        soldCount: 10,
        buyingPrice: 17500,
        sellingPrice: 20500,
        profit: 30000,
        margin: 17.14,
    },
    {
        productName: "Yamaha R15 V4",
        soldCount: 20,
        buyingPrice: 2200,
        sellingPrice: 2600,
        profit: 8000,
        margin: 18.18,
    },
    {
        productName: "Suzuki Swift 2020",
        soldCount: 8,
        buyingPrice: 12000,
        sellingPrice: 14000,
        profit: 16000,
        margin: 16.67,
    },
    {
        productName: "Tesla Model 3",
        soldCount: 5,
        buyingPrice: 35000,
        sellingPrice: 40000,
        profit: 25000,
        margin: 14.29,
    },
    {
        productName: "Ford Ranger",
        soldCount: 7,
        buyingPrice: 25000,
        sellingPrice: 29000,
        profit: 28000,
        margin: 16,
    },
    {
        productName: "BMW X5",
        soldCount: 3,
        buyingPrice: 50000,
        sellingPrice: 58000,
        profit: 24000,
        margin: 16,
    },
    {
        productName: "Hyundai Tucson",
        soldCount: 6,
        buyingPrice: 23000,
        sellingPrice: 26500,
        profit: 21000,
        margin: 15.22,
    }
];




export default function ProfitAndMarginModalContents() {
    return (
        <div className="">
            <div className="sticky top-0 z-10  bg-white pb-4">
                <div className="flex items-center justify-between ">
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
                <SearchInput placeholder="Search" inputClassName="max-w-auto w-full" containerClassName="md:w-full mt-4" />
            </div>
            <Table className="border border-gray-200 bg-white rounded-sm">
                <TableHeader className="bg-gray-50">
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Product Name",
                            "Sold Items",
                            "Buying Price",
                            "Selling Price",
                            "Profit",
                            "Margin",
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Margin" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {profitAndMarginData.length > 0 ? (
                        profitAndMarginData.map((item, indx) => (
                            <TableRow
                                key={indx}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.productName}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.soldCount}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    KSh {item?.buyingPrice}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    KSh {item?.sellingPrice}
                                </TableCell>
                                <TableCell className={cn("px-4 py-3 text-sm border-r border-gray-200", item?.profit > 0 ? "text-green-500" : "text-red-500")}>
                                    Ksh {item?.profit}
                                </TableCell>
                                <TableCell className={cn("px-4 py-3 text-sm border-r border-gray-200 text-right", item?.margin > 0 ? "text-green-500" : "text-red-500")}>
                                    {item?.margin}%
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
