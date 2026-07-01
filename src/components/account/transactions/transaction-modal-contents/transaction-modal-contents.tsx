import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Textarea } from "@/components/ui/textarea";
import ModalButtons from "@/components/shared/modal-buttons";

import useAuthAxios from "@/hooks/useAuthAxios";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import type { Transaction } from "@/types/transaction";

interface ChartFormValues {
  chart_type: string;
  name: string;
  description: string;
}

export default function ChartModalContents({
  handleClose,
  editId,
  refetch,
}: {
  handleClose: () => void;
  editId?: number;
  refetch?: (updatedChart: Transaction) => void;
}) {
  const axios = useAuthAxios();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ChartFormValues>();

  useEffect(() => {
    if (!editId) return;
    axios
      .get(`/charts/${editId}`)
      .then((res) => {
        const chartData = res.data?.data;
        reset({
          chart_type: chartData.chart_type || chartData.type,
          name: chartData.name,
          description: chartData.description,
        });
      })
      .catch(() => {
        toast("Failed to load chart data", errorConfig);
      });
  }, [editId, axios, reset]);

  const onSubmit = async (data: ChartFormValues) => {
    setLoading(true);
    try {
      if (editId) {
        const res = await axios.post(`/charts/${editId}`, data);
        toast("Chart updated successfully!", successConfig);
        if (refetch) refetch(res.data.data);
      }

      handleClose();
    } catch (error) {
      toast("Error updating chart", errorConfig);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    register("chart_type", { required: "Chart type is required" });
  }, [register]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <SelectInput
        label="Chart Type"
        required
        value={watch("chart_type")}
        options={[
          { label: "Asset", value: "asset" },
          { label: "Liability", value: "liability" },
          { label: "Revenue", value: "revenue" },
          { label: "Expense", value: "expense" },
          { label: "Equity", value: "equity" },
        ]}
        onChange={(value) =>
          setValue("chart_type", value, { shouldValidate: true })
        }
        error={errors.chart_type?.message}
      />

      <Input
        {...register("name", { required: "Name is required" })}
        label="Name"
        placeholder="Enter name"
        error={errors.name?.message}
      />

      <Textarea
        {...register("description", { required: "Description is required" })}
        label="Description"
        placeholder="Enter notes"
        error={errors.description?.message}
      />

      <div className="pt-4">
        <ModalButtons
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: handleClose,
            },
            {
              label: editId ? "Update" : "Save",
              type: "submit",
              className: "bg-primary hover:bg-primary",
              loading: loading,
              disabled: loading,
            },
          ]}
        />
      </div>
    </form>
  );
}
