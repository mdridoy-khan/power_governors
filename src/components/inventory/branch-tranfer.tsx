import { Button } from "../ui/button";
import { Input } from "../ui/input";
import SelectInput from "../ui/select-input";

export default function BranchTransfer() {
    return (
        <div className="p-6 space-y-6">
            <div>
                <SelectInput
                    label="Select Branch"
                    required
                    options={[
                        { value: "1", label: "PGL Mombsa" },
                        { value: "2", label: "PGL Ngara" },
                        { value: "3", label: "PACS Thika Road" },
                        { value: "4", label: "Cable Car Co." },
                    ]}
                />
                <p className="text-muted-foreground text-sm mt-1">Select a branch that you are intending to transfer the stock to. You cannot transfer a product to the current branch you are logged in to</p>
            </div>
            <div>
                <SelectInput
                    label="Select Product"
                    required
                    options={[
                        { value: "1", label: "PGL Mombsa" },
                        { value: "2", label: "PGL Ngara" },
                        { value: "3", label: "PACS Thika Road" },
                        { value: "4", label: "Cable Car Co." },
                    ]}
                />
                <p className="text-muted-foreground text-sm mt-1">Select a product that you are intending to transfer. The product must have stock quantity of more than 1</p>
            </div>
            <div>
                <Input
                    placeholder="Enter the quantity"
                    className="w-full"
                    label="Quantity" required />
                <p className="text-muted-foreground text-sm mt-1">Select a product that you are intending to transfer. The product must have stock quantity of more than 1</p>
            </div>
            <div className="flex justify-end gap-3 pt-3">
                <Button
                    className="bg-primary hover:bg-primary rounded">
                    Transfer
                </Button>
            </div>
        </div>
    )
}
