import { cn } from "@/utils/cn";

export default function ModalHeading({ text, className }: { text: string, className?: string }) {
    return (
        <h2 className={cn("text-2xl font-semibold mb-6", className)}>{text}</h2>
    )
}
