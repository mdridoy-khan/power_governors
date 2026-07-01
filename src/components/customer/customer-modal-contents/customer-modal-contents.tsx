import ModalHeading from "@/components/shared/modal-heading";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import SearchableMultiSelect from "@/components/ui/multi-select-input";
import SelectInput from "@/components/ui/select-input";
import { useMemo, useState } from "react";
import { IoCheckmarkSharp } from "react-icons/io5";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";

interface VehicleFormData {
  make: string;
  model: string;
  number_plate: string;
  chassis_number: string;
}

interface FormValues {
  fname: string;
  lname: string;
  mobile: string;
  email?: string;
  customer_type: string;
  tags: string[];
  send_portal: boolean;
  vehicles: VehicleFormData[];
}

interface Props {
  handleClose: () => void;
}

export default function CreateCustomerModalContents({ handleClose }: Props) {
  const axiosAuth = useAuthAxios();

  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      send_portal: true,
      vehicles: [],
      tags: [],
      customer_type: "regular",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "vehicles",
  });

  const [currentVehicle, setCurrentVehicle] = useState<VehicleFormData>({
    make: "",
    model: "",
    number_plate: "",
    chassis_number: "",
  });

  const modelByMake: Record<string, string[]> = {
    Toyota: ["Corolla", "Camry", "Prius", "RAV4", "Hilux"],
    Honda: ["Civic", "Accord", "CR-V", "City", "HR-V"],
    Ford: ["F-150", "Mustang", "Explorer", "Focus", "Ranger"],
    BMW: ["3 Series", "5 Series", "X5", "X3", "7 Series"],
    Audi: ["A4", "A6", "Q5", "Q7", "A3"],
  };

  const availableModels = useMemo(() => {
    if (!currentVehicle.make) return [];
    return (modelByMake[currentVehicle.make] || []).map((m) => ({
      value: m,
      label: m,
    }));
  }, [currentVehicle]);

  const canAdd = Boolean(
    currentVehicle.number_plate.trim() &&
      currentVehicle.make &&
      currentVehicle.model &&
      currentVehicle.chassis_number.trim()
  );

  const handleAddVehicle = () => {
    if (!canAdd) return;

    append({
      make: currentVehicle.make,
      model: currentVehicle.model,
      number_plate: currentVehicle.number_plate,
      chassis_number: currentVehicle.chassis_number,
    });

    setCurrentVehicle({
      make: "",
      model: "",
      number_plate: "",
      chassis_number: "",
    });
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const payload = {
        fname: data.fname.trim(),
        lname: data.lname.trim(),
        mobile: data.mobile.trim(),
        email: data.email?.trim(),
        customer_type: data.customer_type,
        tags: data.tags ?? [],
        send_portal: data.send_portal ? 1 : 0,
        vehicles: (data.vehicles ?? []).map(
          ({ make, model, number_plate, chassis_number }) => ({
            make,
            model,
            number_plate,
            chassis_number,
          })
        ),
      };

      console.log("Payload:", payload);

      await axiosAuth.post("/customers", payload);

      toast.success("Customer created successfully");
      handleClose();
    } catch (err: any) {
      console.error(err?.response?.data);
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };

  // ⭐ CHANGED: moved tags options to constant
  const TAG_OPTIONS = [
    { value: "new", label: "New" },
    { value: "active", label: "Active" },
    { value: "pending", label: "Pending" },
    { value: "vip", label: "VIP" },
    { value: "fleet", label: "Fleet" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="space-y-4">
        <ModalHeading text="Customer Details" />

        <div className="grid lg:grid-cols-2 gap-4">
          <Input
            placeholder="Enter your first name"
            label="First Name"
            required
            {...register("fname")}
          />
          <Input
            placeholder="Enter your last name"
            label="Last Name"
            required
            {...register("lname")}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <Input
            placeholder="Enter your mobile number"
            label="Mobile No."
            required
            {...register("mobile")}
          />
          <Input
            placeholder="Enter your email"
            label="Email (optional)"
            {...register("email")}
          />
        </div>

        <Controller
          name="customer_type"
          control={control}
          render={({ field }) => (
            <SelectInput
              label="Customer Type"
              options={[
                { value: "regular", label: "Regular" },
                { value: "individual", label: "Individual" },
                { value: "company", label: "Company" },
              ]}
              {...field}
            />
          )}
        />

        {/* TAGS */}
        <Controller
          name="tags"
          control={control}
          render={({ field }) => (
            <SearchableMultiSelect
              label="Tags"
              options={TAG_OPTIONS}
              value={field.value || []}
              onChange={field.onChange} 
            />
          )}
        />

        <Controller
          name="send_portal"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={field.value}
                onCheckedChange={(val) => field.onChange(Boolean(val))}
              />
              <span className="text-sm text-muted-foreground">
                Send portal credentials to Customer
              </span>
            </div>
          )}
        />
      </div>

      {/* Vehicle Section */}

      <div className="space-y-4">
        <ModalHeading text="Car Details" />

        <div className="flex flex-wrap gap-3 items-end">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
            <Input
              value={currentVehicle.number_plate}
              label="Number Plate"
              placeholder="Enter number plate"
              onChange={(e) =>
                setCurrentVehicle((prev) => ({
                  ...prev,
                  number_plate: e.target.value,
                }))
              }
            />

            <SelectInput
              value={currentVehicle.make}
              label="Make"
              options={[
                { value: "Toyota", label: "Toyota" },
                { value: "Honda", label: "Honda" },
                { value: "Ford", label: "Ford" },
                { value: "BMW", label: "BMW" },
                { value: "Audi", label: "Audi" },
              ]}
              onChange={(value) =>
                setCurrentVehicle((prev) => ({
                  ...prev,
                  make: value as string,
                  model: "",
                }))
              }
            />

            <SelectInput
              value={currentVehicle.model}
              label="Model"
              disabled={!currentVehicle.make}
              options={availableModels}
              onChange={(value) =>
                setCurrentVehicle((prev) => ({
                  ...prev,
                  model: value as string,
                }))
              }
            />

            <Input
              value={currentVehicle.chassis_number}
              label="Chassis Number"
              placeholder="Enter chassis number"
              onChange={(e) =>
                setCurrentVehicle((prev) => ({
                  ...prev,
                  chassis_number: e.target.value,
                }))
              }
            />
          </div>

          <Button
            type="button"
            onClick={handleAddVehicle}
            disabled={!canAdd}
            className="bg-green-600 hover:bg-green-700 text-white rounded-full p-3 h-11 w-11"
          >
            <IoCheckmarkSharp />
          </Button>
        </div>

        {fields.length > 0 && (
          <div className="space-y-3">
            <h6 className="text-lg font-semibold">
              Added Vehicles ({fields.length})
            </h6>

            {fields.map((field, index) => (
              <div
                key={field.id}
                className="grid grid-cols-[2fr_1fr_1fr_2fr_auto] gap-4 items-center border border-primary/30 py-3 px-4 rounded-md"
              >
                <div>
                  <span className="font-medium">Number Plate:</span>{" "}
                  {field.number_plate}
                </div>
                <div>
                  <span className="font-medium">Make:</span> {field.make}
                </div>
                <div>
                  <span className="font-medium">Model:</span> {field.model}
                </div>
                <div>
                  <span className="font-medium">Chassis:</span>{" "}
                  {field.chassis_number}
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  onClick={() => remove(index)}
                >
                  <RiDeleteBin6Line />
                </Button>
              </div>
            ))}
          </div>
        )}

        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground italic">
            No vehicles added yet
          </p>
        )}
      </div>

      <div className="flex justify-end gap-4 pt-6">
        <Button type="button" variant="outline" onClick={handleClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </Button>
      </div>
    </form>
  );
}

