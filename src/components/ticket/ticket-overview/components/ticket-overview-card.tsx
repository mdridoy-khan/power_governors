type TicketOverviewCardProps = {
    children: React.ReactNode
    className?: string
}

const TicketOverviewCard: React.FC<TicketOverviewCardProps> = ({ children, className = "" }) => (
    <div className={`bg-[#1e1e2d] rounded-sm p-4 ${className}`}>
        {children}
    </div>
)

export default TicketOverviewCard