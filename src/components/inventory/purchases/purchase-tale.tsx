
import { Pagination } from "@/components/shared/paination";
import { Badge } from "@/components/ui/badge";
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
import type { Purchase } from "@/types/purchase";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import SelectInput from "../../ui/select-input";
import { formatDateTime } from "@/utils/date";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import PurchaseModalContents from "./purchases-modal-contents/purchase-modal-contents";

export default function PurchasesTable({ purchases }: { purchases: Purchase[] }) {
    const [editModalOpen, setEditModalOpen] = useState(false);
    return (
        <>
            <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0">
                <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-between">
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search" />
                    </div>
                    <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
                        <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">
                                Status:
                            </p>
                            <SelectInput
                                triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[105px]"
                                iconClassName="text-primary"
                                options={[
                                    { value: "all", label: "All" },
                                    { value: "new", label: "New" },
                                    { value: "delivered", label: "Delivered" },
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Product No",
                            "Image",
                            "Product Name",
                            "Customer",
                            "status",
                            "Price",
                            "Quantity",
                            "Date",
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
                    {purchases.length > 0 ? (
                        purchases.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.productNo}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <img src={item?.image ?? ""} className="w-10 h-10 rounded-full object-cover" />
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.productNo}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.name}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 space-x-1 flex flex-col gap-2">
                                    <Badge variant="outline" className={item?.status !== "Pending" ? "bg-green-100 text-green-800 border-green-300" : "bg-red-100 text-red-800 border-red-300"}>
                                        {item?.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.price}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.quantity}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {formatDateTime(item?.date)}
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
                                                    setEditModalOpen(true);
                                                }}
                                                className={"text-green-500 hover:text-green-500!"}
                                            >
                                                <MdEdit className={cn("mr-2 h-5 w-5 text-green-500")} />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => {
                                                }}
                                                className={"text-red-500 hover:text-red-500!"}
                                            >
                                                <RiDeleteBin6Line className={cn("mr-2 h-5 w-5 text-red-500")} />
                                                Delete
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
                isOpen={editModalOpen}
                setIsOpen={setEditModalOpen}
                icon={<img src="https://img.icons8.com/?size=80&id=x9U4HcNp4Tv2&format=png" className="w-16" />}
            >
                <PurchaseModalContents handleClose={() => setEditModalOpen(false)} />
            </SecondaryModal>
        </>
    )
}
