import { Mail } from "lucide-react"
import React from "react"
import TicketOverviewCard from "./components/ticket-overview-card"
import TicketOverviewMetricBox from "./components/ticket-overview-matrix-box"
import TicketOverviewRowLabel from "./components/ticket-overview-row-label"
import TicketOverviewStatsRow from "./components/ticket-overview-stats-row"

const TicketOverview: React.FC = () => {
    return (
        <div className="p-6 bg-white border rounded-sm overflow-hidden">
            <div className="mx-auto space-y-6">

                {/* Top Section */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                    {/* My Tickets Section */}
                    <div className="space-y-4">
                        <div className="flex gap-8">
                            <div className="flex flex-col gap-2 w-fit">
                                <div className="h-30">
                                    <div className="h-20">
                                        <h2 className="text-lg font-semibold mb-1">My Tickets</h2>
                                        <TicketOverviewRowLabel text="Open Tickets" />
                                    </div>
                                    <TicketOverviewRowLabel text="Avg Open Hours" />
                                </div>
                                <TicketOverviewRowLabel text="Failed Tickets" />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <div className="flex gap-2">
                                    <TicketOverviewMetricBox value="3" subValue="Tickets" highlight label="00:00" />
                                    <TicketOverviewMetricBox value="0" subValue="High Priority" label="00:00" />
                                    <TicketOverviewMetricBox value="2" subValue="Urgent" highlight label="00:00" />
                                </div>

                                <div className="flex gap-2">
                                    <TicketOverviewStatsRow values={["0", "0", "0"]} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* My Performance Section */}
                    <div className="space-y-4">
                        <div className="flex gap-8">
                            <div className="flex flex-col gap-2 w-fit">
                                <div className="h-30">
                                    <div className="h-20">
                                        <h2 className="text-lg font-semibold text-nowrap mb-1">My Performance</h2>
                                        <TicketOverviewRowLabel text="Today" />
                                    </div>
                                    <TicketOverviewRowLabel text="Avg Last 7 days" />
                                </div>
                                <TicketOverviewRowLabel text="Daily Target" />
                            </div>

                            <div className="flex flex-col gap-2 flex-1">
                                <div className="flex gap-2">
                                    <TicketOverviewMetricBox value="0" subValue="Closed Tickets" label="0" />
                                    <TicketOverviewMetricBox value="/ %" subValue="SLA Success Rate" label="/ %" />
                                </div>

                                <div className="flex gap-2">
                                    <div className="flex-1 bg-[#1a1a27] border border-gray-800 h-8 flex items-center justify-center rounded-sm">
                                        <span className="text-xs text-gray-300 font-bold">1</span>
                                    </div>

                                    <div className="flex-1 bg-[#1a1a27] border border-gray-800 h-8 flex items-center justify-center rounded-sm">
                                        <span className="text-xs text-gray-300 font-bold">85%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Customer Care TicketOverviewCard */}
                <div className="w-full max-w-sm">
                    <TicketOverviewCard className="border border-gray-800">
                        <div className="space-y-4">

                            <div>
                                <h3 className="text-sm font-bold text-gray-100">Customer Care</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <Mail size={14} className="text-cyan-400" />
                                    <span className="text-xs text-cyan-400">
                                        customer-care@sanmo2.odoo.com
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center">
                                <button className="bg-primary text-white text-[10px] px-3 py-1 rounded-xs font-semibold">
                                    Tickets
                                </button>

                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] text-emerald-400">
                                        Tickets Closed
                                    </span>
                                    <span className="text-xs font-bold text-emerald-400">0</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-1 pt-6 border-t border-gray-800">
                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-bold text-cyan-400">3</span>
                                    <span className="text-[10px] text-gray-400">Open</span>
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-bold text-cyan-400">0</span>
                                    <span className="text-[10px] text-gray-400">Unassigned</span>
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-bold text-cyan-400">2</span>
                                    <span className="text-[10px] text-gray-400">Urgent</span>
                                </div>

                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-bold text-cyan-400">0</span>
                                    <span className="text-[10px] text-gray-400">Failed</span>
                                </div>
                            </div>

                        </div>
                    </TicketOverviewCard>
                </div>

            </div>
        </div>
    )
}

export default TicketOverview