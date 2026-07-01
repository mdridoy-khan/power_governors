import { Pagination } from "@/components/shared/paination";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SelectInput from "@/components/ui/select-input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Customer } from "@/types/customer";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/date";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ImWhatsapp } from "react-icons/im";
import { IoCarSportOutline } from "react-icons/io5";
import { MdEdit, MdOpenInNew, MdPassword } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import SecondaryModal from "../shared/secondary-modal/secondary-modal";
import Loader from "../ui/Loader";
import SearchBox from "../ui/search-box";
import EditCustomerInfoModalContents from "./customer-modal-contents/edit-customer-info-modal-contents";
import SendCredentialsModalContents from "./customer-modal-contents/send-credentials-modal-contents";
import VehicleModalContents from "./customer-modal-contents/vehicle-modal.contents";

interface CustomerTableProps {
  customers: Customer[];
  refetch: () => void;
  loading: boolean;
  currentPage: number;
  setCurrentPage: any;
  totalPages: number;
  search: string;
  setSearch: any;
  status: string | undefined;
  setStatus: any;
}

export default function CustomerTable({
  refetch,
  customers,
  loading,
  currentPage,
  setCurrentPage,
  totalPages,
  search,
  status,
  setStatus,
  setSearch,
}: CustomerTableProps) {
  console.log("loading", loading);
  // const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [sendCredentialsModalOpen, setSendCredentialsModalOpen] =
    useState(false);
  // const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
  //   null,
  // );
  const [editId, setEditId] = useState<number | undefined>(undefined);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const [addId, setAddId] = useState<number | undefined>(undefined);
  const [addVehicleModalOpen, setAddVehicleModalOpen] = useState(false);

  const axiosAuth = useAuthAxios();

  // handle edit
  const handleEditClick = (id: number) => {
    setEditId(id);
    setEditModalOpen(true);
  };

  // handle add vehicles
  const handleAddVehicle = (id: number) => {
    setAddId(id);
    setAddVehicleModalOpen(true);
  };

  // handle delete
  const handleDelete = async (id: number) => {
    if (!id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );
    if (!confirmDelete) return;

    try {
      await axiosAuth.delete(`/customers/${id}`);
      toast("Customer deleted successfully!", successConfig);
      if (refetch) refetch();
    } catch (err) {
      console.error(err);
      toast("Failed to delete customer", errorConfig);
    }
  };
  return (
    <>
      <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0">
        <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-between">
          <div className="relative w-full md:w-xs">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-body text-primary"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="2"
                  d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
            </div>
            {/* <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search" /> */}
            <SearchBox
              containerClassName="mx-auto lg:ml-auto lg:mr-0"
              value={search}
              onChange={setSearch}
            />
          </div>
          <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Status:</p>
              <SelectInput
                triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[105px]"
                iconClassName="text-primary"
                options={[
                  { value: "all", label: "All" },
                  { value: "regular", label: "Regular" },
                  { value: "individual", label: "Individual" },
                  { value: "company", label: "Company" },
                ]}
                value={status}
                onChange={(value) => setStatus(value)}
              />
            </div>
          </div>
        </div>
      </div>

      <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
        <TableHeader>
          <TableRow className="border-b border-gray-200">
            {[
              "Name",
              "Mobile No:",
              "Tags",
              "Address",
              "Company Name",
              // "Created At",
              "Actions",
            ].map((h, i) => (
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
        {loading ? (
          <TableBody>
            <TableRow>
              <TableCell colSpan={8} className="h-24">
                <div className="flex items-center justify-center w-full">
                  <Loader />
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        ) : (
          <TableBody>
            {customers.length > 0 ? (
              customers.map((item) => (
                <TableRow
                  key={item.id}
                  className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                >
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {item?.fname + " " + item?.lname}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {item?.mobile}
                  </TableCell>
                  {/* <TableCell className="px-4 py-3 text-sm border-r border-gray-200 space-x-1">
                    {item?.tags.map((tag) => (
                      <Badge
                        variant="outline"
                        className={
                          tag === "new" || tag === "active"
                            ? "bg-green-100 text-green-800 border-green-300"
                            : "bg-red-100 text-red-800 border-red-300"
                        }
                      >
                        {tag}
                      </Badge>
                    ))}
                  </TableCell> */}
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {/* {`${item?.address?.street}, ${item?.address?.city}, ${item?.address?.state}, ${item?.address?.zip}, ${item?.address?.country}`} */}
                    {item.city}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {item?.company_name}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {formatDate(new Date(item?.created_at))}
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
                        <Link to={`/customer/${item?.id}`}>
                          <DropdownMenuItem
                            onClick={() => {}}
                            className={"text-blue-500 hover:text-blue-500!"}
                          >
                            <MdOpenInNew
                              className={cn("mr-2 h-5 w-5 text-blue-500")}
                            />
                            Open
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem
                          onClick={() => handleAddVehicle(item.id)}
                          className={"text-fuchsia-500 hover:text-fuchsia-500!"}
                        >
                          <IoCarSportOutline
                            className={cn("mr-2 h-5 w-5 text-fuchsia-500")}
                          />
                          Add Vehicle
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSendCredentialsModalOpen(true);
                          }}
                          className={"text-amber-500 hover:text-amber-500!"}
                        >
                          <MdPassword
                            className={cn("mr-2 h-5 w-5 text-amber-500")}
                          />
                          Send credentials
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleEditClick(item.id)}
                          className="text-green-500 hover:text-green-500!"
                        >
                          <MdEdit
                            className={cn("mr-2 h-5 w-5 text-green-500")}
                          />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {}}
                          className={"text-lime-700 hover:text-lime-700!"}
                        >
                          <ImWhatsapp
                            className={cn("mr-2 h-5 w-5 text-lime-700")}
                          />
                          WhatsApp
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(item.id)}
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
        )}
      </Table>
      <Pagination
        className="mt-4"
        // onPageChange={() => { }}
        setPage={setCurrentPage}
        page={currentPage}
        totalPages={totalPages}
      />

      {/* modals */}
      <SecondaryModal
        isOpen={addVehicleModalOpen}
        setIsOpen={setAddVehicleModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=34028&format=png"
            className="w-16"
          />
        }
      >
        <VehicleModalContents
          handleClose={() => setAddVehicleModalOpen(false)}
          refetch={refetch}
          addId={addId}
        />
      </SecondaryModal>

      <SecondaryModal
        isOpen={sendCredentialsModalOpen}
        setIsOpen={setSendCredentialsModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=34028&format=png"
            className="w-16"
          />
        }
      >
        <SendCredentialsModalContents
          email={customers[0]?.email as string}
          handleClose={() => setSendCredentialsModalOpen(false)}
        />
      </SecondaryModal>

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
        <EditCustomerInfoModalContents
          handleClose={() => setEditModalOpen(false)}
          editId={editId}
          refetch={refetch}
        />
      </SecondaryModal>
    </>
  );
}
