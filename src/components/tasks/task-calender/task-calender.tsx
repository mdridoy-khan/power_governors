import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/utils/cn";
import type { Task } from "@/types/tasks";
import { useState } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import "./task-calender.css";
import NotFound from "@/components/shared/not-found";

// ================== DATE UTILITIES ==================
function startOfWeek(date: Date) {
    const d = new Date(date);
    d.setDate(d.getDate() - d.getDay());
    return d;
}

function endOfWeek(date: Date) {
    const d = startOfWeek(date);
    d.setDate(d.getDate() + 6);
    return d;
}

function getWeeksInMonth(year: number, month: number) {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);

    const weeks = [];
    let current = startOfWeek(first);

    while (current <= last) {
        weeks.push(new Date(current));
        current.setDate(current.getDate() + 7);
    }

    return weeks;
}

// ================== CALENDAR ==================
export default function TaskCalender({ tasks }: { tasks: Task[] }) {
    const [reminderViewModalOpen, setReminderViewModalOpen] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1));
    const [activeTab, setActiveTab] = useState("summary");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const weeks = getWeeksInMonth(year, month);

    const monthLabel = currentDate.toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
    });

    return (
        <>
            <div className="min-h-screen">
                {/* Header */}
                <div className="flex items-center justify-between py-6 px-4 border-x border-t border-slate-200">
                    <button
                        onClick={() => setCurrentDate(new Date(year, month - 1))}
                        className="h-9 w-9 rounded-sm hover:bg-primary border border-primary text-primary cursor-pointer hover:text-white shadow-sm flex justify-center items-center"
                    >
                        <FaArrowLeftLong className="h-4 w-4" />
                    </button>
                    <h1 className="text-xl font-semibold">{monthLabel}</h1>
                    <button
                        onClick={() => setCurrentDate(new Date(year, month + 1))}
                        className="h-9 w-9 rounded-sm hover:bg-primary border border-primary text-primary cursor-pointer hover:text-white shadow-sm flex justify-center items-center"
                    >
                        <FaArrowLeftLong className="h-4 w-4 rotate-180" />
                    </button>
                </div>

                <div className="border">
                    {/* Weekdays */}
                    <div className="grid grid-cols-7 my-2 text-sm md:text-xl font-semibold text-slate-600">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                            <div key={d} className="md:px-3 text-center">{d}</div>
                        ))}
                    </div>

                    {/* Weeks */}
                    <div className="">
                        {weeks.map((weekStart, wIdx) => {
                            const weekEnd = endOfWeek(weekStart);

                            const days = Array.from({ length: 7 }, (_, i) => {
                                const d = new Date(weekStart);
                                d.setDate(d.getDate() + i);
                                return d;
                            });

                            const weekTasks = tasks.filter((t) => {
                                const start = new Date(t.from);
                                const end = new Date(t.to);
                                return start <= weekEnd && end >= weekStart;
                            })
                            return (<>
                                <div key={wIdx} className="relative h-[200px] ">

                                    {/* task layer: exactly 4 tasks visible, scroll by groups */}
                                    <div
                                        className="inset-x-0 pointer-events-auto overflow-y-auto grid grid-cols-7 w-[calc(100%)] task-calender max-h-[200px]"
                                        style={{ top: 0 }}
                                    >
                                        <div className="grid grid-cols-7 col-span-7 sticky top-0 mb-[2px]">
                                            {days.map((day, i) => (
                                                <div
                                                    key={i}
                                                    className="relative border-r border-slate-200 last:border-r-0 "
                                                >
                                                    <div className={cn("sticky top-0 z-20 bg-gray-300 text-black backdrop-blur px-2 py-1.5 border-b  border border-slate-200", day.getMonth() !== month && "bg-transparent h-[42px]")}>
                                                        <div className="text-lg text-center font-semibold ">
                                                            {day.getMonth() === month ? day.getDate() : ""}
                                                        </div>
                                                    </div>

                                                </div>
                                            ))}
                                        </div>
                                        {weekTasks.map((task, idx) => {
                                            const start = new Date(task.from);
                                            const end = new Date(task.to);

                                            // clamp task range to this week
                                            const rawStartDay = start.getDay();
                                            const rawEndDay = end.getDay();

                                            const startDay = start < weekStart ? 0 : rawStartDay;
                                            const endDay = end > weekEnd ? 6 : rawEndDay;

                                            // show avatar at the start of each visible segment (new week or real start)
                                            const isSegmentStart = start < weekStart || (start >= weekStart && start <= weekEnd);

                                            const continuesNextWeek = end > weekEnd;

                                            return (
                                                <div className={cn("col-span-7 h-[37px] mb-[2px] grid grid-cols-7")} key={idx}
                                                    onClick={() => setReminderViewModalOpen(true)}
                                                >
                                                    <div
                                                        key={task.id}
                                                        style={{ gridColumn: `${startDay + 1} / span ${endDay}` }}
                                                        className={`h-[37px] rounded-sm ${task.color} text-white text-[11px] flex items-center gap-1 px-[3px] rounded-md shadow cursor-pointer pointer-events-auto`}
                                                    >
                                                        {isSegmentStart && (
                                                            <img
                                                                src={task.assigneeAvatar}
                                                                className="w-8 h-8 rounded-[3px]"
                                                            />
                                                        )}
                                                        <span className="truncate text-sm lg:text-lg">{task.title}</span>
                                                        {continuesNextWeek && (
                                                            <span className="ml-auto text-sm bg-white/20 rounded px-1">+{0}d</span>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                            </>)
                        })}

                    </div>
                </div>
            </div>

            {/* reminder view modal */}
            <SecondaryModal
                isOpen={reminderViewModalOpen}
                setIsOpen={setReminderViewModalOpen}
                icon={<img src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png" className="w-16" />}
            >
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full ">
                    <div className="sticky top-0 bg-white">
                        <TabsList className="flex bg-white flex-wrap gap-4 rounded p-0 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] w-fit mx-auto mb-6 md:mb-10 shadow-none">
                            <TabsTrigger
                                value={"summary"}
                                className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:border-t-none data-[state=active]:border-x-none py-3 cursor-pointer !shadow-none"
                            >
                                {"Summary"}
                            </TabsTrigger>
                            <TabsTrigger
                                value={"comments"}
                                className="data-[state=active]:text-primary rounded-none border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:border-t-none data-[state=active]:border-x-none py-3 cursor-pointer !shadow-none"
                            >
                                {"Comments"}
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value={"summary"} className="px-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Info */}
                            <Card className="md:col-span-2 py-0 gap-0 shadow-none">
                                <CardHeader className="border-b pt-4 !pb-4 gap-0">
                                    <CardTitle>Info</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Title" value="KBY 449J SPEED GOVERNOR RENEWAL" />
                                    </div>
                                    <div className="py-2">
                                        <InfoRow label="Description" value="Speed Governor Renewal for KBY 449J" />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Dates */}
                            <Card className="py-0 gap-0 shadow-none">
                                <CardHeader className="border-b pt-4 !pb-4 gap-0">
                                    <CardTitle>Dates</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Due" value="Feb 10, 2026" />
                                    </div>
                                    <div className="py-2">
                                        <InfoRow label="Last update" value="Jan 9, 2026" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="py-0 gap-0 shadow-none">
                                <CardHeader className="border-b pt-4 !pb-4 gap-0">
                                    <CardTitle>Vehicle</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Registration" value="KBY 449J" />
                                    </div>
                                    <div className="py-2">
                                        <InfoRow label="Make / Model" value="Mitsubishi undefined" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="py-0 gap-0 shadow-none">
                                <CardHeader className="border-b pt-4 !pb-4 gap-0">
                                    <CardTitle>Speed Governor Info</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Renewal Date" value="2027-02-03T07:34:55+03:00" />
                                    </div>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Installation date" value="2025-02-03T09:47:21+03:00" />
                                    </div>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Inspection date" value="—" />
                                    </div>
                                    <div className="py-2">
                                        <InfoRow label="Price" value={7000} />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Other Info */}
                            <Card className="h-fit py-0 gap-0 shadow-none">
                                <CardHeader className="border-b pt-4 !pb-4 gap-0">
                                    <CardTitle>Other Info</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Assigned to" value="Linet Haluku" />
                                    </div>
                                    <div className="py-2 border-b">
                                        <InfoRow label="Priority" value="low" />
                                    </div>
                                    <div className="py-2">
                                        <InfoRow label="Type" value="renewal" />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value={"comments"} className="px-0">
                        <NotFound className="mx-auto py-10" text="No comments found" />
                    </TabsContent>
                </Tabs>

            </SecondaryModal>
        </>
    );
}

function InfoRow({ label, value }: { label: string; value?: string | number }) {
    return (
        <div className="grid grid-cols-2 gap-2 py-2 border-b last:border-b-0">
            <span className="text-sm text-muted-foreground">{label}</span>
            <span className="text-sm font-medium text-right break-words">{value ?? "—"}</span>
        </div>
    )
}

