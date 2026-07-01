
import { Pagination } from "@/components/shared/paination";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils/cn";
import type { Sales } from "@/types/sales";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { GoDownload } from "react-icons/go";
import { MdOpenInNew } from "react-icons/md";
import SecondaryModal from "../../shared/secondary-modal/secondary-modal";
import { Badge } from "../../ui/badge";
import ViewOrderModalContents from "./order-modal-contents/view-order-modal-contents";

export default function PendingSalesTable({ sales }: { sales: Sales[] }) {
    const [viewModalOpen, setViewModalOpen] = useState(false);
    return (
        <>
            <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0">
                <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-end">
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search" />
                    </div>
                </div>
            </div>

            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Order ID",
                            "Customer",
                            "Total Amount",
                            "Balance",
                            "Status",
                            "Actions"
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Actions" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {sales.length > 0 ? (
                        sales.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.orderId}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 space-x-1 flex flex-col gap-2">
                                    {item?.customer}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.totalAmount}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.balance}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <Badge variant="outline" className={"bg-yellow-100 text-yellow-800 border-yellow-300"}>
                                        {item?.status}
                                    </Badge>
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="text-[13px] rounded font-medium h-[34px] border border-primary text-primary hover:bg-primary hover:text-white"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Actions{" "}
                                                <ChevronDown className="ml-1 h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    setViewModalOpen(true);
                                                }}
                                                className={"text-blue-500 hover:text-blue-500!"}
                                            >
                                                <MdOpenInNew className={cn("mr-2 h-5 w-5 text-blue-500")} />
                                                View Order
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => {
                                                    // setViewModalOpen(true);
                                                }}
                                                className={"text-yellow-500 hover:text-yellow-500!"}
                                            >
                                                <GoDownload className={cn("mr-2 h-5 w-5 text-yellow-500")} />
                                                Download Invoice
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => {
                                                }}
                                                className={"text-purple-500 hover:text-purple-500!"}
                                            >
                                                <GoDownload className={cn("mr-2 h-5 w-5 text-purple-500")} />
                                                Download Receipt
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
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

            {/* modals */}
            <SecondaryModal
                isOpen={viewModalOpen}
                setIsOpen={setViewModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=13516&format=png" className="w-16" />}
            >
                <ViewOrderModalContents />
            </SecondaryModal>
        </>
    )
}
