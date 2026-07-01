
import ModalButtons from "@/components/shared/modal-buttons";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Textarea } from "@/components/ui/textarea";

type TaskReminderViewModalContentsProps = {
    handleClose: () => void
}
export default function TaskReminderViewModalContents({ handleClose }: TaskReminderViewModalContentsProps) {
    return (
        <div className="space-y-3">
            <Input placeholder="Enter your title" className="w-full" label="Title" required />
            <Textarea placeholder="Enter your description" className="w-full" label="Description" required />
            <div className="grid lg:grid-cols-2 gap-4">
                <DatePicker label="Start Date" required />
                <DatePicker label="Due Date" required />
            </div>
            <SelectInput
                label="Select Vehicle"
                required
                options={[
                    { value: "1", label: "Toyota Prius" },
                    { value: "2", label: "Honda Civic" },
                    { value: "3", label: "Ford Focus" },
                    { value: "4", label: "BMW X5" },
                    { value: "5", label: "Audi A4" },
                ]}
            />

            <div className="grid lg:grid-cols-2 gap-4">
                <SelectInput
                    label="Status"
                    required
                    options={[
                        { value: "active", label: "Active" },
                        { value: "paused", label: "Paused" },
                        { value: "completed", label: "Completed" },
                    ]}
                />
                <SelectInput
                    label="Priority"
                    required
                    options={[
                        { value: "low", label: "Low" },
                        { value: "medium", label: "Medium" },
                        { value: "high", label: "High" },
                    ]}
                />
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
                <SelectInput
                    label="Reminder Type "
                    required
                    options={[
                        { value: "general", label: "General" },
                        { value: "service", label: "Service" },
                        { value: "renewal", label: "Renewal" },
                    ]}
                />
                <SelectInput
                    label="Renewal Type"
                    required
                    options={[
                        { value: "speed_governor", label: "Speed Governor" },
                        { value: "insurance", label: "Insurance" },
                        { value: "inspection", label: "Inspection" },
                        { value: "drivers_license", label: "Drivers License" },
                    ]}
                />
            </div>

            <ModalButtons
                buttons={[
                    {
                        label: "Cancel",
                        variant: "outline",
                        onClick: handleClose,
                    },
                    {
                        label: "Save",
                        type: "submit",
                        className: "bg-primary hover:bg-primary",
                        loading: false,
                        disabled: false,
                    },
                ]}
            />

        </div>
    )
}
