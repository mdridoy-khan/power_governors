type TicketOverviewStatsRowProps = {
    values: (string | number)[]
}

const TicketOverviewStatsRow: React.FC<TicketOverviewStatsRowProps> = ({ values }) => (
    <div className="flex gap-2 flex-1">
        {values.map((val, i) => (
            <div
                key={i}
                className="flex-1 bg-[#1a1a27] border border-gray-800 h-8 flex items-center justify-center rounded-sm"
            >
                <span className="text-xs text-gray-300">{val}</span>
            </div>
        ))}
    </div>
)

export default TicketOverviewStatsRow