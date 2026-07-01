import ModalHeading from "@/components/shared/modal-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchableSelect from "@/components/ui/searchable-select-input";
import type { Purchase } from "@/types/purchase";
import { useState } from "react";
import { IoCheckmarkSharp } from "react-icons/io5";
import { RiDeleteBin6Line } from "react-icons/ri";

const products: any[] = [
    {
        id: 1,
        name: "Toyota Corolla 2022",
        productNo: "PRD-1001",
        sellingPrice: "15.99",
    },
    {
        id: 2,
        name: "Honda Civic 2021",
        productNo: "PRD-1002",
        sellingPrice: "17.50",
    },
    {
        id: 3,
        name: "Yamaha R15 V4",
        productNo: "PRD-1003",
        sellingPrice: "32.00",
    },
    {
        id: 4,
        name: "Suzuki Swift 2020",
        productNo: "PRD-1004",
        sellingPrice: "12.00",
    },
    {
        id: 5,
        name: "Tesla Model 3",
        productNo: "PRD-1005",
        sellingPrice: "35.00",
    },
    {
        id: 6,
        name: "Ford Ranger",
        productNo: "PRD-1006",
        sellingPrice: "28.00",
    },
]

const productOptions: any[] = products.map((product) => ({ value: product.id, label: product.name }));
const supplierOptions: any[] = [
    { value: "5", label: "BMW Supplier" },
    { value: "6", label: "Audi Supplier" },
    { value: "7", label: "Ford Supplier" },
    { value: "8", label: "Toyota Supplier" },
    { value: "9", label: "Honda Supplier" },
];

export default function PurchaseModalContents({ handleClose }: { handleClose: any }) {
    const [purchase, setPurchase] = useState<Purchase>({
        id: 1,
        name: "",
        productNo: "",
        productName: "",
        price: "",
        image: "",
        supplier: "",
        quantity: "",
        status: "",
        date: "",
        email: "",
        mobile: "",
    });

    const [currentProduct, setCurrentProduct] = useState<any>({
        id: "",
        name: "",
        productNo: "",
        quantity: "",
        sellingPrice: "",
    });

    const [product, setProduct] = useState<any[]>([]);

    const handleAddVehicle = () => {
        setProduct((prev) => [...prev, {
            ...currentProduct,
            id: prev.length + 1
        }]);
        setCurrentProduct({
            id: "",
            name: "",
            productNo: "",
            quantity: "",
            sellingPrice: ""
        });
    };

    return (
        <div className="space-y-3">
            <SearchableSelect
                value={purchase?.supplier}
                label="Select Supplier"
                options={supplierOptions}
                onChange={(val: any) => {

                    setPurchase(prev => ({
                        ...prev,
                        supplier: val,
                    }))
                }}
            />
            <Input
                value={purchase?.email}
                placeholder="Enter email" className="w-full" label="Email" required onChange={(e) => setPurchase((prev) => ({
                    ...prev,
                    email: e.target.value
                }))} />
            <Input
                value={purchase?.mobile}
                placeholder="Enter mobile number" className="w-full" label="Mobile Number" required onChange={(e) => setPurchase((prev) => ({
                    ...prev,
                    mobile: e.target.value
                }))} />

            <div className="space-y-3 mt-10">
                <ModalHeading text="Car Details" />
                <div className="flex gap-2 items-center">
                    <div className="grid grid-cols-4 gap-2">
                        <SearchableSelect
                            label="Select Product"
                            options={productOptions}
                            value={currentProduct?.id}
                            onChange={(val: any) => {
                                setCurrentProduct({
                                    id: val,
                                    name: products.find((p) => p.id === val)?.name ?? "",
                                    productNo: products.find((p) => p.id === val)?.productNo ?? "",
                                    quantity: 1,
                                    sellingPrice: Number(products.find((p) => p.id === val)?.sellingPrice ?? 0).toFixed(2)
                                })
                            }}
                        />
                        <Input
                            value={currentProduct?.quantity}
                            placeholder="Enter quantity" className="w-full" label="Quantity" required onChange={(e) => setCurrentProduct((prev: any) => ({
                                ...prev,
                                quantity: e.target.value
                            }))} />
                        <Input
                            value={products?.find((product) => product.id === currentProduct?.id)?.sellingPrice ?? ""}
                            placeholder="Price" className="w-full" label="Price" readOnly />
                        <Input
                            value={currentProduct?.id ? Number(currentProduct?.sellingPrice ?? 0) * Number(currentProduct?.quantity ?? 0) : ""}
                            placeholder="Total Price" className="w-full" label="Total Price" readOnly />
                    </div>
                    <button
                        className="bg-green-500 text-white rounded-full p-2 hover:bg-green-500/90 transition-all mt-7 disabled:bg-slate-300 cursor-pointer disabled:cursor-default"
                        disabled={!currentProduct?.id}
                        onClick={handleAddVehicle}
                    >
                        <IoCheckmarkSharp className="h-4 w-4" />
                    </button>
                </div>
                {
                    product.length > 0 &&
                    <>
                        {/* <h6 className="text-xl font-semibold mt-6">Vehicles</h6> */}
                        <ModalHeading text="Vehicles" className="my-3 mt-6 text-xl" />
                        {
                            product.map((vehicle) => (
                                <div className="grid grid-cols-[30%_20%_26%_20%_4%] items-center border border-primary py-1.5 px-4 rounded-sm">
                                    <p className="text-primary font-semibold">Name: <span className="text-muted-foreground font-normal">{vehicle.name}</span></p>
                                    <p className="text-primary font-semibold">Quantity: <span className="text-muted-foreground font-normal">{vehicle.quantity}</span></p>
                                    <p className="text-primary font-semibold">Price: <span className="text-muted-foreground font-normal">{vehicle.sellingPrice}</span></p>
                                    <p className="text-primary font-semibold">Total Price: <span className="text-muted-foreground font-normal">{
                                        Number(
                                            vehicle.sellingPrice ?? 0
                                        ) * Number(vehicle.quantity ?? 0)
                                    }</span></p>
                                    <button className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-all disabled:bg-slate-300 cursor-pointer disabled:cursor-default w-fit"
                                        onClick={() => setProduct((prev) => prev.filter((v) => v.id !== vehicle.id))}
                                    >
                                        <RiDeleteBin6Line className="h-4 w-4" />
                                    </button>
                                </div>
                            ))
                        }
                    </>
                }
            </div>

            <div className="flex justify-end gap-3 pt-3">
                <Button
                    variant="outline"
                    className="rounded"
                    onClick={() => handleClose()}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleClose}
                    className="bg-primary hover:bg-primary rounded">
                    Save
                </Button>
            </div>
        </div>

    )
}
