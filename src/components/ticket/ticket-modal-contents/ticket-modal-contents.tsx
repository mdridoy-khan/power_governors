import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import SearchableSelect from "@/components/ui/searchable-select-input";
import SelectInput from "@/components/ui/select-input";
import { Textarea } from "@/components/ui/textarea";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import { useEffect, useState } from "react";

interface TicketFormData {
  assigned_to: number;
  customer_id: number;
  type: string;
  priority: string;
  issue: string;
  notes: string;
}

interface CustomerOption {
  value: string;
  label: string;
}

interface UserOption {
  value: string;
  label: string;
}

interface CreateTicketModalContentsProps {
  handleClose: () => void;
  editId?: number;               
  refetch: () => void;           
}

export default function CreateTicketModalContents({
  handleClose,
  editId,
  refetch,
}: CreateTicketModalContentsProps) {
  const axios = useAuthAxios();
  const isEditMode = !!editId;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormData>({
    defaultValues: {
      assigned_to: undefined,
      customer_id: undefined,
      type: "",
      priority: "",
      issue: "",
      notes: "",
    },
  });

  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [loadingTicket, setLoadingTicket] = useState(false);

  console.log("refetch", refetch)

  // ─── Fetch dropdown options 
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [custRes, userRes] = await Promise.all([
          axios.get("/customers"),
          axios.get("/all-users"),
        ]);

        // Customers
        const custData = custRes.data?.data?.data || [];
        setCustomers(
          custData.map((c: any) => ({
            value: c.id.toString(),
            label: `${c.fname} ${c.lname}`,
          }))
        );

        // Users (assignees)
        const userData = userRes.data?.data || [];
        setUsers(
          userData.map((u: any) => ({
            value: u.id.toString(),
            label: u.name,
          }))
        );
      } catch {
        toast("Failed to load options", errorConfig);
      }
    };

    fetchOptions();
  }, [axios]);

  // If edit mode → fetch existing ticket data and pre-fill form 
  useEffect(() => {
    if (!isEditMode) {
      reset(); 
      return;
    }

    const fetchTicket = async () => {
      setLoadingTicket(true);
      try {
        const res = await axios.get(`/tickets/edit/${editId}`);
        const ticket = res.data?.data || res.data; 

        if (ticket) {
          setValue("customer_id", ticket.customer_id || ticket.customer?.id);
          setValue("assigned_to", ticket.assigned_to);
          setValue("type", ticket.type);
          setValue("priority", ticket.priority);
          setValue("issue", ticket.issue);
          setValue("notes", ticket.notes);
        }
      } catch (err) {
        console.error(err);
        toast("Failed to load ticket data", errorConfig);
      } finally {
        setLoadingTicket(false);
      }
    };

    fetchTicket();
  }, [editId, isEditMode, axios, setValue, reset]);

  // ─── Form Submit (Create OR Update) ───
  const onSubmit = async (data: TicketFormData) => {
    try {
      if (isEditMode) {
        // UPDATE
        await axios.post(`/tickets/${editId}`, data); 
        toast("Ticket updated successfully!", successConfig);
      } else {
        // CREATE
        await axios.post("/tickets", data);
        toast("Ticket created successfully!", successConfig);
      }

      handleClose();
      refetch();
    } catch (err) {
      console.error(err);
      toast(
        isEditMode ? "Error updating ticket!" : "Error creating ticket!",
        errorConfig
      );
    }
  };

  const title = isEditMode ? "Edit Ticket" : "Create New Ticket";

  if (isEditMode && loadingTicket) {
    return <div className="py-10 text-center">Loading ticket data...</div>;
  }

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold">{title}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Client */}
        <SearchableSelect
          label="Select Client"
          value={watch("customer_id")?.toString()}
          options={customers}
          onChange={(value: string) =>
            setValue("customer_id", Number(value), { shouldValidate: true })
          }
          error={errors.customer_id?.message}
          required
        />

        {/* Type */}
        <SelectInput
          label="Select Type"
          value={watch("type")}
          options={[
            { value: "Renewal", label: "Renewal" },
            { value: "Certificate", label: "Certificate" },
            { value: "Payment", label: "Payment" },
            { value: "Installation", label: "Installation" },
            { value: "Technical", label: "Technical" },
            { value: "Dealer", label: "Dealer" },
          ]}
          onChange={(value) => setValue("type", value, { shouldValidate: true })}
          error={errors.type?.message}
          required
        />

        {/* Priority */}
        <SelectInput
          label="Priority"
          value={watch("priority")}
          options={[
            { value: "Low", label: "Low" },
            { value: "Medium", label: "Medium" },
            { value: "High", label: "High" },
          ]}
          onChange={(value) =>
            setValue("priority", value, { shouldValidate: true })
          }
          error={errors.priority?.message}
          required
        />

        {/* Issue */}
        <Textarea
          {...register("issue", { required: "Issue is required" })}
          placeholder="Enter the main issue..."
          label="Issue"
          error={errors.issue?.message}
          required
        />

        {/* Notes */}
        <Textarea
          {...register("notes", { required: "Notes are required" })}
          placeholder="Additional notes..."
          label="Notes"
          error={errors.notes?.message}
          required
        />

        {/* Assigned To */}
        <SearchableSelect
          label="Assigned to"
          value={watch("assigned_to")?.toString()}
          options={users}
          onChange={(value: string) =>
            setValue("assigned_to", Number(value), { shouldValidate: true })
          }
          error={errors.assigned_to?.message}
          required
        />

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary hover:bg-primary/90"
          >
            {isSubmitting ? "Saving..." : isEditMode ? "Update Ticket" : "Create Ticket"}
          </Button>
        </div>
      </form>
    </div>
  );
}




