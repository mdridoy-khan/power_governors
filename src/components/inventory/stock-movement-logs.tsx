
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
import type { StockMovement } from "@/types/inventory";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import SecondaryModal from "../shared/secondary-modal/secondary-modal";
import { DatePicker } from "../ui/date-picker";
import ProductModalContents from "./products/product-modal-contents/product-modal-contents";

const movements: StockMovement[] = [
    {
        id: 1,
        movement: "Sold 1 items. SALE NO. YZROUL",
        product: "RENEWAL CERTIFICATE",
        quantity: 10,
        updatedBy: "John Doe",
        timeStamp: "2023-02-01 10:00:00",
        type: "Out"
    },
    {
        id: 2,
        movement: "Sold 1 items. SALE NO. YZROUL",
        product: "RENEWAL CERTIFICATE",
        quantity: 10,
        updatedBy: "John Doe",
        timeStamp: "2023-02-01 10:00:00",
        type: "In"
    },
    {
        id: 3,
        movement: "Sold 1 items. SALE NO. K8KITD",
        product: "RENEWAL CERTIFICATE",
        quantity: 10,
        updatedBy: "John Doe",
        timeStamp: "2023-02-01 10:00:00",
        type: "Out"
    },
    {
        id: 4,
        movement: "Sold 1 items. SALE NO. K8KITD",
        product: "RENEWAL CERTIFICATE",
        quantity: 10,
        updatedBy: "John Doe",
        timeStamp: "2023-02-01 10:00:00",
        type: "In"
    },
]

export default function StockMovementTable() {
    const [editModalOpen, setEditModalOpen] = useState(false);

    function formatDate(dateString: string) {
        const date = new Date(dateString)

        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        }).format(date)
    }

    return (
        <>
            <div className="relative overflow-x-auto rounded-t-sm bg-white shadow-xs rounded-base border border-default border-b-0 flex justify-between items-center p-4">
                <div className=" flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-end">
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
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
            </div>

            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Movement",
                            "Product",
                            "Quantity",
                            "Updated By",
                            "Time Stamp",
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
                    {movements.length > 0 ? (
                        movements.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <div className="flex items-center gap-1">
                                        <span className={cn("py-0.5 w-[60px] text-center uppercase text-[13px] rounded-full mr-2 text-white", item?.type === "In" ? "bg-green-500" : "bg-red-500")}>
                                            {item?.type}
                                        </span>
                                        {item?.movement}
                                    </div>
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 space-x-1 flex flex-col gap-2">
                                    {item?.product}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.quantity}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.updatedBy}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {formatDate(item?.timeStamp)}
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
                icon={<img src="https://img.icons8.com/?size=48&id=12143&format=png" className="w-16" />}
            >
                {/* <ProductModalContents handleClose={() => setEditModalOpen(false)} /> */}
                <></>
            </SecondaryModal>
        </>
    )
}
