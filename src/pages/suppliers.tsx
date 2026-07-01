
import SupplierTable from "@/components/inventory/supplier-table";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import CreateSupplierModalContents from "@/components/suppliers/suppliers-modal-contents/create-supplier-modal-contents";
import { Button } from "@/components/ui/button";
import type { Supplier } from "@/types/supplier";
import { Plus } from "lucide-react";
import { useState } from "react";


const suppliers: Supplier[] = [
    {
        id: 1,
        firstName: "Rahim",
        lastName: "Uddin",
        company: "Dhaka Auto Traders",
        mobile: "+8801711000001",
        email: "rahim@dhakaauto.com",
    },
    {
        id: 2,
        firstName: "Karim",
        lastName: "Ahmed",
        company: "Global Motors Ltd",
        mobile: "+8801711000002",
        email: "karim@globalmotors.com",
    },
    {
        id: 3,
        firstName: "Nasima",
        lastName: "Akter",
        company: "Prime Vehicle Supply",
        mobile: "+8801711000003",
        email: "nasima@primevehicle.com",
    },
    {
        id: 4,
        firstName: "Tanvir",
        lastName: "Hasan",
        company: "Speed Auto Hub",
        mobile: "+8801711000004",
        email: "tanvir@speedauto.com",
    },
    {
        id: 5,
        firstName: "Sabbir",
        lastName: "Hossain",
        company: "Reliable Parts Co",
        mobile: "+8801711000005",
        email: "sabbir@reliableparts.com",
    },
    {
        id: 6,
        firstName: "Mizanur",
        lastName: "Rahman",
        company: "Eastern Motors",
        mobile: "+8801711000006",
        email: "mizanur@easternmotors.com",
    },
    {
        id: 7,
        firstName: "Farzana",
        lastName: "Rahman",
        company: "Auto Source BD",
        mobile: "+8801711000007",
        email: "farzana@autosourcebd.com",
    },
    {
        id: 8,
        firstName: "Imran",
        lastName: "Khan",
        company: "National Vehicle Imports",
        mobile: "+8801711000008",
        email: "imran@nvi.com",
    },
]


export default function Suppliers() {
    const [createModalOpen, setCreateModalOpen] = useState(false);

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
            <SupplierTable suppliers={suppliers} />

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



