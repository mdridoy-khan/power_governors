import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox";
import ModalButtons from "@/components/shared/modal-buttons";
import { useState } from "react";

type TaskReminderModalContentsProps = {
    handleClose: () => void
}
export default function TaskReminderModalContents({ handleClose }: TaskReminderModalContentsProps) {

    return (
        <div className=" space-y-3">
            <Input placeholder="Enter recipient name" className="w-full" label="Recipient Name" required />
            <Input placeholder="Enter recipient email" className="w-full" label="Recipient Email" required />
            <Input placeholder="Enter recipient phone" className="w-full" label="Recipient Phone" required />
            <Input placeholder="Speed governor price" className="w-full" label="Speed Governor Price" required />
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Checkbox required />
                    <span className="text-sm text-muted-foreground">
                        Sms
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <Checkbox required />
                    <span className="text-sm text-muted-foreground">
                        Email
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <Checkbox required />
                    <span className="text-sm text-muted-foreground">
                        WhatsApp
                    </span>
                </div>
            </div>
            <ModalButtons
                buttons={[
                    {
                        label: "Cancel",
                        variant: "outline",
                        onClick: handleClose,
                    },
                    {
                        label: "Save",
                        type: "submit",
                        className: "bg-primary hover:bg-primary",
                        loading: false,
                        disabled: false,
                    },
                ]}
            />

        </div>
    )
}