// import { useForm } from "react-hook-form";
// import { Button } from "@/components/ui/button";
// import SearchableSelect from "@/components/ui/searchable-select-input";
// import SelectInput from "@/components/ui/select-input";
// import { Textarea } from "@/components/ui/textarea";
// import useAuthAxios from "@/hooks/useAuthAxios";
// import { toast } from "react-toastify";
// import { errorConfig, successConfig } from "@/constants/react-toastify";
// import { useEffect, useState } from "react";

// interface TicketFormData {
//   assigned_to: number;
//   customer_id: number;
//   type: string;
//   priority: string;
//   issue: string;
//   notes: string;
// }

// interface CustomerOption {
//   value: string;
//   label: string;
// }

// interface UserOption {
//   value: string;
//   label: string;
// }

// export default function CreateTicketModalContents({
//   handleClose,
//   refetch,
// }: {
//   handleClose: () => void;
//   refetch: () => void;
// }) {
//   const axios = useAuthAxios();

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors },
//   } = useForm<TicketFormData>();

//   /*
//   -----------------------------
//   SUBMIT
//   -----------------------------
//   */

//   const [customers, setCustomers] = useState<CustomerOption[]>([]);
//   const [users, setUsers] = useState<UserOption[]>([]);

//   // fetch customer
//   useEffect(() => {
//     axios
//       .get("/customers")
//       .then((res) => {
//         const customerData = res.data?.data?.data || [];

//         const formattedCustomers = customerData.map((customer: any) => ({
//           value: customer.id.toString(),
//           label: `${customer.fname} ${customer.lname}`,
//         }));

//         setCustomers(formattedCustomers);
//       })
//       .catch(() => {
//         toast("Failed to load customers", errorConfig);
//       });
//   }, [axios]);

//   // fetch assign to
//   useEffect(() => {
//     axios
//       .get("/all-users")
//       .then((res) => {
//         const usersData = res.data?.data || [];

//         const formattedUsers = usersData.map((user: any) => ({
//           value: user.id.toString(),
//           label: user.name,
//         }));

//         setUsers(formattedUsers);
//       })
//       .catch(() => {
//         toast("Failed to load users", errorConfig);
//       });
//   }, [axios]);

//   // form submit
//   const onSubmit = (data: TicketFormData) => {
//     axios
//       .post("/tickets", data)
//       .then(() => {
//         toast("Ticket created successfully!", successConfig);
//         handleClose();
//         refetch();
//       })
//       .catch(() => {
//         toast("Error creating ticket!", errorConfig);
//       });
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
//       {/* Client */}
//       <SearchableSelect
//         label="Select Client"
//         value={watch("customer_id")?.toString()}
//         options={customers}
//         onChange={(value: any) =>
//           setValue("customer_id", Number(value), { shouldValidate: true })
//         }
//         error={errors.customer_id?.message}
//       />

