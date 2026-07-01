import { Pagination } from "@/components/shared/paination";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/utils/cn";
import type { Tickets } from "@/types/ticket";
import { ChevronDown } from "lucide-react";
import { useState, useMemo } from "react";
import { FaEnvelope } from "react-icons/fa";
import { IoCloseSharp, IoTimeOutline } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import { Badge } from "../ui/badge";
import CreateTicketModalContents from "./ticket-modal-contents/ticket-modal-contents";
import SearchBox from "../ui/search-box";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import Loader from "../ui/Loader";

// ────────────────────────────────────────────────
interface TicketTableProps {
  tickets: Tickets[];
  search: string;
  setSearch: (value: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  loading: boolean;
  refetch?: () => void;
}

export default function TicketTable({
  tickets,
  search,
  setSearch,
  currentPage,
  setCurrentPage,
  totalPages,
  loading,
  refetch,
}: TicketTableProps) {
  const [editId, setEditId] = useState<number | undefined>(undefined);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);

  const [assigneeFilter, setAssigneeFilter] = useState<string | undefined>();
  const [reminderFilter, setReminderFilter] = useState<string | undefined>();
  const [statusFilter, setStatusFilter] = useState<string | undefined>();
  const [priorityFilter, setPriorityFilter] = useState<string | undefined>();

  const axios = useAuthAxios();

  // filter table data
  const filteredTickets = useMemo(() => {
    if (!Array.isArray(tickets) || tickets.length === 0) return [];

    return tickets.filter((ticket) => {
      const matchSearch =
        !search ||
        ticket.issue?.toLowerCase().includes(search.toLowerCase()) ||
        ticket.customer?.fname?.toLowerCase().includes(search.toLowerCase()) ||
        ticket.customer?.lname?.toLowerCase().includes(search.toLowerCase());

      const matchAssignee =
        !assigneeFilter || String(ticket.assigned_to) === assigneeFilter;

      const matchType = !reminderFilter || ticket.type === reminderFilter;

      const matchStatus = !statusFilter || ticket.status === statusFilter;

      const matchPriority =
        !priorityFilter || ticket.priority === priorityFilter;

      return (
        matchSearch &&
        matchAssignee &&
        matchType &&
        matchStatus &&
        matchPriority
      );
    });
  }, [
    tickets,
    search,
    assigneeFilter,
    reminderFilter,
    statusFilter,
    priorityFilter,
  ]);

  //   handle status change
  const handleStatusChange = async (
    ticketId: number,
    currentStatus: string,
  ) => {
    if (currentStatus === "Closed") return;

    const nextStatus = currentStatus === "Open" ? "In Progress" : "Closed";

    try {
      const response = await axios.post(`/tickets/status/${ticketId}`, {
        status: nextStatus,
      });

      if (response.data?.success) {
        toast("Ticket status updated successfully!", successConfig);
        window.location.reload();
      } else {
        toast(
          "Update failed: " + (response.data?.message || "Unknown error"),
          errorConfig,
        );
      }
    } catch (err: unknown) {
      type ErrorLike = { message?: string; response?: { data?: { message?: string } } };
      const errorLike = err as ErrorLike;
      const errorMessage =
        errorLike.response?.data?.message ||
        errorLike.message ||
        "Server error";
      console.error("Status update error:", err);
      alert("Failed to update status: " + errorMessage);
      toast("Failed to update status: " + errorMessage, errorConfig);
    }
  };

  const handleEditClick = (id: number) => {
    setEditId(id);
    setEditModalOpen(true);
  };