// import ModalHeading from "@/components/shared/modal-heading";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Input } from "@/components/ui/input";
// import SearchableMultiSelect from "@/components/ui/multi-select-input";
// import SelectInput from "@/components/ui/select-input";
// import type { Vehicle } from "@/types/vehicle";
// import { useState } from "react";
// import { IoCheckmarkSharp } from "react-icons/io5";
// import { RiDeleteBin6Line } from "react-icons/ri";

// export default function CreateCustomerModalContents({ handleClose }: { handleClose: any }) {
//     const [vehicles, setVehicles] = useState<Vehicle[]>([]);
//     const [currentVehicle, setCurrentVehicle] = useState<Vehicle>({
//         id: -1,
//         make: "",
//         model: "",
//         chassisNumber: "",
//         numberPlate: "",
//     });

//     const handleAddVehicle = () => {
//         setVehicles((prev) => [...prev, {
//             ...currentVehicle,
//             id: prev.length + 1
//         }]);
//         setCurrentVehicle({
//             id: -1,
//             make: "",
//             model: "",
//             chassisNumber: "",
//             numberPlate: "",
//         });
//     };
//     return (
//         <div>
//             <div className="space-y-3">
//                 <ModalHeading text="Customer Details" />
//                 <div className="grid lg:grid-cols-2 gap-4">
//                     <Input placeholder="Enter your first name" className="w-full" label="First Name" required />
//                     <Input placeholder="Enter your last name" className="w-full" label="Last Name" required />
//                 </div>
//                 <div className="grid lg:grid-cols-2 gap-4">
//                     <Input placeholder="Enter your mobile number" className="w-full" label="Mobile No." required />
//                     <Input placeholder="Enter your email" className="w-full" label="Email (optional)" />
//                 </div>
//                 <SelectInput
//                     label="Customer Type"
//                     required
//                     options={[
//                         { value: "individual", label: "Individual" },
//                         { value: "company", label: "Company" },
//                     ]}
//                 />
//                 <SearchableMultiSelect
//                     label="Tags"
//                     required
//                     options={[
//                         { value: "new", label: "New" },
//                         { value: "active", label: "Active" },
//                         { value: "pending", label: "Pending" },
//                     ]}
//                 />
//                 <div className="flex items-center gap-1">
//                     <Checkbox />
//                     <span className="text-sm text-muted-foreground">
//                         Send portal credentials to Customer. Email will be required
//                     </span>
//                 </div>
//             </div>
//             <div className="space-y-3 mt-10">
//                 <ModalHeading text="Car Details" />
//                 <div className="flex gap-2 items-center">
//                     <div className="grid grid-cols-4 gap-2">
//                         <Input
//                             value={currentVehicle?.numberPlate}
//                             placeholder="Enter number plate" className="w-full" label="Number Plate" required onChange={(e) => setCurrentVehicle((prev) => ({
//                                 ...prev,
//                                 numberPlate: e.target.value
//                             }))} />
//                         <SelectInput
//                             value={currentVehicle?.make}
//                             label="Make"
//                             required
//                             options={[
//                                 { value: "Toyota", label: "Toyota" },
//                                 { value: "Honda", label: "Honda" },
//                                 { value: "Ford", label: "Ford" },
//                                 { value: "BMW", label: "BMW" },
//                                 { value: "Audi", label: "Audi" },
//                             ]}
//                             onChange={(value) => setCurrentVehicle((prev) => ({
//                                 ...prev,
//                                 make: value
//                             }))}
//                         />
//                         <SelectInput
//                             value={currentVehicle?.model}
//                             onChange={(value) => setCurrentVehicle((prev) => ({
//                                 ...prev,
//                                 model: value
//                             }))}
//                             label="Model"
//                             required
//                             options={[
//                                 { value: "Prius", label: "Prius" },
//                                 { value: "Accord", label: "Accord" },
//                                 { value: "Camry", label: "Camry" },
//                                 { value: "Corolla", label: "Corolla" },
//                                 { value: "Civic", label: "Civic" },
//                             ]}
//                         />
//                         <Input
//                             value={currentVehicle?.chassisNumber}
//                             placeholder="Enter Chassis Number" className="w-full" label="Chassis Number" required onChange={(e) => setCurrentVehicle((prev) => ({
//                                 ...prev,
//                                 chassisNumber: e.target.value
//                             }))} />
//                     </div>
//                     <button
//                         className="bg-green-500 text-white rounded-full p-2 hover:bg-green-500/90 transition-all mt-7 disabled:bg-slate-300 cursor-pointer disabled:cursor-default"
//                         disabled={!currentVehicle?.numberPlate || !currentVehicle?.make || !currentVehicle?.model || !currentVehicle?.chassisNumber}
//                         onClick={handleAddVehicle}
//                     >
//                         <IoCheckmarkSharp className="h-4 w-4" />
//                     </button>
//                 </div>
//                 {
//                     vehicles.length > 0 &&
//                     <>
//                         <h6 className="text-xl font-semibold mt-6">Vehicles</h6>
//                         {
//                             vehicles.map((vehicle) => (
//                                 <div className="grid grid-cols-[30%_20%_26%_20%_4%] items-center border border-primary py-1.5 px-4 rounded-sm">
//                                     <p className="text-primary font-semibold">Number Plate: <span className="text-muted-foreground font-normal">{vehicle.numberPlate}</span></p>
//                                     <p className="text-primary font-semibold">Make: <span className="text-muted-foreground font-normal">{vehicle.make}</span></p>
//                                     <p className="text-primary font-semibold">Model: <span className="text-muted-foreground font-normal">{vehicle.model}</span></p>
//                                     <p className="text-primary font-semibold">Chassis Number: <span className="text-muted-foreground font-normal">{vehicle.chassisNumber}</span></p>
//                                     <button className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-all disabled:bg-slate-300 cursor-pointer disabled:cursor-default w-fit"
//                                         onClick={() => setVehicles((prev) => prev.filter((v) => v.id !== vehicle.id))}
//                                     >
//                                         <RiDeleteBin6Line className="h-4 w-4" />
//                                     </button>
//                                 </div>
//                             ))
//                         }
//                     </>
//                 }
//             </div>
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
