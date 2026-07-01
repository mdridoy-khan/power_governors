import { cn } from "@/utils/cn"

type TicketOverviewRowLabelProps = {
    text: string,
    containerClassName?: string
}

const TicketOverviewRowLabel: React.FC<TicketOverviewRowLabelProps> = ({ text, containerClassName }) => (
    <div className={cn("h-8 flex items-center", containerClassName)}>
        <span className="text-sm text-gray-900 whitespace-nowrap">
            {text}
        </span>
    </div>
)

export default TicketOverviewRowLabel