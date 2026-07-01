
import { Pagination } from "@/components/shared/paination";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/utils/date";
import { cn } from "@/utils/cn";
import type { SpeedLimiter } from "@/types/report";
import { IoCheckmark, IoSyncOutline } from "react-icons/io5";
import { Badge } from "../ui/badge";

export default function SpeedLimitersTable({ speedLimiters }: { speedLimiters: SpeedLimiter[] }) {
    return (
        <>
            <div className="relative overflow-x-auto bg-white shadow-xs border border-default border-b-0 rounded-t-sm">
                <div className="p-4 flex flex-col lg:flex-row gap-6 lg:items-center justify-end">
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search by serial no." />
                    </div>
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search by vehicle reg. no." />
                    </div>
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search by customer no." />
                    </div>
                </div>
            </div>

            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {[
                            "Serial No.",
                            "Other Dates",
                            "Installer",
                            "Registration No.",
                            "Customer",
                            "Status",
                            "Synced"
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
                            >
                                <div className={cn("flex items-center gap-1 select-none", h === "Synced" ? "justify-end" : "")}>
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {speedLimiters.length > 0 ? (
                        speedLimiters.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.serialNo}
                                    {/* <p className="mt-1">Renewed at: <span className="text-gray-400">{formatDate(item?.renewalDate)}</span></p> */}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {/* <p className="mt-1">Due date: <span className="text-gray-400">{formatDate(item?.dueDate)}</span></p> */}
                                    {/* <p className="mt-1">Transfer date: <span className="text-gray-400">{formatDate(item?.transferDate)}</span></p> */}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.installer}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.registration.id}
                                    <p className="mt-1">Branch: <span className="text-gray-400">{item?.registration.branch}</span></p>
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.customer.name}
                                    <p className="mt-1">Email: <span className="text-gray-400">{item?.customer.email}</span></p>
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <Badge variant="outline" className={
                                        item?.status === "active" ? "bg-green-100 text-green-800 border-green-300" : "bg-red-100 text-red-800 border-red-300"
                                    }>
                                        {item?.status === "active" ? "Active" : "Inactive"}
                                    </Badge>
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm text-right">
                                    <Badge variant="secondary" className={
                                        cn(item?.synced ? "bg-green-100 text-green-800 border-green-300" : "bg-red-100 text-red-800 border-red-300", "aspect-square")
                                    }>
                                        {item?.synced ? <IoCheckmark className="h-4 w-4" /> : <IoSyncOutline className="h-4 w-4" />}
                                    </Badge>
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
        </>
    )
}
