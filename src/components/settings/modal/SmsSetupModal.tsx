import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useAuthAxios from "@/hooks/useAuthAxios";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type SmsData = {
    api_key: string;
    gateway: string;
    username: string;
    short_code: string;
};

export default function SmsSetupModal({ handleClose }: { handleClose: () => void }) {
    const [apiKey, setApiKey] = useState<boolean>(false);
    const axiosAuth = useAuthAxios();

    const [form, setForm] = useState<SmsData>({
        api_key: "",
        gateway: "",
        username: "",
        short_code: "",
    });

    useEffect(() => {
        axiosAuth.get("/sms").then((res: { data: { data: SmsData } }) => {
            const user = res.data.data;
            setForm({
                api_key: user?.api_key || "",
                gateway: user?.gateway || "",
                username: user?.username || "",
                short_code: user?.short_code || "",
            });
        });
    }, [axiosAuth]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        axiosAuth.post("/sms", form).then(() => {
            toast.success("SMS Gateway updated successfully");
            handleClose();
        });
        
    };

    return (
        <div className="space-y-3">
            <p>Get the request credentials from <span className="text-blue-600">https://advantasms.com</span></p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <label htmlFor="api_key" className="text-sm font-medium mb-1.5 block">
                        API Key <span className="text-primary">*</span>
                    </label>
                    <Input
                        type={apiKey ? "text" : "password"}
                        id="api_key"
                        name="api_key"
                        placeholder="api key"
                        value={form.api_key}
                        onChange={handleChange}
                        className="text-[12px] sm:text-sm"
                    />
                    <button
                        type="button"
                        onClick={() => setApiKey(!apiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-3.25"
                    >
                        {apiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
                <div>
                    <label className="mb-1 block">SMS Gateway <span className="text-primary">*</span></label>
                    <Input
                        placeholder="Choose Gateway"
                        className="w-full"
                        name="gateway"
                        value={form.gateway}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    placeholder="Username"
                    className="w-full"
                    label="Username"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    required
                />
                <Input
                    placeholder="Short Code"
                    className="w-full"
                    label="Short Code"
                    name="short_code"
                    value={form.short_code}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="flex justify-end gap-3 pt-3">
                <Button
                    variant="outline"
                    className="rounded"
                    onClick={handleClose}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSave}
                    className="bg-primary hover:bg-primary rounded">
                    Save
                </Button>
            </div>

        </div>
    );
}