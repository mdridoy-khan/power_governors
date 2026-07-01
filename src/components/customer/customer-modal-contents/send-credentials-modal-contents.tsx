import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function SendCredentialsModalContents({ email, handleClose }: { email: string, handleClose: any }) {
    const [emailAddress, setEmailAddress] = useState(email);
    return (
        <div className="space-y-3">
            <Input
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="Enter email address" className="w-full" label="Email Address" required />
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
                    Send
                </Button>
            </div>
        </div>
    )
}
