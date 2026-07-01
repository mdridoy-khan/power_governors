import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import useAuthAxios from "@/hooks/useAuthAxios";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

type LoginFormValues = {
    email: string;
    password: string;
    rememberMe: boolean;
};

type SmtpData = {
    port: string;
    address: string;
    domain: string;
    username: string;
    authentication: string;
    starttls_auto: string;
    password: string;
};

export default function SmtpSetupModal({ handleClose }: { handleClose: () => void }) {
    const [password, setpassword] = useState(false);

    const {
        formState: { errors },
    } = useForm<LoginFormValues>({
        defaultValues: {
            email: "admin@gmail.com",
            password: "password",
            rememberMe: false,
        },
    });

    const axiosAuth = useAuthAxios();

    const [form, setForm] = useState<SmtpData>({
        port: "",
        address: "",
        domain: "",
        username: "",
        authentication: "",
        starttls_auto: "true",
        password: "",
    });

    useEffect(() => {
        axiosAuth.get("/smtp").then((res: { data: { data: SmtpData } }) => {
            const user = res.data.data;
            setForm({
                port: user?.port || "",
                address: user?.address || "",
                domain: user?.domain || "",
                username: user?.username || "",
                authentication: user?.authentication || "",
                starttls_auto: user?.starttls_auto || "true",
                password: user?.password || "",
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

    const handleSelect = (value: string) => {
        setForm((prev) => ({
            ...prev,
            starttls_auto: value,
        }));
    };

    const handleSave = () => {
        axiosAuth.post("/smtp", form).then(() => {
            toast.success("SMTP Gateway updated successfully");
            handleClose();
        });
    };

    return (
        <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Port" className="w-full" label="Port" name="port" value={form.port} onChange={handleChange} required />
                <Input placeholder="Address" className="w-full" label="Address" name="address" value={form.address} onChange={handleChange} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Domain" className="w-full" label="Domain" name="domain" value={form.domain} onChange={handleChange} required />
                <Input placeholder="Username" className="w-full" label="Username" name="username" value={form.username} onChange={handleChange} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="mb-1 block">Authentication <span className="text-primary">*</span></label>
                    <Input
                        type="text"
                        id="authentication"
                        name="authentication"
                        placeholder="Authentication"
                        value={form.authentication}
                        onChange={handleChange}
                        className="text-[12px] sm:text-sm"
                    />
                </div>
                <div>
                    <label className="mb-1 block">Enable Starttls Auto <span className="text-primary">*</span></label>
                    <Select value={form.starttls_auto} onValueChange={handleSelect}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectItem value="true">True</SelectItem>
                                <SelectItem value="false">False</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <label htmlFor="password" className="text-sm font-medium mb-1.5 block">
                        Password <span className="text-primary">*</span>
                    </label>
                    <Input
                        type={password ? "text" : "password"}
                        id="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="api key"
                        className="text-[12px] sm:text-sm"
                    />
                    <button
                        type="button"
                        onClick={() => setpassword(!password)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-3.25"
                    >
                        {password ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    {errors.password && (
                        <p className="text-xs text-primary mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>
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