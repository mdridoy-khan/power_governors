import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import useAuthAxios from "@/hooks/useAuthAxios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { successConfig, errorConfig } from "@/constants/react-toastify";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const vehicleSchema = z.object({
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  numberPlate: z.string().min(1, "Number plate is required"),
  chassisNumber: z.string().min(1, "Chassis number is required"),

  yearOfManufacture: z.number().optional(),
  engineSize: z.number().optional(),
});

type VehicleFormData = z.infer<typeof vehicleSchema>;

export default function VehicleModalContents({
  handleClose,
  addId,
  refetch,
}: {
  handleClose: () => void;
  addId?: number;
  refetch: () => void;
}) {
  const axios = useAuthAxios();
  const [loading, setLoading] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      make: "",
      model: "",
      numberPlate: "",
      chassisNumber: "",
      yearOfManufacture: undefined,
      engineSize: undefined,
    },
  });

  // Fetch existing vehicle data if editing
  useEffect(() => {
    if (!addId) return;

    const fetchVehicle = async () => {
      try {
        const response = await axios.get(`/customers/vehicle/${addId}`);
        const vehicle = response.data.data;

        setValue("make", vehicle.make || "");
        setValue("model", vehicle.model || "");
        setValue("numberPlate", vehicle.number_plate || "");
        setValue("chassisNumber", vehicle.chassis_number || "");
        setValue("yearOfManufacture", vehicle.year_of_manufacture || undefined);
        setValue("engineSize", vehicle.engine_size || undefined);
      } catch (error) {
        console.error("Failed to fetch vehicle", error);
      }
    };

    fetchVehicle();
  }, [addId, axios, setValue]);

  const onSubmit = async (data: VehicleFormData) => {
    if (!addId) return;

    try {
      setLoading(true);

      const payload = {
        make: data.make,
        model: data.model,
        number_plate: data.numberPlate,
        chassis_number: data.chassisNumber, 
        year_of_manufacture: data.yearOfManufacture,
        engine_size: data.engineSize,
      };

        await axios.post(`/customers/store-vehicle/${addId}`, payload);
        toast.success("Vehicle added successfully", successConfig);
     
      // if (data.numberPlate || data.make || data.model) {
      //   await axios.post(`/customers/vehicle/${addId}`, payload);
      //   toast.success("Vehicle updated successfully", successConfig);

      // } else {
      //   await axios.post(`/customers/store-vehicle/${addId}`, payload);
      //   toast.success("Vehicle added successfully", successConfig);
  
      // }

      handleClose();
      refetch();
    } catch (error) {
      toast.error("Failed to save vehicle", errorConfig);
      console.error(error);
      // window.location.reload();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <Input
            {...register("numberPlate")}
            placeholder="Enter number plate"
            className="w-full"
            label="Number Plate"
            required
          />
          {errors.numberPlate && (
            <p className="text-red-500 text-sm">{errors.numberPlate.message}</p>
          )}
        </div>

        <div>
          <Controller
            name="make"
            control={control}
            render={({ field }) => (
              <SelectInput
                value={field.value}
                label="Make"
                required
                options={[
                  { value: "Toyota", label: "Toyota" },
                  { value: "Honda", label: "Honda" },
                  { value: "Ford", label: "Ford" },
                  { value: "BMW", label: "BMW" },
                  { value: "Audi", label: "Audi" },
                ]}
                onChange={field.onChange}
              />
            )}
          />
          {errors.make && (
            <p className="text-red-500 text-sm">{errors.make.message}</p>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <Controller
            name="model"
            control={control}
            render={({ field }) => (
              <SelectInput
                value={field.value}
                label="Model"
                required
                options={[
                  { value: "Prius", label: "Prius" },
                  { value: "Accord", label: "Accord" },
                  { value: "Camry", label: "Camry" },
                  { value: "Corolla", label: "Corolla" },
                  { value: "Civic", label: "Civic" },
                ]}
                onChange={field.onChange}
              />
            )}
          />
          {errors.model && (
            <p className="text-red-500 text-sm">{errors.model.message}</p>
          )}
        </div>

        <div>
          <Input
            {...register("chassisNumber")}
            placeholder="Enter chassis number"
            className="w-full"
            label="Chassis Number"
            required
          />
          {errors.chassisNumber && (
            <p className="text-red-500 text-sm">{errors.chassisNumber.message}</p>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <Input
            type="number"
            {...register("yearOfManufacture", { valueAsNumber: true })}
            placeholder="Enter year of manufacture"
            className="w-full"
            label="Year of Manufacture (optional)"
          />
          {errors.yearOfManufacture && (
            <p className="text-red-500 text-sm">
              {errors.yearOfManufacture.message}
            </p>
          )}
        </div>

        <div>
          <Input
            type="number"
            {...register("engineSize", { valueAsNumber: true })}
            placeholder="Enter engine size"
            className="w-full"
            label="Engine Size (optional)"
          />
          {errors.engineSize && (
            <p className="text-red-500 text-sm">{errors.engineSize.message}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <Button variant="outline" className="rounded" onClick={handleClose}>
          Cancel
        </Button>

        <Button
          onClick={handleSubmit(onSubmit)}
          disabled={loading}
          className="bg-primary hover:bg-primary rounded"
        >
          {loading ? "Saving..." : "Save"}
        </Button>
      </div>
    </div>
  );
}







// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import SelectInput from "@/components/ui/select-input";
// import useAuthAxios from "@/hooks/useAuthAxios";
// import { useState } from "react";
// import { toast } from "react-toastify";
// import { successConfig, errorConfig } from "@/constants/react-toastify";

// import { useForm, Controller } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// const vehicleSchema = z.object({
//   make: z.string().min(1, "Make is required"),
//   model: z.string().min(1, "Model is required"),
//   numberPlate: z.string().min(1, "Number plate is required"),
//   chassisNumber: z.string().min(1, "Chassis number is required"),

//   yearOfManufacture: z
//     .number()
//     .optional(),

//   engineSize: z
//     .number()
//     .optional(),
// });

// type VehicleFormData = z.infer<typeof vehicleSchema>;

// export default function VehicleModalContents({
//   handleClose,
//   addId,
//   refetch,
// }: {
//   handleClose: () => void;
//   addId?: number;
//   refetch: () => void;
// }) {
//   const axios = useAuthAxios();
//   const [loading, setLoading] = useState(false);

//   const {
//     control,
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<VehicleFormData>({
//     resolver: zodResolver(vehicleSchema),
//     defaultValues: {
//       make: "",
//       model: "",
//       numberPlate: "",
//       chassisNumber: "",
//       yearOfManufacture: undefined,
//       engineSize: undefined,
//     },
//   });

//   console.log("single vehicle id", addId)

//   const onSubmit = async (data: VehicleFormData) => {
//     if (!addId) return;

//     try {
//       setLoading(true);

//       const payload = {
//         make: data.make,
//         model: data.model,
//         number_plate: data.numberPlate,
//         chassis_number: data.chassisNumber,
//         year_of_manufacture: data.yearOfManufacture,
//         engine_size: data.engineSize,
//       };

//       await axios.post(`/customers/store-vehicle/${addId}`, payload);

//       toast.success("Vehicle added successfully", successConfig);
//       handleClose();
//     } catch (error) {
//       toast.error("Failed to add vehicle", errorConfig);
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-3">
//       <div className="grid lg:grid-cols-2 gap-4">
//         <div>
//           <Input
//             {...register("numberPlate")}
//             placeholder="Enter number plate"
//             className="w-full"
//             label="Number Plate"
//             required
//           />
//           {errors.numberPlate && (
//             <p className="text-red-500 text-sm">{errors.numberPlate.message}</p>
//           )}
//         </div>

//         <div>
//           <Controller
//             name="make"
//             control={control}
//             render={({ field }) => (
//               <SelectInput
//                 value={field.value}
//                 label="Make"
//                 required
//                 options={[
//                   { value: "Toyota", label: "Toyota" },
//                   { value: "Honda", label: "Honda" },
//                   { value: "Ford", label: "Ford" },
//                   { value: "BMW", label: "BMW" },
//                   { value: "Audi", label: "Audi" },
//                 ]}
//                 onChange={field.onChange}
//               />
//             )}
//           />
//           {errors.make && (
//             <p className="text-red-500 text-sm">{errors.make.message}</p>
//           )}
//         </div>
//       </div>

//       <div className="grid lg:grid-cols-2 gap-4">
//         <div>
//           <Controller
//             name="model"
//             control={control}
//             render={({ field }) => (
//               <SelectInput
//                 value={field.value}
//                 label="Model"
//                 required
//                 options={[
//                   { value: "Prius", label: "Prius" },
//                   { value: "Accord", label: "Accord" },
//                   { value: "Camry", label: "Camry" },
//                   { value: "Corolla", label: "Corolla" },
//                   { value: "Civic", label: "Civic" },
//                 ]}
//                 onChange={field.onChange}
//               />
//             )}
//           />
//           {errors.model && (
//             <p className="text-red-500 text-sm">{errors.model.message}</p>
//           )}
//         </div>

//         <div>
//           <Input
//             {...register("chassisNumber")}
//             placeholder="Enter chassis number"
//             className="w-full"
//             label="Chassis Number"
//             required
//           />
//           {errors.chassisNumber && (
//             <p className="text-red-500 text-sm">{errors.chassisNumber.message}</p>
//           )}
//         </div>
//       </div>

//       <div className="grid lg:grid-cols-2 gap-4">
//         <div>
//           <Input
//             type="number"
//             {...register("yearOfManufacture", { valueAsNumber: true })}
//             placeholder="Enter year of manufacture"
//             className="w-full"
//             label="Year of Manufacture (optional)"
//           />
//           {errors.yearOfManufacture && (
//             <p className="text-red-500 text-sm">
//               {errors.yearOfManufacture.message}
//             </p>
//           )}
//         </div>

//         <div>
//           <Input
//             type="number"
//             {...register("engineSize", { valueAsNumber: true })}
//             placeholder="Enter engine size"
//             className="w-full"
//             label="Engine Size (optional)"
//           />
//           {errors.engineSize && (
//             <p className="text-red-500 text-sm">{errors.engineSize.message}</p>
//           )}
//         </div>
//       </div>

//       <div className="flex justify-end gap-3 pt-3">
//         <Button variant="outline" className="rounded" onClick={handleClose}>
//           Cancel
//         </Button>

//         <Button
//           onClick={handleSubmit(onSubmit)}
//           disabled={loading}
//           className="bg-primary hover:bg-primary rounded"
//         >
//           {loading ? "Saving..." : "Save"}
//         </Button>
//       </div>
//     </div>
//   );
// }



