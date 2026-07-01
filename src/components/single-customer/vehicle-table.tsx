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
import type { Vehicle } from "@/types/vehicle";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
// import VehicleModalContents from "../customer/customer-modal-contents/vehicle-modal.contents";
import SecondaryModal from "../shared/secondary-modal/secondary-modal";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import EditSingleVehicle from "../customer/customer-modal-contents/EditSingleVehicle";

export default function VehicleTable({ vehicles, refetch }: { vehicles: Vehicle[]; refetch?: () => void }) {
  const [editIt, setEditIt] = useState<number | undefined>(undefined);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const axiosAuth = useAuthAxios();

  // handle edit vehicle
  const handleEditVehicle = (id: number) => {
    setEditIt(id);
    setEditModalOpen(true);
  };

  // handle vehicle delete
  const handleVehicleDelete = async (id: number) => {
    if (!id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );
    if (!confirmDelete) return;

    try {
      await axiosAuth.delete(`/customers/vehicle/${id}`);
      toast("Customer deleted successfully!", successConfig);
    } catch (err) {
      console.error(err);
      toast("Failed to delete customer", errorConfig);
    }
  };
  return (
    <>
      <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
        <TableHeader>
          <TableRow className="border-b border-gray-200">
            {["Number Plate", "Make", "Model", "VIN", "Actions"].map((h, i) => (
              <TableHead
                key={i}
                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Price" || h === "Actions" ? "text-right" : ""} ${h === "Actions" ? "w-[120px]" : ""}`}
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
          {vehicles.length > 0 ? (
            vehicles.map((item) => (
              <TableRow
                key={item.id}
                className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
              >
                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item?.number_plate}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item?.make}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm border-r border-gray-200 space-x-1">
                  {item?.model}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                  {item?.chassis_number}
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
                        onClick={() => handleEditVehicle(item.id)}
                        className={"text-green-500 hover:text-green-500!"}
                      >
                        <MdEdit className={cn("mr-2 h-5 w-5 text-green-500")} />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleVehicleDelete(item.id)}
                        className={"text-red-500 hover:text-red-500!"}
                      >
                        <RiDeleteBin6Line
                          className={cn("mr-2 h-5 w-5 text-red-500")}
                        />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-gray-500">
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

      {/* modal */}

      <SecondaryModal
        isOpen={editModalOpen}
        setIsOpen={setEditModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=34028&format=png"
            className="w-16"
          />
        }
      >
        <EditSingleVehicle
          handleClose={() => setEditModalOpen(false)}
          addId={editIt}
          refetch={refetch ?? (() => {})}
        />
      </SecondaryModal>
    </>
  );
}
