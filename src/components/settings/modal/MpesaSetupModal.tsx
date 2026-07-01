import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useAuthAxios from "@/hooks/useAuthAxios";
import { Check, Copy, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

type LoginFormValues = {
    email: string;
    password: string;
    rememberMe: boolean;
};

type MpesaData = {
    consumer_key: string;
    consumer_secret: string;
    short_code: string;
    callback_url: string;
    pass_key: string;
    type_of_integration: string;
};

export default function MpesaSetupModal({ handleClose }: { handleClose: () => void }) {
    const [consumerKey, setConsumerKey] = useState(false);
    const [consumerSecret, setConsumerSecret] = useState(false);
    const [passKey, setPassKey] = useState(false);

    const axiosAuth = useAuthAxios();

    const [data, setData] = useState<MpesaData>({
        consumer_key: "",
        consumer_secret: "",
        short_code: "",
        callback_url: "",
        pass_key: "",
        type_of_integration: "",
    });

    const {
        formState: { errors },
    } = useForm<LoginFormValues>({
        defaultValues: {
            email: "admin@gmail.com",
            password: "password",
            rememberMe: false,
        },
    });

    const [value, setValue] = useState("");
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {}
    };

    useEffect(() => {
        axiosAuth.get("/mpesa").then((res: { data: { data: MpesaData } }) => {
            const user = res.data.data;
            setData(user);
            setValue(user.callback_url);
        });
    }, [axiosAuth]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
        if (name === "callback_url") setValue(value);
    };

    const handleSave = () => {
        axiosAuth.post("/mpesa", data).then(() => {
            toast.success("Mpesa Gateway updated successfully");
            handleClose();
        });
    };

    return (
        <div className="space-y-3">
            <p>Get the request credentails from <span className="text-blue-600">https://developer.safaricom.co.ke</span></p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <label htmlFor="consumer_key" className="text-sm font-medium mb-1.5 block">
                        CONSUMER KEY <span className="text-primary">*</span>
                    </label>
                    <Input
                        type={consumerKey ? "text" : "password"}
                        id="consumer_key"
                        name="consumer_key"
                        placeholder="consumer key"
                        value={data.consumer_key}
                        onChange={handleChange}
                        className="text-[12px] sm:text-sm"
                    />
                    <button
                        type="button"
                        onClick={() => setConsumerKey(!consumerKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-3.25"
                    >
                        {consumerKey ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    {errors.password && (
                        <p className="text-xs text-primary mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <div className="relative">
                    <label htmlFor="consumer_secret" className="text-sm font-medium mb-1.5 block">
                        CONSUMER SECRET <span className="text-primary">*</span>
                    </label>
                    <Input
                        type={consumerSecret ? "text" : "password"}
                        id="consumer_secret"
                        name="consumer_secret"
                        placeholder="consumer secret"
                        value={data.consumer_secret}
                        onChange={handleChange}
                        className="text-[12px] sm:text-sm"
                    />
                    <button
                        type="button"
                        onClick={() => setConsumerSecret(!consumerSecret)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-3.25"
                    >
                        {consumerSecret ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    {errors.password && (
                        <p className="text-xs text-primary mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    placeholder="Short Code"
                    className="w-full"
                    label="Short Code"
                    name="short_code"
                    value={data.short_code}
                    onChange={handleChange}
                    required
                />

                <div className="space-y-2">
                    <label className="text-sm font-medium mb-1 block">
                        CALLBACK URL <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                        <Input
                            value={value}
                            name="callback_url"
                            onChange={handleChange}
                            placeholder="CALLBACK URL"
                            className="pr-10"
                        />

                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={handleCopy}
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                        >
                            {copied ? (
                                <Check className="h-4 w-4 text-green-500" />
                            ) : (
                                <Copy className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <label htmlFor="pass_key" className="text-sm font-medium mb-1.5 block">
                        PASS KEY <span className="text-primary">*</span>
                    </label>
                    <Input
                        type={passKey ? "text" : "password"}
                        id="pass_key"
                        name="pass_key"
                        placeholder="pass key"
                        value={data.pass_key}
                        onChange={handleChange}
                        className="text-[12px] sm:text-sm"
                    />
                    <button
                        type="button"
                        onClick={() => setPassKey(!passKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-3.25"
                    >
                        {passKey ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                    {errors.password && (
                        <p className="text-xs text-primary mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block">Type Of Integration <span className="text-primary">*</span></label>
                    <Input
                        type="text"
                        id="type_of_integration"
                        name="type_of_integration"
                        placeholder="Type Of Integration"
                        value={data.type_of_integration}
                        onChange={handleChange}
                        className="text-[12px] sm:text-sm"
                    />
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-3">
                <Button variant="outline" className="rounded" onClick={handleClose}>
                    Cancel
                </Button>
                <Button onClick={handleSave} className="bg-primary hover:bg-primary rounded">
                    Save
                </Button>
            </div>
        </div>
    );
}