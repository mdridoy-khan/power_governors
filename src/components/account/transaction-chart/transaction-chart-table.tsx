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
import type { Transaction } from "@/types/transaction";
import { ChevronDown } from "lucide-react";
import { MdBlock, MdCheckCircle, MdEdit } from "react-icons/md";
import { useEffect, useState } from "react";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import TransactionModalContents from "../transactions/transaction-modal-contents/transaction-modal-contents";
import { RiDeleteBin6Line } from "react-icons/ri";
import useAuthAxios from "@/hooks/useAuthAxios";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function TransactionChartTable({
  transactions,
  pagination,
  onPageChange,
}: {
  transactions: Transaction[];
  pagination: {
    currentPage: number;
    lastPage: number;
    total: number;
  };
  onPageChange: (page: number) => void;
}) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [tableData, setTableData] = useState(transactions);
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);
  const axios = useAuthAxios();

  const handleStatusChange = async (item: Transaction) => {
    try {
      await axios.post(`/charts/status/${item.id}`);

      setTableData((prev) =>
        prev.map((t) => (t.id === item.id ? { ...t, status: !t.status } : t)),
      );
    } catch (error) {
      console.error("Status update failed", error);
    }
  };

  useEffect(() => {
    setTableData(transactions);
  }, [transactions]);

  const handleEdit = (id: number) => {
    setSelectedId(id);
    setEditModalOpen(true);
  };

  const refetchTable = (updatedChart?: Transaction) => {
    if (!updatedChart) return;

    setTableData((prev) =>
      prev.map((t) => (t.id === updatedChart.id ? updatedChart : t)),
    );
  };

  return (
    <>
      <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
        <TableHeader>
          <TableRow className="border-b border-gray-200">
            {["Code", "Name", "Description", "Actions"].map((h, i) => (
              <TableHead
                key={i}
                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Actions" ? "text-right w-[120px]" : ""
                  }`}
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
          {tableData?.length > 0 ? (
            tableData?.map((item) => (
              <TableRow
                key={item.id}
                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
              >
                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item?.code}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item?.name}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item?.description}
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
                        Actions <ChevronDown className="ml-1 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => handleEdit(item.id)}
                        className="text-green-500 hover:text-green-500!"
                      >
                        <MdEdit className="mr-2 h-4 w-4 text-green-500" />
                        Edit
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() => setDeleteTarget(item)}
                        className="text-red-500 hover:text-red-500!"
                      >
                        <RiDeleteBin6Line className="mr-2 h-4 w-4 text-red-500" />
                        Delete
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        onClick={() => handleStatusChange(item)}
                        className={cn(
                          item.status
                            ? "text-green-800 border-green-300"
                            : "text-red-800 border-red-300",
                        )}
                      >
                        {item.status ? (
                          <MdCheckCircle className="mr-2 h-4 w-4 text-green-500" />
                        ) : (
                          <MdBlock className="mr-2 h-4 w-4 text-red-500" />
                        )}
                        {item.status ? "Active" : "Banned"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                No items found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>{deleteTarget?.code}</strong>? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-500 text-white hover:bg-red-600"
              onClick={async () => {
                if (!deleteTarget) return;

                try {
                  await axios.delete(`/charts/${deleteTarget.id}`);
                  setTableData((prev) =>
                    prev.filter((t) => t.id !== deleteTarget.id),
                  );
                  setDeleteTarget(null);
                } catch (error) {
                  console.error("Delete failed", error);
                  alert("Failed to delete item.");
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <Pagination
        className="mt-4"
        page={pagination.currentPage}
        totalPages={pagination.lastPage}
        setPage={onPageChange}
      />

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
          editId={selectedId}
          refetch={refetchTable}
          handleClose={() => setEditModalOpen(false)}
        />
      </SecondaryModal>
    </>
  );
}
