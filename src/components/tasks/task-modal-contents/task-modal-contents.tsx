import ModalButtons from "@/components/shared/modal-buttons";
import { Checkbox } from "@/components/ui/checkbox";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Textarea } from "@/components/ui/textarea";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Task } from "@/types/tasks";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function TaskModalContents({
  handleClose,
  editId,
  refetch,
  assignOptions,
  vehicleOptions,
}: {
  handleClose: () => void;
  editId?: number;
  refetch: () => void;
  assignOptions: { value: number, label: string }[];
  vehicleOptions: { value: number, label: string }[];
}) {

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<Task>();



  const axios = useAuthAxios();
  const [loading, setLoading] = useState(false);

  /*
  -----------------------------
  LOAD TASK WHEN EDITING
  -----------------------------
  */

  useEffect(() => {
    if (!editId) return;

    axios
      .get(`/tasks/${editId}`)
      .then((res) => {
        const task = res.data?.data;

        reset({
          ...task,
        });
      })
      .catch(() => {
        toast("Failed to load task", errorConfig);
      });

  }, [editId, axios, reset]);


  /*
  -----------------------------
  SUBMIT
  -----------------------------
  */

  const onSubmit = async (data: Task) => {
    setLoading(true);

    if (editId) {
      try {
        await axios.post(`/tasks/${editId}`, data);

        toast("Task updated successfully!", successConfig);
        handleClose();
        refetch();
      } catch (error) {
        console.log(error);
        toast("Error updating task!", errorConfig);
      } finally {
        setLoading(false);
      }
    } else {
      try {
        await axios.post("/tasks", data);

        toast("Task created successfully!", successConfig);
        handleClose();
        refetch();
      } catch (error) {
        console.log(error);
        toast("Error creating task!", errorConfig);
      } finally {
        setLoading(false);
      }
    }
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

      <Input
        {...register("title", {
          required: "Title is required",
        })}
        placeholder="Enter your title"
        label="Title"
        error={errors.title?.message}
      />

      <Textarea
        {...register("description", {
          required: "Description is required",
        })}
        placeholder="Enter your description"
        label="Description"
        error={errors.description?.message}
      />

      <div className="grid lg:grid-cols-2 gap-4">

        <DatePicker
          label="Start Date"
          value={watch("start_date")}
          onChange={(value) =>
            setValue("start_date", value, { shouldValidate: true })
          }
        />

        <DatePicker
          label="Due Date"
          value={watch("end_date")}
          onChange={(value) =>
            setValue("end_date", value, { shouldValidate: true })
          }
        />

      </div>

      <SelectInput
        label="Select Vehicle"
        value={watch("vehicle_id")}
        options={vehicleOptions}
        onChange={(value) =>
          setValue("vehicle_id", value, { shouldValidate: true })
        }
        error={errors.vehicle_id?.message}
      />

      <div className="grid lg:grid-cols-2 gap-4">

        <SelectInput
          label="Status"
          value={watch("status")}
          options={[
            { value: "upcoming", label: "Upcoming" },
            { value: "overdue", label: "Overdue" },
            { value: "snoozed", label: "Snoozed" },
            { value: "completed", label: "Completed" },
          ]}
          onChange={(value) =>
            setValue("status", value, { shouldValidate: true })
          }
          error={errors.status?.message}
        />

        <SelectInput
          label="Priority"
          value={watch("priority")}
          options={[
            { value: "low", label: "Low" },
            { value: "medium", label: "Medium" },
            { value: "high", label: "High" },
          ]}
          onChange={(value) =>
            setValue("priority", value, { shouldValidate: true })
          }
          error={errors.priority?.message}
        />

      </div>

      <SelectInput
        label="Assignee"
        value={watch("assigned_to")}
        options={assignOptions}
        onChange={(value) =>
          setValue("assigned_to", value, { shouldValidate: true })
        }
        error={errors.assigned_to?.message}
      />

      {/* Fixed Checkbox */}
      <div className="flex items-center gap-2">
        <Checkbox
          checked={watch("reminder_type") === "renewal"}
          onCheckedChange={(checked) =>
            setValue("reminder_type", checked ? "renewal" : "")
          }
        />
        <span className="text-sm text-gray-700">Reminder</span>
      </div>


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
    </form>
  );
}