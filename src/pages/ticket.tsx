import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import CreateTicketModalContents from "@/components/ticket/ticket-modal-contents/ticket-modal-contents";
import TicketTable from "@/components/ticket/ticket-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/utils/cn";
import type { Tickets } from "@/types/ticket";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { CiClock2 } from "react-icons/ci";
import { HiCheck, HiOutlinePauseCircle } from "react-icons/hi2";
import { IoIosList } from "react-icons/io";
import { IoCloseOutline } from "react-icons/io5";
import { PiFolderOpenThin } from "react-icons/pi";
import useAuthAxios from "@/hooks/useAuthAxios";

const colorClasses = {
  rose: "bg-rose-100 text-rose-600",
  red: "bg-red-100 text-red-600",
  cyan: "bg-cyan-100 text-cyan-600",
  purple: "bg-purple-100 text-purple-600",
  fuchsia: "bg-fuchsia-100 text-fuchsia-600",
  emerald: "bg-emerald-100 text-emerald-600",
  yellow: "bg-yellow-100 text-yellow-600",
  sky: "bg-sky-100 text-sky-600",
};

interface Statistics {
  allTickets: number;
  openTickets: number;
  closedTickets: number;
  pendingTickets: number;
  resolvedTickets: number;
  onholdTickets: number;
}

export default function Ticket() {
  const axiosAuth = useAuthAxios();

  const [tasks, setTasks] = useState<Tickets[]>([]);
  const [statistics, setStatistics] = useState<Statistics>({
    allTickets: 0,
    openTickets: 0,
    closedTickets: 0,
    pendingTickets: 0,
    resolvedTickets: 0,
    onholdTickets: 0,
  });

  const [loading, setLoading] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  // Fetch Tickets
  const fetchTickets = async () => {
    try {
      setLoading(true);

      const { data } = await axiosAuth.get("/tickets", { params: { page: currentPage, search: search } });

      const apiData = data.data;

      setStatistics(apiData.statistics);
      setTasks(apiData.tickets.data);
      setTotalPages(apiData)
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTickets();
  }, [currentPage, search]);

  const statuses = [
    {
      label: "All ticket",
      count: statistics.allTickets,
      color: "emerald",
      icon: IoIosList,
      id: 1,
    },
    {
      label: "Open ticket",
      count: statistics.openTickets,
      color: "sky",
      icon: PiFolderOpenThin,
      id: 2,
    },
    {
      label: "Pending ticket",
      count: statistics.pendingTickets,
      color: "yellow",
      icon: CiClock2,
      id: 3,
    },
    {
      label: "Resolved ticket",
      count: statistics.resolvedTickets,
      color: "purple",
      icon: HiCheck,
      id: 4,
    },
    {
      label: "On Hold ticket",
      count: statistics.onholdTickets,
      color: "rose",
      icon: HiOutlinePauseCircle,
      id: 5,
    },
    {
      label: "Closed ticket",
      count: statistics.closedTickets,
      color: "emerald",
      icon: IoCloseOutline,
      id: 6,
    },
  ];
  console.log("parent ticket", tasks)
  return (
    <div className=" text-black">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
        <h1 className="text-base md:text-lg font-semibold">Ticket List</h1>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setCreateModalOpen(true)}
            className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
          >
            <Plus className="h-4 w-4" /> Add Ticket
          </Button>
        </div>
      </div>

      <div className="w-full bg-white py-8 border border-(--border100) border-b-0 rounded-t-sm">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 items-center justify-center px-4">
          {statuses.map((status) => {
            const ActionIcon = status.icon;

            return (
              <Card
                style={{ boxShadow: "1px 1px 7px rgba(154,154,204,0.1)" }}
                key={status.id}
                className="shadow-none bg-white border1 p-5 rounded-none"
              >
                
                <CardHeader className="px-0">
                  
                  <div className="flex items-center w-full gap-6">
                    
                    <CardAction
                      className={cn(
                        "w-10 h-10 lg:w-12 lg:h-12 bg-primary rounded-full flex items-center justify-center shrink-0",
                        colorClasses[status.color as keyof typeof colorClasses],
                      )}
                    >
                      
                      <ActionIcon className="text-xl lg:text-2xl" />
                    </CardAction>
                    <div>
                      
                      <CardTitle className="text-2xl lg:text-3xl font-bold text-black mb-2">
                        
                        {loading ? "..." : status.count}
                      </CardTitle>
                      <CardDescription className="text-gray-400 font-semibold text-sm lg:text-base">
                        
                         {status.label}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>

      <TicketTable
        loading={loading}
        tickets={tasks}
        search={search}
        setSearch={setSearch}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
        refetch={fetchTickets}
      />

      {/* create task modal */}
      <SecondaryModal
        isOpen={createModalOpen}
        setIsOpen={setCreateModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=25212&format=png"
            className="w-16 rotate-45"
          />
        }
      >
        <CreateTicketModalContents
          handleClose={() => setCreateModalOpen(false)}
          refetch={fetchTickets}
        />
      </SecondaryModal>
    </div>
  );
}
