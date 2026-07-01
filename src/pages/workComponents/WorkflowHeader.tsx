
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { CiCircleList, CiGrid41 } from "react-icons/ci";

interface WorkflowHeaderProps {
  activeTab: string;
  onAddClick: () => void;
  viewMode: "list" | "card";
  onToggleView: () => void;
}


export default function WorkflowHeader({ activeTab, onAddClick, viewMode, onToggleView }: WorkflowHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
      <h1 className="text-base md:text-lg font-semibold">Workflow [List]</h1>
      <div className="flex items-center gap-3">
        {["Quotation", "Bookings"].includes(activeTab) && (
          <Button
            onClick={onAddClick}
            className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary"
          >
            <Plus className="h-4 w-4" /> Add {activeTab === "Quotation" ? "Quotation" : "Booking"}
          </Button>
        )}
        <button 
          onClick={onToggleView}
          className="border border-primary rounded p-1 cursor-pointer transition hover:bg-primary text-primary hover:text-white"
        >
          {viewMode === "list" ? (
            <CiCircleList size={24} />
          ) : (
            <CiGrid41 size={24} />
          )}
        </button>
      </div>
    </div>
  );
}