//       {/* Type */}
//       <SelectInput
//         label="Select Type"
//         options={[
//           { value: "Renewal", label: "Renewal" },
//           { value: "Certificate", label: "Certificate" },
//           { value: "Payment", label: "Payment" },
//           { value: "Installation", label: "Installation" },
//           { value: "Technical", label: "Technical" },
//           { value: "Dealer", label: "Dealer" },
//         ]}
//         onChange={(value) => setValue("type", value, { shouldValidate: true })}
//         error={errors.type?.message}
//       />

//       {/* Priority */}
//       <SelectInput
//         label="Priority"
//         options={[
//           { value: "Low", label: "Low" },
//           { value: "Medium", label: "Medium" },
//           { value: "High", label: "High" },
//         ]}
//         onChange={(value) =>
//           setValue("priority", value, { shouldValidate: true })
//         }
//         error={errors.priority?.message}
//       />

//       {/* Issue */}
//       <Textarea
//         {...register("issue", {
//           required: "Issue is required",
//         })}
//         placeholder="Enter your issue"
//         label="Issue"
//         error={errors.issue?.message}
//       />

//       {/* Notes */}
//       <Textarea
//         {...register("notes", {
//           required: "Notes are required",
//         })}
//         placeholder="Enter your notes"
//         label="Notes"
//         error={errors.notes?.message}
//       />

//       {/* Assigned To */}
//       <SearchableSelect
//         label="Assigned to"
//         value={watch("assigned_to")?.toString()}
//         options={users}
//         onChange={(value: any) =>
//           setValue("assigned_to", Number(value), { shouldValidate: true })
//         }
//         error={errors.assigned_to?.message}
//       />

//       {/* Buttons */}
//       <div className="flex justify-end gap-3 pt-3">
//         <Button
//           type="button"
//           variant="outline"
//           className="rounded"
//           onClick={handleClose}
//         >
//           Cancel
//         </Button>

//         <Button type="submit" className="bg-primary hover:bg-primary rounded">
//           Save
//         </Button>
//       </div>
//     </form>
//   );
// }

// import { Button } from "@/components/ui/button";
// import SearchableSelect from "@/components/ui/searchable-select-input";
// import SelectInput from "@/components/ui/select-input";
// import { Textarea } from "@/components/ui/textarea";

// export default function CreateTicketModalContents({ handleClose, refetch }: { handleClose: () => void; refetch: () => void; }) {
//     return (
//         <div className="space-y-3">
//             <SearchableSelect
//                 label="Select Client"
//                 options={[
//                     { value: "1", label: "Dohn Doe" },
//                     { value: "2", label: "Michael John" },
//                     { value: "3", label: "Brian John" },
//                 ]}
//             />
//             <SelectInput
//                 label="Select Type"
//                 required
//                 options={[
//                     { value: "1", label: "Renewal" },
//                     { value: "2", label: "Certificate" },
//                     { value: "3", label: "Payment" },
//                     { value: "4", label: "Installation" },
//                     { value: "5", label: "Technical" },
//                     { value: "6", label: "Dealer" },
//                 ]}
//             />
//             <SelectInput
//                 label="Priority"
//                 required
//                 options={[
//                     { value: "low", label: "Low" },
//                     { value: "medium", label: "Medium" },
//                     { value: "high", label: "High" },
//                 ]}
//             />
//             <Textarea placeholder="Enter your issue" className="w-full" label="Issue" required />
//             <Textarea placeholder="Enter your notes" className="w-full" label="Notes" required />
//             <SearchableSelect
//                 label="Assigned to"
//                 options={[
//                     { value: "1", label: "Dohn Doe" },
//                     { value: "2", label: "Michael John" },
//                     { value: "3", label: "Brian John" },
//                 ]}
//             />
//             <div className="flex justify-end gap-3 pt-3">
//                 <Button
//                     variant="outline"
//                     className="rounded"
//                     onClick={() => handleClose()}
//                 >
//                     Cancel
//                 </Button>
//                 <Button
//                     onClick={handleClose}
//                     className="bg-primary hover:bg-primary rounded">
//                     Save
//                 </Button>
//             </div>

//         </div>
//     )
// }
