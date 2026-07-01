import { Button } from "@/components/ui/button";
import useAuthAxios from "@/hooks/useAuthAxios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";

export default function Reports() {

    const navigate = useNavigate();
    const axios = useAuthAxios();
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        axios.get("/audits").then((res) => {
            setData(res.data.data);
        });
    }, [axios]);

    return (
        <div className="text-black p-4 bg-white rounded-xl border">

            {/* Title Section */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                    Audit Reports
                </h1>
                <p className="text-gray-500 text-sm mt-1 max-w-2xl">
                    This section provides a comprehensive overview of audit reports generated across
                    different modules of the system. Each report reflects the total number of recorded
                    activities within its respective module, allowing you to quickly monitor system
                    operations, track changes, and review important data. Click on "View Report" to
                    explore detailed audit information for the selected module.
                </p>
            </div>
            <table className="w-full border-collapse">

                {/* Table Head */}
                <thead>
                    <tr className="border-b bg-gray-100 text-left">
                        <th className="p-3">Report</th>
                        <th className="p-3">Total Enter Action</th>
                        <th className="p-3 text-center">Action</th>
                    </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">

                            <td className="p-3 flex items-center gap-3">
                                <div className="bg-blue-100 p-2 rounded-lg">
                                    <FileText className="w-5 h-5 text-blue-600" />
                                </div>

                                <span className="font-semibold">
                                    {item.module_name} Report
                                </span>
                            </td>

                            <td className="p-3">
                                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {item.total}
                                </span>
                            </td>

                            <td className="p-3 text-center">
                                <Button
                                    onClick={() =>
                                        navigate(`/app/inventory/reports/customer/${item.module_name}`)
                                    }
                                >

                                    View Report
                                </Button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}