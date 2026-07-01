
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Modal({ isOpen, setIsOpen, title, children }: { isOpen: boolean, setIsOpen: any, title: string, children: any }) {
    return (
        <Dialog
            open={isOpen}
            onOpenChange={() => setIsOpen(false)}
        >
            <DialogContent className="modal_wrapper shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100)">
                <DialogHeader>
                    <DialogTitle className="text-base text-black">
                        {title}
                    </DialogTitle>
                </DialogHeader>

                {children}
            </DialogContent>
        </Dialog>
    )
}
