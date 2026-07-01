import { CheckCircle } from "lucide-react";
import { MdErrorOutline } from "react-icons/md";

export const errorConfig = {
    progressClassName: "bg-none! bg-red-500",
    icon: <MdErrorOutline size={18} className="text-primary" />,
};

export const successConfig = {
    progressClassName: "bg-none! bg-green-500",
    theme: "colored",
    icon: <CheckCircle size={18} className="text-green-500" />,
};