  return (
    <>
      <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-b-0">
        <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 items-center justify-between">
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
                  strokeLinecap="round"
                  strokeWidth="2"
                  d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
            </div>
            <SearchBox
              containerClassName="mx-auto lg:ml-auto lg:mr-0"
              value={search}
              onChange={setSearch}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Assignee:</p>
              <SelectInput
                value={assigneeFilter}
                onChange={setAssigneeFilter}
                triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[120px]"
                iconClassName="text-primary"
                options={[
                  { value: "1", label: "Dohn Doe" },
                  { value: "2", label: "Michael John" },
                  { value: "3", label: "Brian John" },
                ]}
              />
            </div>

            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Type:</p>
              <SelectInput
                value={reminderFilter}
                onChange={setReminderFilter}
                triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[130px]"
                iconClassName="text-primary"
                options={[
                  { value: "Renewal", label: "Renewal" },
                  { value: "Certificate", label: "Certificate" },
                  { value: "Payment", label: "Payment" },
                  { value: "Installation", label: "Installation" },
                  { value: "Technical", label: "Technical" },
                  { value: "Dealer", label: "Dealer" },
                ]}
              />
            </div>

            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Status:</p>
              <SelectInput
                value={statusFilter}
                onChange={setStatusFilter}
                triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[120px]"
                iconClassName="text-primary"
                options={[
                  { value: "Open", label: "Open" },
                  { value: "In Progress", label: "In Progress" },
                  { value: "Closed", label: "Closed" },
                ]}
              />
            </div>

            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Priority:</p>
              <SelectInput
                value={priorityFilter}
                onChange={setPriorityFilter}
                triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[110px]"
                iconClassName="text-primary"
                options={[
                  { value: "Low", label: "Low" },
                  { value: "Medium", label: "Medium" },
                  { value: "High", label: "High" },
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
              "Ticket ID",
              "Client Name",
              "Status",
              "Type",
              "Priority",
              "Issue",
              "Notes",
              "Actions",
            ].map((h, i) => (
              <TableHead
                key={i}
                className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${
                  h === "Actions" ? "text-right w-[120px]" : ""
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
            {filteredTickets.length > 0 ? (
              filteredTickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
                >
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {ticket.ticket_id}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {ticket.customer?.fname} {ticket.customer?.lname}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    <Badge
                      variant="outline"
                      className={
                        ticket.status === "Open"
                          ? "bg-green-100 text-green-800 border-green-300"
                          : ticket.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-800 border-yellow-300"
                            : ticket.status === "Closed"
                              ? "bg-red-100 text-red-800 border-red-300"
                              : "bg-gray-100 text-gray-800 border-gray-300"
                      }
                    >
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
                    {ticket.type}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
                    {ticket.priority}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm font-medium border-r border-gray-200">
                    {ticket.issue}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm font-medium border-r border-gray-200">
                    {ticket.notes}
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
                          onClick={() => handleEditClick(ticket.id)}
                          className="text-green-600 hover:text-green-600"
                        >
                          <MdEdit className="mr-2 h-5 w-5 text-green-600" />{" "}
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setReminderModalOpen(true)}
                          className="text-blue-600 hover:text-blue-600"
                        >
                          <FaEnvelope className="mr-2 h-4 w-4 text-blue-600" />{" "}
                          Message
                        </DropdownMenuItem>
                        {ticket.status !== "Closed" && (
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(ticket.id, ticket.status)
                            }
                            className={cn(
                              "cursor-pointer",
                              ticket.status === "Open"
                                ? "text-yellow-700 hover:bg-yellow-50"
                                : "text-red-700 hover:bg-red-50",
                            )}
                          >
                            {ticket.status === "Open" ? (
                              <>
                                <IoTimeOutline className="mr-2 h-4 w-4" />
                                Mark as In Progress
                              </>
                            ) : (
                              <>
                                <IoCloseSharp className="mr-2 h-4 w-4" />
                                Close Ticket
                              </>
                            )}
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-24 text-center text-gray-500"
                >
                  No tickets found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        )}
      </Table>

      <Pagination
        className="mt-4"
        setPage={setCurrentPage}
        page={currentPage}
        totalPages={totalPages}
      />

      {/* ─── Edit Modal ─── */}
      <SecondaryModal
        isOpen={editModalOpen}
        setIsOpen={setEditModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png"
            className="w-12 lg:w-16"
            alt="Edit icon"
          />
        }
      >
        <CreateTicketModalContents
          handleClose={() => setEditModalOpen(false)}
          editId={editId}
          refetch={refetch ?? (() => {})}
        />
      </SecondaryModal>

      {/* ─── Message Reminder Modal ─── */}
      <SecondaryModal
        isOpen={reminderModalOpen}
        setIsOpen={setReminderModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=19408&format=png"
            className="w-16"
            alt="Message icon"
          />
        }
      >
        <div className="space-y-4">
          <Textarea
            placeholder="Enter your message..."
            className="w-full min-h-[160px]"
            label="Message"
            required
          />

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <Checkbox id="sms" required />
              <label htmlFor="sms" className="text-sm text-muted-foreground">
                SMS
              </label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="email" required />
              <label htmlFor="email" className="text-sm text-muted-foreground">
                Email
              </label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="whatsapp" required />
              <label
                htmlFor="whatsapp"
                className="text-sm text-muted-foreground"
              >
                WhatsApp
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setReminderModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => setReminderModalOpen(false)}
              className="bg-primary hover:bg-primary/90"
            >
              Send
            </Button>
          </div>
        </div>
      </SecondaryModal>
    </>
  );
}

// import { Pagination } from "@/components/shared/paination";
// import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import SelectInput from "@/components/ui/select-input";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Textarea } from "@/components/ui/textarea";
// // import { cn } from "@/utils/cn";
// import type { Tickets } from "@/types/ticket";
// import { ChevronDown } from "lucide-react";
// import { useMemo, useState } from "react";
// import { FaEnvelope } from "react-icons/fa";
// import { IoCloseSharp, IoTimeOutline } from "react-icons/io5";
// import { MdEdit } from "react-icons/md";
// import { Badge } from "../ui/badge";
// import CreateTicketModalContents from "./ticket-modal-contents/ticket-modal-contents";

// interface TicketTableProps {
//   tickets: Tickets[];
// }

// export interface SelectOption {
//   value: string;
//   label: string;
// }

// export interface SelectInputProps {
//   options: SelectOption[];
//   value?: string;
//   placeholder?: string;
//   triggerClassName?: string;
//   iconClassName?: string;
//   onValueChange?: (value: string) => void;
// }

// export default function TicketTable({ tickets }: TicketTableProps) {
//   console.log("all tickets", tickets);

//   const [editModalOpen, setEditModalOpen] = useState(false);
//   const [reminderModalOpen, setReminderModalOpen] = useState(false);

//   /* ---------------- STATES ---------------- */
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedAssignee, setSelectedAssignee] = useState<string | null>(null);
//   const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
//   const [selectedPriority, setSelectedPriority] = useState<string | null>(null);
//   const [selectedType, setSelectedType] = useState<string | null>(null);

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;

//   /* ---------------- FILTERED DATA ---------------- */
//   const filteredTickets = useMemo(() => {
//     return tickets?.filter((ticket) => {
//       const matchesSearch =
//         ticket.issue.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         ticket.customer.fname
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase()) ||
//         ticket.customer.lname
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase()) ||
//         ticket.ticket_id.toLowerCase().includes(searchTerm.toLowerCase());

