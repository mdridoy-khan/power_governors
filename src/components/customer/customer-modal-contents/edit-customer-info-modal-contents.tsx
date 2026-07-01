import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchableMultiSelect from "@/components/ui/multi-select-input";
import SelectInput from "@/components/ui/select-input";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import { Checkbox } from "@/components/ui/checkbox";

interface EditCustomerFormData {
  fname: string;
  lname: string;
  mobile: string;
  email?: string;
  customer_type: "individual" | "company";
  company_name?: string;
  country?: string;
  city?: string;
  tags: string[];
  send_portal:number
}

interface EditCustomerInfoModalContentsProps {
  handleClose: () => void;
  editId?: number;  
  refetch: () => void;   
}

export default function EditCustomerInfoModalContents({
  handleClose,
  editId,
  refetch,
}: EditCustomerInfoModalContentsProps) {
  const axios = useAuthAxios();
  const isEditMode = !!editId;
  const [loadingCustomer, setLoadingCustomer] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditCustomerFormData>({
    defaultValues: {
      fname: "",
      lname: "",
      mobile: "",
      email: "",
      customer_type: "individual",
      company_name: "",
      country: "",
      city: "",
      send_portal: 0,
      tags: [],
    },
  });

  // ─── Fetch customer data if editing
  useEffect(() => {
    if (!isEditMode) {
      reset(); 
      return;
    }

    const fetchCustomer = async () => {
      setLoadingCustomer(true);
      try {
        const res = await axios.get(`/customers/${editId}`);
        const customer = res.data?.data || res.data;

        if (customer) {
          setValue("fname", customer.fname || "");
          setValue("lname", customer.lname || "");
          setValue("mobile", customer.mobile || "");
          setValue("email", customer.email || "");
          setValue("customer_type", customer.customer_type || "individual");
          setValue("company_name", customer.company_name || "");
          setValue("country", customer.country || "");
          setValue("city", customer.city || "");
          setValue("tags", customer.tags || []);
        }
      } catch (err) {
        console.error(err);
        toast("Failed to load customer data", errorConfig);
      } finally {
        setLoadingCustomer(false);
      }
    };

    fetchCustomer();
  }, [editId, isEditMode, axios, setValue, reset]);

  // ─── Submit (update customer)
  const onSubmit = async (data: EditCustomerFormData) => {
    if (!editId) return;

    try {
      await axios.post(`/customers/${editId}`, data);
      toast("Customer updated successfully!", successConfig);
      handleClose();
      refetch();
    } catch (err) {
      console.error(err);
      toast("Failed to update customer", errorConfig);
    }
  };

  if (isEditMode && loadingCustomer) {
    return <div className="py-10 text-center">Loading customer data...</div>;
  }

  const TAG_OPTIONS = [
    { value: "new", label: "New" },
    { value: "active", label: "Active" },
    { value: "pending", label: "Pending" },
    { value: "vip", label: "VIP" },
    { value: "fleet", label: "Fleet" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">{isEditMode ? "Edit Customer" : "Add Customer"}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid lg:grid-cols-2 gap-4">
          <Input
            label="First Name"
            placeholder="Enter first name"
            {...register("fname", { required: "First name required" })}
            error={errors.fname?.message}
          />
          <Input
            label="Last Name"
            placeholder="Enter last name"
            {...register("lname", { required: "Last name required" })}
            error={errors.lname?.message}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <Input
            label="Mobile No."
            placeholder="Enter mobile number"
            {...register("mobile", { required: "Mobile number required" })}
            error={errors.mobile?.message}
          />
          <Input
            label="Email (optional)"
            placeholder="Enter email"
            {...register("email")}
            error={errors.email?.message}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <SelectInput
            label="Customer Type"
            options={[
              { value: "individual", label: "Individual" },
              { value: "company", label: "Company" },
            ]}
            value={watch("customer_type")}
            onChange={(val) => setValue("customer_type", val as "individual" | "company")}
          />
          <Input
            label="Company Name (optional)"
            placeholder="Enter company name"
            {...register("company_name")}
            error={errors.company_name?.message}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <Input
            label="Country (optional)"
            placeholder="Enter country"
            {...register("country")}
            error={errors.country?.message}
          />
          <Input
            label="City (optional)"
            placeholder="Enter city"
            {...register("city")}
            error={errors.city?.message}
          />
        </div>

        <SearchableMultiSelect
          label="Tags"
          options={TAG_OPTIONS}
          value={watch("tags")}
          onChange={(val) => setValue("tags", val)}
        />

        {/* send_portal */}
        <div className="flex items-center gap-2">
            <Checkbox
                checked={watch("send_portal") === 1}
                onCheckedChange={(val) => setValue("send_portal", val ? 1 : 0)}
            />
            <span className="text-sm text-muted-foreground">
                Send portal credentials to Customer
            </span>
        </div>

        <div className="flex justify-end gap-3 pt-3">
          <Button variant="outline" onClick={handleClose} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </form>
    </div>
  );
}



// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import SearchableMultiSelect from "@/components/ui/multi-select-input";
// import SelectInput from "@/components/ui/select-input";

// export default function EditCustomerInfoModalContents({ handleClose }: { handleClose: any }) {
//     return (
//         <div className="space-y-3">
//             <div className="grid lg:grid-cols-2 gap-4">
//                 <Input placeholder="Enter your first name" className="w-full" label="First Name" required />
//                 <Input placeholder="Enter your last name" className="w-full" label="Last Name" required />
//             </div>
//             <div className="grid lg:grid-cols-2 gap-4">
//                 <Input placeholder="Enter your mobile number" className="w-full" label="Mobile No." required />
//                 <Input placeholder="Enter your email" className="w-full" label="Email (optional)" />
//             </div>
//             <div className="grid lg:grid-cols-2 gap-4">
//                 <SelectInput
//                     label="Customer Type"
//                     required
//                     options={[
//                         { value: "individual", label: "Individual" },
//                         { value: "company", label: "Company" },
//                     ]}
//                 />
//                 <Input
//                     placeholder="Enter your company name"
//                     className="w-full"
//                     label="Company Name (optional)"
//                 />
//             </div>
//             <div className="grid lg:grid-cols-2 gap-4">
//                 <Input
//                     placeholder="Enter your country"
//                     className="w-full"
//                     label="Country (optional)"
//                 />
//                 <Input
//                     placeholder="Enter your city"
//                     className="w-full"
//                     label="City (optional)"
//                 />
//             </div>
//             <SearchableMultiSelect
//                 label="Tags"
//                 required
//                 options={[
//                     { value: "new", label: "New" },
//                     { value: "active", label: "Active" },
//                     { value: "pending", label: "Pending" },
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
