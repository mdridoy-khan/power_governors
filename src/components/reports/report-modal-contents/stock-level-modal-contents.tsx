import { Pagination } from "@/components/shared/paination";
import { Button } from "@/components/ui/button";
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
import type { StockLevel } from "@/types/report";
import { GoDownload } from "react-icons/go";

export const stockLevelData: StockLevel[] = [
    {
        productName: "Toyota Corolla 2022",
        productNumber: "PRD-1001",
        stock: 12,
        restock: 5,
    },
    {
        productName: "Honda Civic 2021",
        productNumber: "PRD-1002",
        stock: 8,
        restock: 4,
    },
    {
        productName: "Yamaha R15 V4",
        productNumber: "PRD-1003",
        stock: 25,
        restock: 10,
    },
    {
        productName: "Suzuki Swift 2020",
        productNumber: "PRD-1004",
        stock: 6,
        restock: 3,
    },
    {
        productName: "Tesla Model 3",
        productNumber: "PRD-1005",
        stock: 3,
        restock: 2,
    },
    {
        productName: "Ford Ranger",
        productNumber: "PRD-1006",
        stock: 9,
        restock: 5,
    },
    {
        productName: "BMW X5",
        productNumber: "PRD-1007",
        stock: 2,
        restock: 2,
    },
    {
        productName: "Hyundai Tucson",
        productNumber: "PRD-1008",
        stock: 7,
        restock: 4,
    },
    {
        productName: "Kia Sportage",
        productNumber: "PRD-1009",
        stock: 11,
        restock: 6,
    },
    {
        productName: "Nissan Navara",
        productNumber: "PRD-1010",
        stock: 5,
        restock: 3,
    }
];





export default function StockLevelModalContents() {
    return (
        <div className="">
            <div className="sticky top-0 z-10  bg-white pb-4">
                <div className="flex items-center flex-col lg:flex-row justify-between gap-4">
                    <SearchInput placeholder="Search" />
                    <div className="flex lg:items-center gap-4 sticky top-0 z-10 bg-white">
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

            </div>
            <Table className="border border-gray-200 bg-white rounded-sm">
                <TableHeader className="bg-gray-50">
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Product Number",
                            "Product Name",
                            "Stock",
                            "Restock",
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Restock" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {stockLevelData.length > 0 ? (
                        stockLevelData.map((item, indx) => (
                            <TableRow
                                key={indx}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.productNumber}
                                </TableCell>
                                <TableCell className={cn("px-4 py-3 text-sm border-r border-gray-200")}>
                                    {item?.productName}
                                </TableCell>
                                <TableCell className={cn("px-4 py-3 text-sm border-r border-gray-200", item?.stock > 0 ? "text-green-500" : "text-red-500")}>
                                    {item?.stock}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                                    {item?.restock}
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
