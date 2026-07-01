import { Link } from "react-router-dom"

type TicketOverviewMetricBoxProps = {
    label: string
    value: string | number
    subValue?: string
    highlight?: boolean
    statsHref?: string
    labelHref?: string
}

const TicketOverviewMetricBox: React.FC<TicketOverviewMetricBoxProps> = ({
    label,
    value,
    subValue,
    highlight = false,
    statsHref,
    labelHref
}) => (
    <div className="flex flex-col gap-1 w-full min-w-30">
        <Link
            to={statsHref || "#"} className="block">
            <div
                className={`relative flex flex-col items-center justify-center h-20 rounded-sm ${highlight
                    ? "bg-primary"
                    : "bg-[#1a1a27] border border-gray-800"
                    }`}
            >
                <span className="text-2xl font-semibold text-white leading-tight">
                    {value}
                </span>
                {subValue && (
                    <span className="text-[10px] uppercase tracking-wider text-white">
                        {subValue}
                    </span>
                )}
            </div>
        </Link>

        <Link to={labelHref || "#"} className="block">
            <div className="bg-[#1a1a27] border border-gray-800 h-8 flex items-center justify-center rounded-sm">
                <span className="text-xs text-gray-300">{label}</span>
            </div>
        </Link>
    </div>
)

export default TicketOverviewMetricBox