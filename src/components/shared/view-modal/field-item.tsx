// components/FieldItem.jsx
export default function FieldItem({ label, value }: { label: string, value: any }) {
    return (
        <div className="bg-gray-50 border rounded-md py-2 px-3">
            <div className="text-[11px] text-gray-500 uppercase">
                {label}
            </div>

            <div className="text-sm font-semibold mt-0.5">
                {value || "N/A"}
            </div>
        </div>
    );
}