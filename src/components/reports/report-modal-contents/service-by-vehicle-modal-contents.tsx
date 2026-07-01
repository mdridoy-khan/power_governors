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
import type { ServiceByVehicle } from "@/types/report";
import { GoDownload } from "react-icons/go";

export const serviceByVehicleData: ServiceByVehicle[] = [
    {
        vehicle: "Toyota Corolla",
        service: "Oil Change",
        count: 25,
    },
    {
        vehicle: "Honda Civic",
        service: "Brake Inspection",
        count: 18,
    },
    {
        vehicle: "Ford Ranger",
        service: "Engine Diagnostics",
        count: 12,
    },
    {
        vehicle: "Tesla Model 3",
        service: "Software Update",
        count: 9,
    },
    {
        vehicle: "Yamaha R15",
        service: "Chain Adjustment",
        count: 15,
    },
    {
        vehicle: "Suzuki Swift",
        service: "Battery Replacement",
        count: 10,
    },
    {
        vehicle: "BMW X5",
        service: "Full Service",
        count: 7,
    },
    {
        vehicle: "Nissan Navara",
        service: "Tire Rotation",
        count: 14,
    },
    {
        vehicle: "Hyundai Tucson",
        service: "AC Service",
        count: 11,
    },
    {
        vehicle: "Kia Sportage",
        service: "Wheel Alignment",
        count: 8,
    }
];




export default function ServiceByVehicleModalContents() {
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
                            "Vehicle",
                            "Legal Services",
                            "Service",
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Service" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {serviceByVehicleData.length > 0 ? (
                        serviceByVehicleData.map((item, indx) => (
                            <TableRow
                                key={indx}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.vehicle}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.service}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 text-right">
                                    {item?.count}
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
