import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function CreateSupplierModalContents({ handleClose }: { handleClose: any }) {
    return (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Enter first name" className="w-full" label="First Name" required />
                <Input placeholder="Enter last name" className="w-full" label="Last Name" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Enter email" className="w-full" label="Email" required />
                <Input placeholder="Enter mobile number" className="w-full" label="Mobile" required />
            </div>
            <Input placeholder="Enter company name" className="w-full" label="Company Name" required />
            <Textarea placeholder="Enter note" className="w-full" label="Note" required />

            <div className="flex justify-end gap-3 pt-3">
                <Button
                    variant="outline"
                    className="rounded"
                    onClick={handleClose}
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
