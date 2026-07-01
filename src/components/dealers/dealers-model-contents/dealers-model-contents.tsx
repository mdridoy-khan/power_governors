import ModalButtons from "@/components/shared/modal-buttons";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { floatInputPattern } from "@/constants/input";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Dealers } from "@/types/dealers";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function DealersModelContents({
    handleClose,
    editId,
    refetch,
}: {
    handleClose: () => void;
    editId?: number;
    refetch: () => void;
}) {

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors },
    } = useForm<Dealers>();

    const axios = useAuthAxios();

    const [loading, setLoading] = useState(false);

    /*
    -----------------------------
    LOAD DEALER WHEN EDITING
    -----------------------------
    */

    useEffect(() => {
        if (!editId) return;

        axios
            .get(`/dealers/${editId}`)
            .then((res) => {
                const dealer = res.data?.data;

                reset({
                    ...dealer,
                });
            })
            .catch(() => {
                toast("Failed to load dealer", errorConfig);
            });

    }, [editId, axios, reset]);


    /*
    -----------------------------
    SUBMIT
    -----------------------------
    */

    const onSubmit = async (data: Dealers) => {
        setLoading(true);
        if (editId) {
            try {
                await axios.post(`/dealers/${editId}`, data)
                toast("Dealer updated successfully!", successConfig);
                handleClose();
                refetch();
            } catch (error) {
                console.log(error)
                toast("Error updating dealer!", errorConfig);
            } finally {
                setLoading(false);
            }
        } else {
            try {
                await axios.post("/dealers", data)
                toast("Dealer created successfully!", successConfig);
                handleClose();
                refetch();
            } catch (error) {
                toast("Error creating dealer!", errorConfig);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

            <Input
                {...register("vendor_code", {
                    required: "Vendor code is required",
                })}
                placeholder="Enter vendor code"
                label="Vendor Code"
                error={errors.vendor_code?.message}
            />

            <div className="grid grid-cols-2 gap-4">
                <Input
                    {...register("number_of_service", {
                        pattern: floatInputPattern,
                    })}
                    placeholder="Enter number of services"
                    label="Number of Services"
                    error={errors.number_of_service?.message}
                />

                <Input
                    {...register("cost_per_service", {
                        pattern: floatInputPattern,
                    })}
                    placeholder="Enter cost of service"
                    label="Cost per Service"
                    // type="number"
                    error={errors.cost_per_service?.message}
                />
            </div>

            <SelectInput
                label="Select Service"
                value={watch("service")}
                options={[
                    { value: 'rims_and_tyres', label: 'Rims and tyres' },
                    { value: 'sound', label: 'Sound' },
                    { value: 'not_sure', label: 'Not Sure?' },
                    { value: 'minor_scratches_and_dents', label: 'Minor Scratches and Dents' },
                    { value: 'major_scratches_and_dents', label: 'Major Scratches and Dents' },
                    { value: 'bumper_repairs', label: 'Bumper repairs' },
                    { value: 'full_body_painting_respraying', label: 'Full Body painting/Respraying' },
                    { value: 'accident_repairs', label: 'Accident Repairs' },
                ]}
                onChange={(value) =>
                    setValue("service", value, { shouldValidate: true })
                }
                error={errors.service?.message}
            />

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