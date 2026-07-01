import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Textarea } from "@/components/ui/textarea";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Chart } from "@/types/transaction";
import { useState } from "react";
import { toast } from "react-toastify";

export default function ChartModalContents({
  handleClose,
}: {
  handleClose: any;
}) {
  const axios = useAuthAxios();
  const [transaction, setTransaction] = useState<Omit<Chart, "id" | "code">>({
    description: "",
    name: "",
    type: "",
  });

  const payload = {
    chart_type: transaction.type,
    name: transaction.name,
    description: transaction.description,
  };

  const handleSave = async () => {
    try {
      const response = await axios.post("/charts", payload);
      if (!response?.data?.success) {
        throw new Error("Failed to save chart");
      }
      toast.success("Chart saved successfully");
      handleClose();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-3">
      <SelectInput
        value={transaction?.type}
        label="Chart Type"
        required
        options={[
          { label: "Asset", value: "asset" },
          { label: "Liability", value: "liability" },
          { label: "Revenue", value: "revenue" },
          { label: "Expense", value: "expense" },
          { label: "Equity", value: "equity" },
        ]}
        onChange={(value) =>
          setTransaction((prev) => ({
            ...prev,
            type: value,
          }))
        }
      />

      <Input
        label="Name"
        placeholder="Enter name"
        className="w-full"
        required
        value={transaction.name}
        onChange={(e) =>
          setTransaction((prev) => ({
            ...prev,
            name: e.target.value,
          }))
        }
      />

      <Textarea
        placeholder="Enter notes"
        className="w-full"
        label="Description"
        required
        value={transaction.description}
        onChange={(e) =>
          setTransaction((prev) => ({
            ...prev,
            description: e.target.value,
          }))
        }
      />

      <div className="flex justify-end gap-3 pt-3">
        <Button
          variant="outline"
          className="rounded"
          onClick={() => handleClose()}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          className="bg-primary hover:bg-primary rounded"
        >
          Save
        </Button>
      </div>
    </div>
  );
}
