
import { TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Tab {
  name: string;
  count: number;
}

interface WorkflowTabsListProps {
  tabs: Tab[];
}

export default function WorkflowTabsList({ tabs }: WorkflowTabsListProps) {
  return (
    <TabsList className="w-full bg-white mb-2 flex flex-wrap gap-2 rounded border p-0 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border-(--border100)">
      {tabs.map((tab) => (
        <TabsTrigger
          key={tab.name}
          value={tab.name}
          className="data-[state=active]:shadow-none data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary py-3 cursor-pointer"
        >
          {tab.name} <span className="ml-1.5 text-xs">({tab.count})</span>
        </TabsTrigger>
      ))}
    </TabsList>
  );
}