//       const matchesAssignee =
//         !selectedAssignee ||
//         ticket.assigned_to.id.toString() === selectedAssignee;

//       const matchesStatus = !selectedStatus || ticket.status === selectedStatus;

//       const matchesPriority =
//         !selectedPriority || ticket.priority === selectedPriority;

//       const matchesType = !selectedType || ticket.type === selectedType;

//       return (
//         matchesSearch &&
//         matchesAssignee &&
//         matchesStatus &&
//         matchesPriority &&
//         matchesType
//       );
//     });
//   }, [
//     tickets,
//     searchTerm,
//     selectedAssignee,
//     selectedStatus,
//     selectedPriority,
//     selectedType,
//   ]);

//   /* ---------------- PAGINATION ---------------- */
//   const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);

//   const paginatedTickets = filteredTickets.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage,
//   );

//   /* ---------------- DYNAMIC FILTER OPTIONS ---------------- */
//   const assigneeOptions = useMemo(() => {
//     const unique = new Map();
//     tickets.forEach((t) => {
//       unique.set(t.assigned_to.id, {
//         value: t.assigned_to.id.toString(),
//         label: `${t.assigned_to.fname} ${t.assigned_to.lname}`,
//       });
//     });
//     return Array.from(unique.values());
//   }, [tickets]);

