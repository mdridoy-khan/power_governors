import { Pagination } from "@/components/shared/paination";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import type { Task } from "@/types/tasks";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/date";

import { useMemo, useState } from "react";

import { FaEnvelope } from "react-icons/fa";
import { MdEdit, MdOpenInNew, MdOutlineRemoveRedEye } from "react-icons/md";

import ImageCell from "../shared/table/image-cell";
import TaskModalContents from "./task-modal-contents/task-modal-contents";

import config from "@/config";
import { errorConfig, successConfig } from "@/constants/react-toastify";
import useAuthAxios from "@/hooks/useAuthAxios";
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast } from "react-toastify";
import ActionDropdown from "../shared/table/action-dropdown";
import NoItem from "../shared/table/no-item";
import TaskReminderModalContents from "./task-modal-contents/task-reminder-modal-contents";
import TaskReminderViewModalContents from "./task-modal-contents/task-reminder-view-modal-contents";
import ViewTaskModalContents from "./task-modal-contents/view-task-modal-contents";

export default function TaskTable({
    tasks,
    refetch,
    currentPage,
    setCurrentPage,
    totalPages,
    assignOptions,
    vehicleOptions,
    selectedIds,
    setSelectedIds
}: {
    tasks: Task[]
    refetch: () => void
    currentPage: number
    setCurrentPage: (page: number) => void
    totalPages: number
    assignOptions: { value: number, label: string }[]
    vehicleOptions: { value: number, label: string }[]
    selectedIds: number[]
    setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>
}) 
    {

        const axios = useAuthAxios()

        const [editModalOpen, setEditModalOpen] = useState(false)
        const [id, setId] = useState<number | undefined>(undefined)

        const [reminderModalOpen, setReminderModalOpen] = useState(false)
        const [reminderViewModalOpen, setReminderViewModalOpen] = useState(false)
        const [viewModalOpen, setViewModalOpen] = useState(false)

        const allSelected = useMemo(
            () => tasks.length > 0 && selectedIds.length === tasks.length,
            [tasks, selectedIds]
        )

        const isIndeterminate = useMemo(
            () => selectedIds.length > 0 && selectedIds.length < tasks.length,
            [tasks, selectedIds]
        )

        const toggleSelectAll = (value: boolean | "indeterminate") => {
            if (value) {
                setSelectedIds(tasks.map((t) => t.id))
            } else {
                setSelectedIds([])
            }
        }

        const toggleRow = (id: number, value: boolean | "indeterminate") => {
            if (value) {
                setSelectedIds((prev) =>
                    prev.includes(id) ? prev : [...prev, id]
                )
            } else {
                setSelectedIds((prev) =>
                    prev.filter((itemId) => itemId !== id)
                )
            }
        }

        /*
        -------------------------
        ARCHIVE TASK
        -------------------------
        */

        const handleDelete = async (id: number) => {
            try {
                await axios.delete(`/tasks/${id}`)
                toast("Task deleted successfully", successConfig)
                refetch()
            } catch (error) {
                toast("Failed to deleted task", errorConfig)
            }
        }

        return (
            <>
                <div className="border border-gray-200 rounded-b-sm overflow-hidden">
                    <Table className="bg-white ">
                        <TableHeader>
                            <TableRow className="border-b border-gray-200">
                                <TableHead className="text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200">
                                    <div className="flex items-center gap-1 select-none">
                                        <Checkbox
                                            checked={
                                                allSelected
                                                    ? true
                                                    : isIndeterminate
                                                        ? "indeterminate"
                                                        : false
                                            }
                                            onCheckedChange={toggleSelectAll}
                                        />
                                    </div>
                                </TableHead>

                                {[
                                    "Title",
                                    "Description/Task",
                                    "Assignee",
                                    "Next Due",
                                    "Compliance",
                                    "Actions",
                                ].map((h, i) => (
                                    <TableHead
                                        key={i}
                                        className={`text-sm font-normal text-gray-800 px-4 py-3 border-r border-gray-200 ${h === "Actions" ? "text-right w-30" : ""
                                            }`}
                                    >
                                        <div className={cn(
                                            "flex items-center gap-1 select-none",
                                            h === "Actions" && "justify-end"
                                        )}>
                                            {h}
                                        </div>
                                    </TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {tasks.length > 0 ? (
                                tasks.map((item) => (
                                    <TableRow key={item.id} className="cursor-pointer">

                                        <TableCell className="px-4 py-3 border-r">
                                            <Checkbox
                                                checked={selectedIds.includes(item.id)}
                                                onCheckedChange={(value) =>
                                                    toggleRow(item.id, value)
                                                }
                                            />
                                        </TableCell>

                                        <TableCell className="px-4 py-3 border-r">
                                            {item.title}
                                        </TableCell>

                                        <TableCell className="px-4 py-3 border-r">
                                            {item.description}
                                        </TableCell>

                                        <TableCell className="px-4 py-3 border-r">
                                            <ImageCell image={item?.assigned?.avatar ? config.baseUrl + item.assigned.avatar : "/images/avatar.png"} />
                                        </TableCell>

                                        <TableCell className="px-4 py-3 border-r">
                                            {formatDate(item.end_date)}
                                        </TableCell>

                                        <TableCell className="px-4 py-3 border-r">
                                            N/A
                                        </TableCell>

                                        <TableCell className="px-4 py-3 text-right">
                                            <ActionDropdown
                                                actions={[
                                                    {
                                                        label: "View",
                                                        onClick: () => {
                                                            setViewModalOpen(true);
                                                            setId(item.id)
                                                        },
                                                        color: "text-blue-500 hover:text-blue-500!",
                                                        Icon: MdOutlineRemoveRedEye
                                                    },
                                                    {
                                                        label: "Open Reminder",
                                                        onClick: () => setReminderViewModalOpen(true),
                                                        color: "text-blue-500 hover:text-blue-500!",
                                                        Icon: MdOpenInNew
                                                    },
                                                    {
                                                        label: "Edit",
                                                        onClick: () => {
                                                            setId(item.id);
                                                            setEditModalOpen(true);
                                                        },
                                                        color: "text-green-500 hover:text-green-500!",
                                                        Icon: MdEdit
                                                    },
                                                    {
                                                        label: "Send Reminder",
                                                        onClick: () => {
                                                            setReminderModalOpen(true);
                                                        },
                                                        color: "text-yellow-500 hover:text-yellow-500! ",
                                                        Icon: FaEnvelope
                                                    },
                                                    {
                                                        label: "Delete",
                                                        onClick: () =>
                                                            handleDelete(item.id),
                                                        color: "text-red-500 hover:text-red-500!",
                                                        Icon: RiDeleteBin6Line
                                                    },
                                                ]}
                                            />
                                        </TableCell>

                                    </TableRow>
                                ))
                            ) : (
                                <NoItem colSpan={6} />
                            )}
                        </TableBody>
                    </Table>
                </div>

                <Pagination
                    className="mt-4"
                    page={currentPage}
                    totalPages={totalPages}
                    setPage={setCurrentPage}
                />

                {/* Edit Modal */}

                <SecondaryModal
                    isOpen={editModalOpen}
                    setIsOpen={setEditModalOpen}
                    icon={
                        <img
                            src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png"
                            className="w-12 lg:w-16"
                        />
                    }
                >
                    <TaskModalContents
                        editId={id}
                        refetch={refetch}
                        handleClose={() => setEditModalOpen(false)}
                        assignOptions={assignOptions}
                        vehicleOptions={vehicleOptions}
                    />
                </SecondaryModal>

                <SecondaryModal
                    isOpen={reminderModalOpen}
                    setIsOpen={setReminderModalOpen}
                    icon={<img src="https://img.icons8.com/?size=40&id=21524&format=png" className="w-16" />}
                >
                    <TaskReminderModalContents
                        handleClose={() => setReminderModalOpen(false)}
                    />
                </SecondaryModal>
                <SecondaryModal
                    isOpen={reminderViewModalOpen}
                    setIsOpen={setReminderViewModalOpen}
                    icon={<img src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png" className="w-16" />}
                >
                    <TaskReminderViewModalContents
                        handleClose={() => setReminderViewModalOpen(false)}
                    />
                </SecondaryModal>
                <SecondaryModal
                    isOpen={viewModalOpen}
                    setIsOpen={setViewModalOpen}
                    icon={<img src="https://img.icons8.com/?size=48&id=Wo2fxhUTwDhv&format=png" className="w-16" />}
                >
                    <ViewTaskModalContents
                        id={id}
                    />
                </SecondaryModal>
            </>
        )
    }