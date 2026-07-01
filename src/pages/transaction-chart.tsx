import TransactionChartTable from "@/components/account/transaction-chart/transaction-chart-table";
import ChartModalContents from "@/components/account/transactions/transaction-modal-contents/chart-modal-contents";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import TabGroup from "@/components/shared/tab-group";
import { Button } from "@/components/ui/button";
import Loader from "@/components/ui/Loader";
import SelectInput from "@/components/ui/select-input";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Transaction } from "@/types/transaction";
import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function TransactionCharts() {
  const [tasks, setTasks] = useState<{
    data: Transaction[];
    current_page: number;
    last_page: number;
    total: number;
  } | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("asset");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const axios = useAuthAxios();

  const fetchCharts = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get("/charts", {
        params: {
          page: currentPage,
          search: searchQuery,
          status: selectedStatus !== "all" ? (selectedStatus === "true" ? 1 : 0) : undefined,
          chart_type: activeTab,
        }
      });
      const payload = response?.data?.data;
      setTasks(payload || null);
    } catch (error) {
      console.error("Failed to fetch charts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCharts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [currentPage, searchQuery, selectedStatus, activeTab]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
    setCurrentPage(1);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setCurrentPage(1);
  };

  
  const filteredData = (tasks?.data || []).filter((item) => {
  
    if (item.chart_type.toLowerCase() !== activeTab.toLowerCase()) return false;


    if (searchQuery && !item.code.toLowerCase().includes(searchQuery.toLowerCase())) return false;

  
    if (selectedStatus !== "all") {
      const statusBool = selectedStatus === "true";
      if (Boolean(item.status) !== statusBool) return false;
    }

    return true;
  });

  return (
    <div className=" text-black">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
        <h1 className="text-base md:text-lg font-semibold">Chart List</h1>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setCreateModalOpen(true)}
            className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
          >
            <Plus className="h-4 w-4" /> Add Chart
          </Button>
        </div>
      </div>

      <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0 rounded-t-sm">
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
            <input
              type="text"
              id="input-group-1"
              value={searchQuery}
              onChange={handleSearchChange}
              className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary"
              placeholder="Search by Code"
            />
          </div>
          <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Status:</p>
              <SelectInput
                triggerClassName="!border-primary !text-primary  rounded-[3px]  !h-8 w-[105px]"
                iconClassName="text-primary"
                value={selectedStatus}
                onChange={handleStatusChange}
                options={[
                  { value: "all", label: "All" },
                  { value: "true", label: "Active" },
                  { value: "false", label: "Banned" },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full gap-0"
      >
        <TabGroup
          options={[
            { label: "Asset", value: "asset" },
            { label: "Liability", value: "liability" },
            { label: "Revenue", value: "revenue" },
            { label: "Expense", value: "expense" },
            { label: "Equity", value: "equity" },
          ]}
          containerClassName="rounded-t-none"
        />

        {["asset", "liability", "revenue", "expense", "equity"].map((tab) => (
          <TabsContent key={tab} value={tab} className="px-0">
            {isLoading ? (
              <Loader />
            ) : (
              <TransactionChartTable
                transactions={filteredData}
                pagination={{
                  currentPage: tasks?.current_page || 1,
                  lastPage: tasks?.last_page || 1,
                  total: tasks?.total || 0,
                }}
                onPageChange={(page: number) => setCurrentPage(page)}
              />
            )}
          </TabsContent>
        ))}
      </Tabs>

      <SecondaryModal
        isOpen={createModalOpen}
        setIsOpen={setCreateModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=50&id=whOR5JoM1Arf&format=png"
            className="w-16"
          />
        }
      >
        <ChartModalContents handleClose={() => setCreateModalOpen(false)} />
      </SecondaryModal>
    </div>
  );
}
