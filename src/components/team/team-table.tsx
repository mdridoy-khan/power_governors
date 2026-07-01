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
import type { Member } from "@/types/team";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { IoBanOutline } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
// import SecondaryModal from "../shared/secondary-modal/secondary-modal";
import { Badge } from "../ui/badge";
// import CreateMemberModalContents from "./team-modal-contents/member-modal-contents";
import RoleEditLayout from "./team-modal-contents/RoleEditLayout";
import RoleEditModal from "./team-modal-contents/RoleEditModal";
import useAuthAxios from "@/hooks/useAuthAxios";




export default function TeamTable({
    technicians,
    page,
    totalPages,
    onPageChange,
    onStatusChange,
    onUpdated
}: {
    technicians: Member[]
    page: number
    totalPages: number
    onPageChange: (page: number) => void
    onStatusChange: (id: number, status: boolean) => void
    onUpdated: () => void
}) {
    const [editModalOpen, setEditModalOpen] = useState(false);
    const axiosAuth = useAuthAxios();

    const [selectedId, setSelectedId] = useState<number | null>(null);

    const handleStatusChangeClick = async (id: number, isActive: boolean) => {
        const status = isActive ? "banned" : "active";

        await axiosAuth.post(`/teams/status/${id}`, { status });

        onStatusChange(id, !isActive);
    };


    return (
        <>
            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
                <TableHeader>
                    <TableRow className="border-b border-gray-200">
                        {[
                            "ID",
                            "Image",
                            "Name",
                            "Mobile No:",
                            "Role",
                            "Status",
                            "Actions",
                        ].map((h, i) => (
                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-30" : ""}`}
                            >
                                <div
                                    className={cn(
                                        "flex items-center gap-1 select-none",
                                        h === "Actions" ? "justify-end" : "",
                                    )}
                                >
                                    {h}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {technicians.length > 0 ? (
                        technicians.map((item) => (
                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.id}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.image ? (
                                        <img
                                            src={item?.image}
                                            className="w-10 h-10 rounded-full"
                                        />
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">
                                            {item?.name?.charAt(0)}
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.name}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.number}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.role}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    <Badge
                                        variant="outline"
                                        className={
                                            item?.isActive
                                                ? "bg-green-100 text-green-800 border-green-300"
                                                : "bg-red-100 text-red-800 border-red-300"
                                        }
                                    >
                                        {item?.status ? "Active" : "Banned"}
                                    </Badge>
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm text-right">
                                    {item?.role !== "Admin" && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="text-[13px] rounded font-medium h-8.5 border border-primary text-primary hover:bg-primary hover:text-white"
                                                    onClick={(e) =>
                                                        e.stopPropagation()
                                                    }
                                                >
                                                    Actions{" "}
                                                    <ChevronDown className="ml-1 h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    onClick={() => {
                                                        setSelectedId(item.id);
                                                        setEditModalOpen(true);
                                                    }}
                                                    className="text-green-500 hover:text-green-500!"
                                                >
                                                    <MdEdit className="mr-2 h-4 w-4 text-green-500" />{" "}
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => handleStatusChangeClick(item.id, item.isActive)}
                                                    className={
                                                        !item?.isActive
                                                            ? "text-green-500 hover:text-green-500!"
                                                            : "text-red-500 hover:text-red-500!"
                                                    }
                                                >
                                                    <IoBanOutline
                                                        className={cn(
                                                            !item?.isActive
                                                                ? "text-green-500"
                                                                : "text-red-500",
                                                            "mr-2 h-5 w-5",
                                                        )}
                                                    />
                                                    {item?.isActive ? "Ban" : "Unban"}
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>

                                        </DropdownMenu>
                                    )}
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
                page={page}
                totalPages={totalPages}
                setPage={onPageChange}
            />

            <RoleEditLayout
                isOpen={editModalOpen}
                setIsOpen={setEditModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=48&id=20750&format=png"
                        className="w-16"
                    />
                }
            >
                <RoleEditModal
                    id={selectedId}
                    handleClose={() => {
                        setEditModalOpen(false);
                        onUpdated();
                    }}
                />
            </RoleEditLayout>
        </>
    );
}
