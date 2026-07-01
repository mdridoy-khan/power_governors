import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

interface SearchControlsProps {
  searchValue: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
}

export default function SearchControls({ searchValue, onSearchChange, onReset }: SearchControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-2">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-(--grayV)" />
        <Input
          placeholder="Search..."
          value={searchValue}
          onChange={onSearchChange}
          className="pl-10 outline-0! ring-0! focus:border-primary! bg-white shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) rounded max-h-[37px]"
        />
      </div>
      <div className="flex gap-2">
        <Button className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
          Search
        </Button>
        <Button
          variant="outline"
          onClick={onReset}
          className="hover:bg-primary hover:text-white rounded border border-primary text-primary"
        >
          Reset
        </Button>
      </div>
    </div>
  );
}