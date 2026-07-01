import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function BillingAndPlansModal({ handleClose }: { handleClose: any }) {
    return (
        <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Enter name" className="w-full" label="Full Name" required />
                <Input placeholder="Enter email" className="w-full" label="Email" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="mb-1 block">Choose Your Country</label>
                    <Select>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                            <SelectLabel>Fruits</SelectLabel>
                            <SelectItem value="apple">Apple</SelectItem>
                            <SelectItem value="banana">Banana</SelectItem>
                            <SelectItem value="blueberry">Blueberry</SelectItem>
                            <SelectItem value="grapes">Grapes</SelectItem>
                            <SelectItem value="pineapple">Pineapple</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <Input placeholder="City" className="w-full" label="City" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Mobile" className="w-full" label="Mobile" required />
            </div>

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
