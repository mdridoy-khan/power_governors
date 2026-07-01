
import PurchasesTable from "@/components/inventory/purchases/purchase-tale";
import PurchaseModalContents from "@/components/inventory/purchases/purchases-modal-contents/purchase-modal-contents";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Button } from "@/components/ui/button";
import type { Purchase } from "@/types/purchase";
import { Plus } from "lucide-react";
import { useState } from "react";


export const purchases: Purchase[] = [
    {
        id: 1,
        name: "Purchase Order 001",
        productNo: "PRD-1001",
        productName: "Wireless Mouse",
        price: 15.99,
        image: "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/NissanIntelligentChoice/4-Website-Page-1500x664-241224.jpg.ximg.l_full_m.smart.jpg",
        supplier: "Tech Supplies Ltd.",
        quantity: 50,
        status: "Delivered",
        date: "2026-02-17T14:30:00Z"
    },
    {
        id: 2,
        name: "Purchase Order 002",
        productNo: "PRD-1002",
        productName: "Mechanical Keyboard",
        price: "45.50",
        image: "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/NissanIntelligentChoice/4-Website-Page-1500x664-241224.jpg.ximg.l_full_m.smart.jpg",
        supplier: "Input Devices Inc.",
        quantity: 30,
        status: "Pending",
        date: "2026-02-17T14:30:00Z"
    },
    {
        id: 3,
        name: "Purchase Order 003",
        productNo: "PRD-1003",
        productName: "27-inch Monitor",
        price: 189.99,
        image: "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/NissanIntelligentChoice/4-Website-Page-1500x664-241224.jpg.ximg.l_full_m.smart.jpg",
        supplier: "Display World",
        quantity: 12,
        status: "Pending",
        date: "2026-02-17T14:30:00Z"
    },
    {
        id: 4,
        name: "Purchase Order 004",
        productNo: "PRD-1004",
        productName: "USB-C Hub",
        price: "22.75",
        image: "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/NissanIntelligentChoice/4-Website-Page-1500x664-241224.jpg.ximg.l_full_m.smart.jpg",
        supplier: "Accessory Hub Co.",
        quantity: 40,
        status: "Pending",
        date: "2026-02-17T14:30:00Z"
    },
    {
        id: 5,
        name: "Purchase Order 005",
        productNo: "PRD-1005",
        productName: "Laptop Stand",
        price: 28,
        image: "https://www-asia.nissan-cdn.net/content/dam/Nissan/in/vehicles/NissanIntelligentChoice/4-Website-Page-1500x664-241224.jpg.ximg.l_full_m.smart.jpg",
        supplier: "Office Essentials",
        quantity: 25,
        status: "Pending",
        date: "2026-02-17T14:30:00Z"
    }
];



export default function Purchases() {
    const [createModalOpen, setCreateModalOpen] = useState(false);

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Purchase List</h1>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
                        <Plus className="h-4 w-4" /> Add Purchase
                    </Button>
                </div>
            </div>

            <PurchasesTable purchases={purchases} />


            {/* create task modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={<img src="https://img.icons8.com/?size=80&id=x9U4HcNp4Tv2&format=png" className="w-16" />}
            >
                <PurchaseModalContents handleClose={() => setCreateModalOpen(false)} />
            </SecondaryModal>
        </div>
    );
}
