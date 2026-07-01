// import { Button } from "@/components/ui/button";
// import { DatePicker } from "@/components/ui/date-picker";
// import { Input } from "@/components/ui/input";
// import SelectInput from "@/components/ui/select-input";
// import { Textarea } from "@/components/ui/textarea";

// export default function CreateTaskModalContents({ handleClose }: { handleClose: any }) {
//   return (
//     <div className="space-y-3">
//       <Input placeholder="Enter your title" className="w-full" label="Title" required />
//       <Textarea placeholder="Enter your description" className="w-full" label="Description" required />
//       <div className="grid lg:grid-cols-2 gap-4">
//         <DatePicker label="Start Date" required />
//         <DatePicker label="Due Date" required />
//       </div>
//       <SelectInput
//         label="Select Vehicle"
//         required
//         options={[
//           { value: "1", label: "Toyota Prius" },
//           { value: "2", label: "Honda Civic" },
//           { value: "3", label: "Ford Focus" },
//           { value: "4", label: "BMW X5" },
//           { value: "5", label: "Audi A4" },
//         ]}
//       />

//       <div className="grid lg:grid-cols-2 gap-4">
//         <SelectInput
//           label="Status"
//           required
//           options={[
//             { value: "active", label: "Active" },
//             { value: "paused", label: "Paused" },
//             { value: "completed", label: "Completed" },
//           ]}
//         />
//         <SelectInput
//           label="Priority"
//           required
//           options={[
//             { value: "low", label: "Low" },
//             { value: "medium", label: "Medium" },
//             { value: "high", label: "High" },
//           ]}
//         />
//       </div>

//       <SelectInput
//         label="Assignee"
//         required
//         options={[
//           { value: "1", label: "Dohn Doe" },
//           { value: "2", label: "Michael John" },
//           { value: "3", label: "Brian John" },
//         ]}
//       />

//       <div className="flex justify-end gap-3 pt-3">
//         <Button
//           variant="outline"
//           className="rounded"
//           onClick={handleClose}
//         >
//           Cancel
//         </Button>
//         <Button
//           onClick={handleClose}
//           className="bg-primary hover:bg-primary rounded">
//           Save
//         </Button>
//       </div>

//     </div>
//   )
// }


import ModalButtons from "@/components/shared/modal-buttons";
import FieldItem from "@/components/shared/view-modal/field-item";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Textarea } from "@/components/ui/textarea";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Task } from "@/types/tasks";
import type { Member } from "@/types/team";
import type { Vehicle } from "@/types/vehicle";
import { formatDate } from "@/utils/date";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function ViewTaskModalContents({
    id,
}: {
    id: number | undefined;
}) {

    const [data, setData] = useState<Task | undefined>(undefined);

    const [members, setMembers] = useState<Member[]>([]);
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);

    const axios = useAuthAxios();

    /*
    -----------------------------
    LOAD TASK WHEN EDITING
    -----------------------------
    */

    useEffect(() => {
        if (!id) return;

        axios
            .get(`/tasks/${id}`)
            .then((res) => {
                const task = res.data?.data;

                setData(task);
            })
            .catch(() => {
                toast("Failed to load task", errorConfig);
            });

    }, [id, axios,]);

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

    console.log(data)
    return (
        <div className="space-y-3">
            <FieldItem label="Title" value={data?.title} />
            <FieldItem label="Description" value={data?.description} />
            <div className="grid lg:grid-cols-2 gap-4">
                <FieldItem label="Start Date" value={formatDate(data?.start_date)} />
                <FieldItem label="Due Date" value={formatDate(data?.end_date)} />
            </div>
            <FieldItem label="Select Vehicle" value={data?.vehicle?.make} />

            <div className="grid lg:grid-cols-2 gap-4">
                <FieldItem label="Priority" value={data?.priority} />
                <FieldItem label="Status" value={data?.status} />
            </div>
            <FieldItem label="Assignee" value={data?.assigned?.name} />
        </div>
    );
}