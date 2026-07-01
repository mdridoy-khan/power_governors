
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import CreateMemberModalContents from "@/components/team/team-modal-contents/member-modal-contents";
import TeamTable from "@/components/team/team-table";
import { Button } from "@/components/ui/button";
import type { Member } from "@/types/team";
import { Plus } from "lucide-react";
import { useState } from "react";


const dummyTasks: Member[] = [
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: true
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: true
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: false
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: true
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: false
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: true
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: true
    },
    {
        id: "e1c521c5-82a2-42c4",
        name: "John Doe",
        email: "johndoe@gmail.com",
        mobile: "+254713405392",
        image: "https://i.pravatar.cc/32?img=12",
        role: "Technician",
        isActive: false
    },
];

export default function Technicians() {
    const [tasks] = useState<Member[]>(dummyTasks);
    const [createModalOpen, setCreateModalOpen] = useState(false);

    return (
        <div className=" text-black">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 bg-white border p-5 rounded-sm">
                <h1 className="text-base md:text-lg font-semibold">Technician List</h1>
                <div className="flex items-center gap-3">
                    <Button
                        onClick={() => setCreateModalOpen(true)}
                        className="border border-primary rounded bg-transparent text-primary transition hover:text-white hover:bg-primary">
                        <Plus className="h-4 w-4" /> Add Technician
                    </Button>
                </div>
            </div>

            <TeamTable technicians={tasks} />

            {/* create task modal */}
            <SecondaryModal
                isOpen={createModalOpen}
                setIsOpen={setCreateModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=20750&format=png" className="w-16" />}
            >
                <CreateMemberModalContents handleClose={() => setCreateModalOpen(false)} />
            </SecondaryModal>
        </div>
    );
}