//   const typeOptions = useMemo(() => {
//     return Array.from(new Set(tickets.map((t) => t.type))).map((type) => ({
//       value: type,
//       label: type,
//     }));
//   }, [tickets]);

//   return (
//     <>
//       <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-b-0">
//         <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 items-center justify-between">
//           {/* search */}
//           <div className="relative w-full md:w-xs">
//             <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
//               <svg
//                 className="w-4 h-4 text-body text-primary"
//                 aria-hidden="true"
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 fill="none"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   stroke="currentColor"
//                   stroke-linecap="round"
//                   stroke-width="2"
//                   d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
//                 />
//               </svg>
//             </div>
//             <input
//               type="text"
//               id="input-group-1"
//               className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary"
//               placeholder="Search"
//               value={searchTerm}
//               onChange={(e) => {
//                 setSearchTerm(e.target.value);
//                 setCurrentPage(1);
//               }}
//             />
//           </div>

//           {/* filter */}
//           <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
//             <div className="flex items-center gap-2">
//               <p className="text-sm text-muted-foreground">Assignee:</p>
//               <SelectInput
//                 triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[120px]"
//                 iconClassName="text-primary"
//                 options={assigneeOptions}
//                 placeholder="Assignee"
//                 onValueChange={(value) => {
//                   setSelectedAssignee(value);
//                   setCurrentPage(1);
//                 }}
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <p className="text-sm text-muted-foreground">Reminder:</p>
//               <SelectInput
//                 triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[130px]"
//                 iconClassName="text-primary"
//                 options={typeOptions}
//                 onValueChange={(value) => {
//                   setSelectedType(value);
//                   setCurrentPage(1);
//                 }}
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <p className="text-sm text-muted-foreground">Status:</p>
//               <SelectInput
//                 triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[120px]"
//                 iconClassName="text-primary"
//                 options={[
//                   { value: "Open", label: "Open" },
//                   { value: "In Progress", label: "In Progress" },
//                   { value: "Closed", label: "Closed" },
//                 ]}
//                 onValueChange={(value) => {
//                   setSelectedStatus(value);
//                   setCurrentPage(1);
//                 }}
//               />
//             </div>
//             <div className="flex items-center gap-2">
//               <p className="text-sm text-muted-foreground">Priority:</p>
//               <SelectInput
//                 triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[110px]"
//                 iconClassName="text-primary"
//                 options={[
//                   { value: "Low", label: "Low" },
//                   { value: "Medium", label: "Medium" },
//                   { value: "High", label: "High" },
//                 ]}
//                 onValueChange={(value) => {
//                   setSelectedPriority(value);
//                   setCurrentPage(1);
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       <Table className="border border-gray-200 bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)]">
//         <TableHeader>
//           <TableRow className="border-b border-gray-200">
//             {[
//               "Ticket ID",
//               "Client Name",
//               "Status",
//               "Type",
//               "Priority",
//               "Issue",
//               "Notes",
//               "Actions",
//             ].map((h, i) => (
//               <TableHead key={i}>{h}</TableHead>
//             ))}
//           </TableRow>
//         </TableHeader>

