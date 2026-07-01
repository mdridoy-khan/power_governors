import ExportButtons from "@/components/shared/export-buttons";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import TaskCalender from "@/components/tasks/task-calender/task-calender";
import TaskModalContents from "@/components/tasks/task-modal-contents/task-modal-contents";
import TaskTable from "@/components/tasks/task-table";
import { Button } from "@/components/ui/button";
import SelectInput from "@/components/ui/select-input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Task } from "@/types/tasks";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { CiCircleList } from "react-icons/ci";
import { FiCalendar } from "react-icons/fi";
import useAuthAxios from "@/hooks/useAuthAxios";
import SearchBox from "@/components/ui/search-box";
import type { Member } from "@/types/team";
import type { Vehicle } from "@/types/vehicle";

export default function TaskModule() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [view, setView] = useState("table");
  const [activeTab, setActiveTab] = useState("summary");

  const [members, setMembers] = useState<Member[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const axios = useAuthAxios();

  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [assigned_to, setAssigned_to] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<string | undefined>(undefined);
  const [reminderType, setReminderType] = useState<string | undefined>(undefined);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const fetchTasks = async () => {
    axios
      .get("/tasks", {
        params: {
          page: currentPage,
          search: search,
          type: activeTab,
          assigned_to: assigned_to,
          status: status,
          reminder_type: reminderType
        }
      })
      .then((res) => {
        setTasks(res?.data?.data?.data);
        setTotalPages(res?.data?.data?.last_page);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  useEffect(() => {
    fetchTasks();
  }, [currentPage, search, activeTab, assigned_to, status, reminderType]);


  const getVehicles = async () => {
    const res = await axios.get("all-vehicles");
    console.log(res.data.data)
    setVehicles(res.data.data);
  };

  const getMembers = async () => {
    const res = await axios.get("/all-users");
    setMembers(res.data.data);
  };
  useEffect(() => {
    getMembers();
    getVehicles();
  }, []);

  const assignOptions: { value: number; label: string }[] = members.map((member) => ({
    value: member.id,
    label: member.name,
  }));

  const vehicleOptions = vehicles.map((vehicle) => ({
    value: vehicle.id,
    label: vehicle.make,
  }));

  return (
    <div className=" text-black">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
        <h1 className="text-base md:text-lg font-semibold">Task List</h1>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setCreateModalOpen(true)}
            className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
          >
            <Plus className="h-4 w-4" /> Add Task
          </Button>

          <button
            className="border border-primary rounded p-1 cursor-pointer transition hover:bg-primary text-primary hover:text-white"
            onClick={() => setView(view === "calendar" ? "table" : "calendar")}
          >
            {view === "calendar" ? (
              <FiCalendar size={24} />
            ) : (
              <CiCircleList size={24} />
            )}
          </button>
        </div>
      </div>

      {view === "table" && (
        <>
          <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0 rounded-t-sm">
            <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 items-center justify-between">

              {/* Filters */}
              <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">

                <div className="flex items-center gap-2">
                  <p className="text-sm text-muted-foreground">Assignee:</p>
                  <SelectInput
                    triggerClassName="!border-primary !text-primary rounded-[3px] !h-8"
                    iconClassName="text-primary"
                    options={assignOptions}
                    value={assigned_to}
                    onChange={(value) => {
                      setAssigned_to(value as string)
                      setCurrentPage(1)
                    }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <p className="text-sm text-muted-foreground">
                    Reminder Type:
                  </p>
                  <SelectInput
                    triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[105px]"
                    iconClassName="text-primary"
                    options={[
                      { value: "general", label: "General" },
                      { value: "service", label: "Service" },
                      { value: "renewal", label: "Renewal" },
                    ]}
                    value={reminderType}
                    onChange={(value) => {
                      setReminderType(value)
                      setCurrentPage(1)
                    }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <p className="text-sm text-muted-foreground">Status:</p>
                  <SelectInput
                    triggerClassName="!border-primary !text-primary rounded-[3px] !h-8 w-[120px]"
                    iconClassName="text-primary"
                    options={[
                      { value: "upcoming", label: "Upcoming" },
                      { value: "overdue", label: "Overdue" },
                      { value: "snoozed", label: "Snoozed" },
                      { value: "completed", label: "Completed" },
                    ]}
                    value={status}
                    onChange={(value) => {
                      setStatus(value)
                      setCurrentPage(1)
                    }}
                  />
                </div>

              </div>

              {/* Search */}
              <SearchBox
                value={search}
                onChange={setSearch}
              />
            </div>
          </div>

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={(value) => {
              setActiveTab(value);
              setCurrentPage(1)

              if (value === "upcoming") setStatus("upcoming")
              else if (value === "overdue") setStatus("overdue")
              else if (value === "snoozed") setStatus("snoozed")
              else setStatus(undefined)
            }}
            className="w-full gap-0"
          >

            <div className="sticky top-0 bg-white border border-b-0 px-4 flex justify-between items-center">

              <TabsList className="flex bg-white flex-wrap gap-4 rounded p-0 w-fit shadow-none mb-3">

                <TabsTrigger value="summary"
                  className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer shadow-none!">
                  Due ( 1 month )
                </TabsTrigger>

                <TabsTrigger value="upcoming"
                  className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer shadow-none!">
                  Upcoming
                </TabsTrigger>

                <TabsTrigger value="overdue"
                  className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer shadow-none!">
                  Overdue
                </TabsTrigger>

                <TabsTrigger value="snoozed"
                  className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer shadow-none!">
                  Snoozed
                </TabsTrigger>

              </TabsList>
              <ExportButtons
                buttonClassName="h-9!"
                selectedIds={selectedIds}
              />
            </div>

            <TabsContent value="summary" className="px-0">
              <TaskTable
                tasks={tasks}
                refetch={fetchTasks}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                assignOptions={assignOptions}
                vehicleOptions={vehicleOptions}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
              />
            </TabsContent>

            <TabsContent value="upcoming" className="px-0">
              <TaskTable
                tasks={tasks}
                refetch={fetchTasks}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                assignOptions={assignOptions}
                vehicleOptions={vehicleOptions}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
              />
            </TabsContent>

            <TabsContent value="overdue" className="px-0">
              <TaskTable
                tasks={tasks}
                refetch={fetchTasks}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                assignOptions={assignOptions}
                vehicleOptions={vehicleOptions}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
              />
            </TabsContent>

            <TabsContent value="snoozed" className="px-0">
              <TaskTable
                tasks={tasks}
                refetch={fetchTasks}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                assignOptions={assignOptions}
                vehicleOptions={vehicleOptions}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
              />
            </TabsContent>

          </Tabs>
        </>
      )}

      {/* Calendar */}
      {view === "calendar" && (
        <TaskCalender tasks={tasks} />
      )}

      {/* Create Modal */}
      <SecondaryModal
        isOpen={createModalOpen}
        setIsOpen={setCreateModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png"
            className="w-16"
          />
        }
      >
        <TaskModalContents
          assignOptions={assignOptions}
          vehicleOptions={vehicleOptions}
          handleClose={() => setCreateModalOpen(false)}
          refetch={fetchTasks}
        />
      </SecondaryModal>
    </div>
  );
}