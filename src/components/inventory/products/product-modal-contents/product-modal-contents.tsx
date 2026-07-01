import ImageInput from "@/components/shared/image-input";
import ModalButtons from "@/components/shared/modal-buttons";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { floatInputPattern, numberInputPattern } from "@/constants/input";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import type { Product } from "@/types/inventory";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function ProductModalContents({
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
    } = useForm<Product>();

    const [loading, setLoading] = useState(false);

    const axios = useAuthAxios();
    const image = watch("image");

    /*
    -----------------------------
    LOAD PRODUCT WHEN EDITING
    -----------------------------
    */

    useEffect(() => {
        if (!editId) return;

        axios
            .get(`/product/${editId}`)
            .then((res) => {
                const product = res.data?.data;

                reset({
                    ...product,
                    image: product.image, // keep existing image
                });
            })
            .catch(() => {
                toast("Failed to load product", errorConfig);
            });
    }, [editId, axios, reset]);

    /*
    -----------------------------
    SUBMIT
    -----------------------------
    */

    const onSubmit = async (data: Product) => {
        setLoading(true);
        const formData = new FormData();

        // append all fields except image
        Object.entries(data).forEach(([key, value]) => {
            if (key === "image") return;

            if (value !== undefined && value !== null) {
                formData.append(key, value as any);
            }
        });

        // append image ONLY if new file selected
        if (data.image instanceof File) {
            formData.append("image", data.image);
        }

        if (editId) {
            try {
                await axios.post(`/products/${editId}`, formData)
                toast("Product updated successfully!", successConfig);
                handleClose();
                refetch();
            } catch (error) {
                console.log(error)
                toast("Error updating product!", errorConfig);
            } finally {
                setLoading(false);
            }
        } else {
            try {
                await axios.post("/products", formData)
                toast("Product created successfully!", successConfig);
                handleClose();
                refetch();
            } catch (error) {
                console.log(error)
                toast("Error creating product!", errorConfig);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Image */}
            <ImageInput
                image={image}
                setImage={(img) =>
                    setValue("image", img, { shouldValidate: true })
                }
                label="Product Image"
                required={!editId}
                wrapperClassName="lg:w-1/2! aspect-[2/1]"
            />

            {/* Product Name */}
            <Input
                {...register("name", {
                    required: "Product name is required",
                })}
                placeholder="Enter product name"
                label="Product Name"
                error={errors.name?.message}
            />

            {/* Prices */}
            <div className="grid lg:grid-cols-4 gap-4">
                <Input
                    {...register("buying_price", {
                        required: "Buying price is required",
                        pattern: floatInputPattern,
                    })}
                    label="Buying Price"
                    error={errors.buying_price?.message}
                />

                <Input
                    {...register("selling_price", {
                        required: "Selling price is required",
                        pattern: floatInputPattern,
                    })}
                    label="Selling Price"
                    error={errors.selling_price?.message}
                />

                <Input
                    {...register("bottom_level", {
                        required: "Bottom level is required",
                        pattern: numberInputPattern,
                    })}
                    label="Bottom Level"
                    error={errors.bottom_level?.message}
                />

                <Input
                    {...register("quantity", {
                        required: "Quantity is required",
                        pattern: numberInputPattern,
                    })}
                    label="Quantity"
                    error={errors.quantity?.message}
                />
            </div>

            {/* Product Info */}
            <div className="grid lg:grid-cols-4 gap-4">
                <Input
                    {...register("product_no", {
                        required: "Product number is required",
                    })}
                    label="Product Number"
                    error={errors.product_no?.message}
                />

                <Input
                    {...register("chassis_number", {
                        required: "Chassis number is required",
                    })}
                    label="Chassis Number"
                    error={errors.chassis_number?.message}
                />

                <Input
                    {...register("category", {
                        required: "Category is required",
                    })}
                    label="Category"
                    error={errors.category?.message}
                />

                <Input
                    {...register("manufacturer", {
                        required: "Manufacturer is required",
                    })}
                    label="Manufacturer"
                    error={errors.manufacturer?.message}
                />
            </div>

            {/* More Info */}
            <div className="grid lg:grid-cols-3 gap-4">
                <Input
                    {...register("color")}
                    label="Color"
                    error={errors.color?.message}
                />

                <Input
                    {...register("supplier", {
                        required: "Supplier is required",
                    })}
                    label="Supplier"
                    error={errors.supplier?.message}
                />

                <Input
                    {...register("measurement", {
                        required: "Unit of measure is required",
                    })}
                    label="Unit of Measure"
                    error={errors.measurement?.message}
                />
            </div>

            {/* Select Inputs */}
            <div className="grid lg:grid-cols-2 gap-4">
                <SelectInput
                    label="Make"
                    value={watch("make")}
                    options={[
                        { value: "Toyota", label: "Toyota" },
                        { value: "Honda", label: "Honda" },
                        { value: "Ford", label: "Ford" },
                        { value: "BMW", label: "BMW" },
                    ]}
                    onChange={(value) =>
                        setValue("make", value, { shouldValidate: true })
                    }
                    error={errors.make?.message}
                />

                <SelectInput
                    label="Model"
                    value={watch("model")}
                    options={[
                        { value: "Corolla", label: "Corolla" },
                        { value: "Civic", label: "Civic" },
                        { value: "Camry", label: "Camry" },
                    ]}
                    onChange={(value) =>
                        setValue("model", value, { shouldValidate: true })
                    }
                    error={errors.model?.message}
                />
            </div>

            {/* Buttons */}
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