//         <TableBody>
//           {paginatedTickets.length > 0 ? (
//             paginatedTickets.map((item) => (
//               <TableRow
//                 key={item.id}
//                 className="border-b border-gray-200 hover:bg-gray-50/40 cursor-pointer"
//               >
//                 <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                   {item?.id}
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                   {item.customer.fname} {item.customer.lname}
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                   <Badge
//                     variant="outline"
//                     className={
//                       item?.status === "Open"
//                         ? "bg-green-100 text-green-800 border-green-300"
//                         : item?.status === "In Progress"
//                           ? "bg-yellow-100 text-yellow-800 border-yellow-300"
//                           : item?.status === "Closed"
//                             ? "bg-red-100 text-red-800 border-red-300"
//                             : "bg-gray-100 text-gray-800 border-gray-300"
//                     }
//                   >
//                     {item?.status}
//                   </Badge>
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm border-r border-gray-200">
//                   {item?.type}
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">
//                   {item?.priority}
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm font-medium border-r border-gray-200">
//                   {item?.issue}
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm font-medium border-r border-gray-200">
//                   {item?.notes}
//                 </TableCell>
//                 <TableCell className="px-4 py-3 text-sm text-right">
//                   <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                       <Button
//                         size="sm"
//                         variant="outline"
//                         className="text-[13px] rounded font-medium h-[34px] border border-primary text-primary hover:bg-primary hover:text-white"
//                         onClick={(e) => e.stopPropagation()}
//                       >
//                         Actions <ChevronDown className="ml-1 h-4 w-4" />
//                       </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end">
//                       <DropdownMenuItem
//                         onClick={() => {
//                           setEditModalOpen(true);
//                         }}
//                         className="text-green-500 hover:text-green-500!"
//                       >
//                         <MdEdit className="mr-2 h-5 w-5 text-green-500" /> Edit
//                       </DropdownMenuItem>
//                       <DropdownMenuItem
//                         onClick={() => {
//                           setReminderModalOpen(true);
//                         }}
//                         className="text-blue-500 hover:text-blue-500!"
//                       >
//                         <FaEnvelope className="mr-2 h-4 w-4 text-blue-500" />{" "}
//                         Message
//                       </DropdownMenuItem>
//                       <DropdownMenuItem
//                         className={
//                           item?.status === "Open"
//                             ? "text-yellow-500 hover:text-yellow-500!"
//                             : item?.status === "In Progress"
//                               ? "text-red-500 hover:text-red-500!"
//                               : "text-gray-500 hover:text-gray-500!"
//                         }
//                       >
//                         {item?.status === "Open" ? (
//                           <>
//                             <IoTimeOutline className="mr-2 h-4 w-4 text-yellow-500" />{" "}
//                             In Progress
//                           </>
//                         ) : item?.status === "In Progress" ? (
//                           <>
//                             <IoCloseSharp className="mr-2 h-4 w-4 text-red-500" />{" "}
//                             Close
//                           </>
//                         ) : (
//                           <></>
//                         )}
//                       </DropdownMenuItem>
//                     </DropdownMenuContent>
//                   </DropdownMenu>
//                 </TableCell>
//               </TableRow>
//             ))
//           ) : (
//             <TableRow>
//               <TableCell colSpan={6} className="h-24 text-center text-gray-500">
//                 No items found in
//                 {/* {tab.name} */}
//               </TableCell>
//             </TableRow>
//           )}
//         </TableBody>
//       </Table>

//       {/* pagination */}
//       <Pagination
//         className="mt-4"
//         onPageChange={(page) => setCurrentPage(page)}
//         page={currentPage}
//         totalPages={totalPages}
//       />

//       {/* modals */}
//       <SecondaryModal
//         isOpen={editModalOpen}
//         setIsOpen={setEditModalOpen}
//         icon={
//           <img
//             src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png"
//             className="w-12 lg:w-16"
//           />
//         }
//       >
//         <CreateTicketModalContents
//           handleClose={() => setEditModalOpen(false)}
//         />
//       </SecondaryModal>

//       <SecondaryModal
//         isOpen={reminderModalOpen}
//         setIsOpen={setReminderModalOpen}
//         icon={
//           <img
//             src="https://img.icons8.com/?size=48&id=19408&format=png"
//             className="w-16"
//           />
//         }
//       >
//         <div className=" space-y-3">
//           <Textarea
//             placeholder="Enter your message"
//             className="w-full h-44!"
//             label="Message"
//             required
//           />
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2">
//               <Checkbox required />
//               <span className="text-sm text-muted-foreground">Sms</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Checkbox required />
//               <span className="text-sm text-muted-foreground">Email</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Checkbox required />
//               <span className="text-sm text-muted-foreground">WhatsApp</span>
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pt-3">
//             <Button
//               variant="outline"
//               className="rounded"
//               onClick={() => setReminderModalOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={() => setReminderModalOpen(false)}
//               className="bg-primary hover:bg-primary rounded"
//             >
//               Send
//             </Button>
//           </div>
//         </div>
//       </SecondaryModal>
//     </>
//   );
// }
