
import NewSalesTable from "@/components/inventory/sales/new-sales-table";
import PaidSalesTable from "@/components/inventory/sales/paid-sales-table";
import PendingSalesTable from "@/components/inventory/sales/pending-salse-table";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import CreateSupplierModalContents from "@/components/suppliers/suppliers-modal-contents/create-supplier-modal-contents";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Sales } from "@/types/sales";
import { Plus } from "lucide-react";
import { useState } from "react";


export const pendingSalesData: Sales[] = [
    {
        id: "SAL-001",
        customer: "Rahim Uddin",
        totalAmount: 125000,
        balance: 25000,
        status: "Pending",
        orderId: "ORD-1001",
    },
    {
        id: "SAL-002",
        customer: "Karim Ahmed",
        totalAmount: 85000,
        balance: 0,
        status: "Pending",
        orderId: "ORD-1002",
    },
    {
        id: "SAL-003",
        customer: "Nasima Akter",
        totalAmount: 45000,
        balance: 45000,
        status: "Pending",
        orderId: "ORD-1003",
    },
    {
        id: "SAL-004",
        customer: "Tanvir Hasan",
        totalAmount: 99000,
        balance: 10000,
        status: "Pending",
        orderId: "ORD-1004",
    },
    {
        id: "SAL-005",
        customer: "Sabbir Hossain",
        totalAmount: 150000,
        balance: 0,
        status: "Pending",
        orderId: "ORD-1005",
    },
    {
        id: "SAL-006",
        customer: "Mizanur Rahman",
        totalAmount: 72000,
        balance: 72000,
        status: "Pending",
        orderId: "ORD-1006",
    },
    {
        id: "SAL-007",
        customer: "Farzana Rahman",
        totalAmount: 68000,
        balance: 8000,
        status: "Pending",
        orderId: "ORD-1007",
    },
    {
        id: "SAL-008",
        customer: "Imran Khan",
        totalAmount: 210000,
        balance: 0,
        status: "Pending",
        orderId: "ORD-1008",
    },
]
export const newSalesData: Sales[] = [
    {
        id: "SAL-001",
        customer: "Rahim Uddin",
        totalAmount: 125000,
        balance: 25000,
        status: "Unpaid",
        orderId: "ORD-1001",
    },
    {
        id: "SAL-002",
        customer: "Karim Ahmed",
        totalAmount: 85000,
        balance: 0,
        status: "Unpaid",
        orderId: "ORD-1002",
    },
    {
        id: "SAL-003",
        customer: "Nasima Akter",
        totalAmount: 45000,
        balance: 45000,
        status: "Unpaid",
        orderId: "ORD-1003",
    },
    {
        id: "SAL-004",
        customer: "Tanvir Hasan",
        totalAmount: 99000,
        balance: 10000,
        status: "Unpaid",
        orderId: "ORD-1004",
    },
    {
        id: "SAL-005",
        customer: "Sabbir Hossain",
        totalAmount: 150000,
        balance: 0,
        status: "Unpaid",
        orderId: "ORD-1005",
    },
    {
        id: "SAL-006",
        customer: "Mizanur Rahman",
        totalAmount: 72000,
        balance: 72000,
        status: "Unpaid",
        orderId: "ORD-1006",
    },
    {
        id: "SAL-007",
        customer: "Farzana Rahman",
        totalAmount: 68000,
        balance: 8000,
        status: "Unpaid",
        orderId: "ORD-1007",
    },
    {
        id: "SAL-008",
        customer: "Imran Khan",
        totalAmount: 210000,
        balance: 0,
        status: "Unpaid",
        orderId: "ORD-1008",
    },
]

export const paidSalesData: Sales[] = [
    {
        id: "SAL-001",
        customer: "Rahim Uddin",
        totalAmount: 125000,
        status: "Paid",
        orderId: "ORD-1001",
    },
    {
        id: "SAL-002",
        customer: "Karim Ahmed",
        totalAmount: 85000,
        status: "Paid",
        orderId: "ORD-1002",
    },
    {
        id: "SAL-003",
        customer: "Nasima Akter",
        totalAmount: 45000,
        status: "Paid",
        orderId: "ORD-1003",
    },
    {
        id: "SAL-004",
        customer: "Tanvir Hasan",
        totalAmount: 99000,
        status: "Paid",
        orderId: "ORD-1004",
    },
    {
        id: "SAL-005",
        customer: "Sabbir Hossain",
        totalAmount: 150000,
        status: "Paid",
        orderId: "ORD-1005",
    },
    {
        id: "SAL-006",
        customer: "Mizanur Rahman",
        totalAmount: 72000,
        status: "Paid",
        orderId: "ORD-1006",
    },
    {
        id: "SAL-007",
        customer: "Farzana Rahman",
        totalAmount: 68000,
        status: "Paid",
        orderId: "ORD-1007",
    },
    {
        id: "SAL-008",
        customer: "Imran Khan",
        totalAmount: 210000,
        status: "Paid",
        orderId: "ORD-1008",
    },
]



export default function Sales() {
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("new");

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Supplier List</h1>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
                        <Plus className="h-4 w-4" /> Add Supplier
                    </Button>
                </div>
            </div>

            <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0  rounded-t-sm">
                <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-end">
                    <div className="relative w-full md:w-xs">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-body text-primary" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></svg>
                        </div>
                        <input type="text" id="input-group-1" className="block w-full ps-9 pe-3 py-2 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body border-primary" placeholder="Search" />
                    </div>
                </div>
            </div>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full gap-0! ">
                <div className="sticky top-0 bg-white border-x border-border pt-4 pb-6 pl-4 border-t">
                    <TabsList className="flex bg-white flex-wrap gap-4 rounded p-0 w-fit shadow-none!">
                        <TabsTrigger
                            value={"new"}
                            className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:border-t-none data-[state=active]:border-x-none py-3 cursor-pointer !shadow-none"
                        >
                            {"New"}
                        </TabsTrigger>
                        <TabsTrigger
                            value={"pending"}
                            className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:border-t-none data-[state=active]:border-x-none py-3 cursor-pointer !shadow-none"
                        >
                            {"Pending"}
                        </TabsTrigger>
                        <TabsTrigger
                            value={"paid"}
                            className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:border-t-none data-[state=active]:border-x-none py-3 cursor-pointer !shadow-none"
                        >
                            {"Paid"}
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value={"new"} className="px-0">
                    <NewSalesTable sales={newSalesData} />
                </TabsContent>

                <TabsContent value={"pending"} className="px-0 bg-white">
                    <PendingSalesTable sales={pendingSalesData} />
                </TabsContent>
                <TabsContent value={"paid"} className="px-0 bg-white">
                    <PaidSalesTable sales={paidSalesData} />
                </TabsContent>
            </Tabs>


            {/* create task modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=20750&format=png" className="w-16" />}
            >
                <CreateSupplierModalContents handleClose={() => setCreateModalOpen(false)} />
            </SecondaryModal>
        </div>
    );
}



