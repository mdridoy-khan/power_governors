import { GoDownload } from 'react-icons/go'
import { Button } from '../ui/button'
import useAuthAxios from '@/hooks/useAuthAxios'

export default function ExportButtons({
    buttonClassName,
    selectedIds
}: {
    buttonClassName?: string
    selectedIds: number[]
}) {

    const axios = useAuthAxios()

    const handlePDF = async (ids: number[]) => {

        if (!ids.length) return

        const res = await axios.get("/tasks/pdf/download", {
            params: {
                ids: ids
            },
            responseType: "blob"
        })

        const blob = new Blob([res.data], { type: "application/pdf" })
        const url = window.URL.createObjectURL(blob)

        const link = document.createElement("a")
        link.href = url
        link.download = "tasks.pdf"
        link.click()

        window.URL.revokeObjectURL(url)
    }


    const handleXL = async (ids: number[]) => {

        if (!ids.length) return

        const res = await axios.get("/tasks/excel/download", {
            params: {
                ids: ids
            },
            responseType: "blob"
        })

        const blob = new Blob([res.data])
        const url = window.URL.createObjectURL(blob)

        const link = document.createElement("a")
        link.href = url
        link.download = "tasks.xlsx"
        link.click()

        window.URL.revokeObjectURL(url)
    }


    return (
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-center gap-2">
                <Button
                    onClick={() => handlePDF(selectedIds)}
                    className={`border border-primary h-7! rounded bg-transparent text-primary transition hover:text-white hover:bg-primary ${buttonClassName}`}
                >
                    <GoDownload /> PDF
                </Button>
            </div>

            <div className="flex items-center gap-2">
                <Button
                    onClick={() => handleXL(selectedIds)}
                    className={`border border-primary h-7! rounded bg-transparent text-primary transition hover:text-white hover:bg-primary ${buttonClassName}`}
                >
                    <GoDownload /> XLSX
                </Button>
            </div>
        </div>
    )
}