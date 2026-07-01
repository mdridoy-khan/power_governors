
import { Button } from "@/components/ui/button";

export default function ItemPagination() {
  return (
    <div className="flex justify-center gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled
        className="rounded border border-gray-200 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
      >
        Previous
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="bg-primary text-white hover:bg-primary rounded border border-gray-200 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
        disabled
      >
        1
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled
        className="rounded border border-gray-200 shadow-[1px_1px_7px_rgba(154,154,204,0.1)]"
      >
        Next
      </Button>
    </div>
  );
}