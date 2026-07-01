import { Pagination } from "@/components/shared/paination";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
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

import { formatDate } from "@/utils/date";
import { cn } from "@/utils/cn";
import type { Transaction } from "@/types/transaction";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";

import TransactionModalContents from "./transaction-modal-contents/transaction-modal-contents";

import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import { successConfig, errorConfig } from "@/constants/react-toastify";
import NoItem from "@/components/shared/table/no-item";

export default function TransactionTable({
    transactions,
    refetch,
    currentPage,
    setCurrentPage,
    totalPages
}: {
    transactions: Transaction[]
    refetch: () => void
    currentPage: number
    setCurrentPage: (page: number) => void
    totalPages: number
}) {

    const axios = useAuthAxios()

    const [editModalOpen, setEditModalOpen] = useState(false)
    const [id, setId] = useState<number | undefined>(undefined)

    /*
    -------------------------
    DELETE TRANSACTION
    -------------------------
    */

    const handleDelete = async (id: number) => {
        try {
            await axios.delete(`/transactions/${id}`)
            toast("Transaction deleted successfully", successConfig)
            refetch()
        } catch (error) {
            toast("Failed to delete transaction", errorConfig)
        }
    }

    return (
        <>
            <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">

                <TableHeader>
                    <TableRow className="border-b border-gray-200">

                        {[
                            "Date",
                            "Description",
                            "Account",
                            "Category",
                            "Amount",
                            "Actions"
                        ].map((h, i) => (

                            <TableHead
                                key={i}
                                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Actions" ? "text-right w-[120px]" : ""}`}
                            >
                                <div className={cn(
                                    "flex items-center gap-1 select-none",
                                    h === "Actions" && "justify-end"
                                )}>
                                    {h}
                                </div>
                            </TableHead>

                        ))}

                    </TableRow>
                </TableHeader>


                <TableBody>

                    {transactions.length > 0 ? (

                        transactions.map((item) => (

                            <TableRow
                                key={item.id}
                                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                            >

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {formatDate(item?.date)}
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.description}
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.account}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.items?.[0]?.category}
                                </TableCell>

                                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                                    {item?.items?.[0]?.amount}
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
                                                Actions
                                                <ChevronDown className="ml-1 h-4 w-4" />
                                            </Button>

                                        </DropdownMenuTrigger>


                                        <DropdownMenuContent align="end">

                                            <DropdownMenuItem
                                                onClick={() => {
                                                    setId(item.id)
                                                    setEditModalOpen(true)
                                                }}
                                                className="text-green-500 hover:text-green-500!"
                                            >
                                                <MdEdit className="mr-2 h-4 w-4 text-green-500" />
                                                Edit
                                            </DropdownMenuItem>


                                            <DropdownMenuItem
                                                onClick={() => handleDelete(item.id)}
                                                className="text-red-500 hover:text-red-500!"
                                            >
                                                <RiDeleteBin6Line className="mr-2 h-4 w-4 text-red-500" />
                                                Delete
                                            </DropdownMenuItem>

                                        </DropdownMenuContent>

                                    </DropdownMenu>

                                </TableCell>

                            </TableRow>

                        ))

                    ) : (

                        <NoItem colSpan={6} />

                    )}

                </TableBody>

            </Table>


            {/* Pagination */}

            <Pagination
                className="mt-4"
                page={currentPage}
                totalPages={totalPages}
                setPage={setCurrentPage}
            />


            {/* Edit Modal */}

            <SecondaryModal
                isOpen={editModalOpen}
                setIsOpen={setEditModalOpen}
                icon={
                    <img
                        src="https://img.icons8.com/?size=50&id=whOR5JoM1Arf&format=png"
                        className="w-16"
                    />
                }
            >
                <TransactionModalContents
                    editId={id}
                    refetch={refetch}
                    handleClose={() => setEditModalOpen(false)}
                />
            </SecondaryModal>

        </>
    )
}