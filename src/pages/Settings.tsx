import BillingAndPlansModal from "@/components/settings/modal/BillingAndPlansModal";
import CreateBranchModal from "@/components/settings/modal/CreateBranchModal";
import MpesaSetupModal from "@/components/settings/modal/MpesaSetupModal";
import SmsSetupModal from "@/components/settings/modal/SmsSetupModal";
import SmtpSetupModal from "@/components/settings/modal/SmtpSetupModal";
import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  // CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  // TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { BsCurrencyDollar } from "react-icons/bs";
import { CiMoneyBill } from "react-icons/ci";
import { FaBan, FaEdit, FaEnvelope } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa6";
import { FiEdit, FiPhone, FiPlus } from "react-icons/fi";
import { HiCalendarDateRange } from "react-icons/hi2";
import { IoIosLock, IoIosPeople, IoMdNotifications } from "react-icons/io";
import { IoDocumentText, IoShapesOutline } from "react-icons/io5";
import { MdOutlineWifiPassword } from "react-icons/md";
import {
  PiBuildingOfficeFill,
  PiInvoiceFill,
  PiPlugsConnectedFill,
} from "react-icons/pi";
import { RiListCheck3 } from "react-icons/ri";
import { SiAegisauthenticator } from "react-icons/si";
import SMS from "../assets/icons/chat.svg";
import Mpessa from "../assets/icons/m-pesa.svg";
import SMTP from "../assets/icons/mail_sent.svg";
import { Textarea } from "@/components/ui/textarea";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";

// billings and plans
const billings = [
  {
    Name: "Name",
    content: "Power Governors Limited",
  },
  {
    Name: "Email",
    content: "accounts.payables@powergovernors.co.ke",
  },
  {
    Name: "Country",
    content: "🇰🇪Kenya",
  },
  {
    Name: "City",
    content: "Nairobi",
  },
  {
    Name: "Mobile",
    content: "---",
  },
];

// branches
const branches = [
  {
    name: "PGL - Mombasa",
    currency: "KES",
  },
  {
    name: "PACS - Thika Road",
    currency: "KES",
  },
  {
    name: "Cable Car Co.",
    currency: "KES",
  },
  {
    name: "PACS - Nyahururu",
    currency: "KES",
  },
  {
    name: "PACS - Narok",
    currency: "KES",
  },
  {
    name: "PACS - Kisumu",
    currency: "KES",
  },
  {
    name: "Cable Car Nyeri",
    currency: "KES",
  },
  {
    name: "PACS - Meru",
    currency: "KES",
  },
  {
    name: "Safe Rider LTD",
    currency: "KES",
  },
  {
    name: "PACS - Eldoret",
    currency: "KES",
  },
  {
    name: "N.Rift Auto Diesel",
    currency: "KES",
  },
  {
    name: "Combine Auto Kisumu",
    currency: "KES",
  },
  {
    name: "PGL - HQ",
    currency: "KES",
  },
];
// invoices
const invoices = [
  {
    start: "21-6-2025",
    end: "26-8-2026",
    download: "Download",
    amount: "KSh18000.00",
  },
  {
    start: "21-6-2025",
    end: "26-8-2026",
    download: "Download",
    amount: "KSh18000.00",
  },
  {
    start: "21-6-2025",
    end: "26-8-2026",
    download: "Download",
    amount: "KSh18000.00",
  },
];

type ChangePasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

type CompanyPayload = {
  account_code: string
  garage_code: string
  email: string
  mobile: string
  address: string
  pin_address: string
  description: string
  logo: File | null
}


const Settings = () => {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>();

  const newPassword = watch("newPassword");

  const axiosAuth = useAuthAxios()
  const [data, setData] = useState<any>({})

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [billing, setBilling] = useState(false);
  const [createBranch, setCreateBranch] = useState(false);
  const [mpesaSetup, setMpesaSetup] = useState(false);
  const [smsSetup, setSmsSetup] = useState(false);
  const [smtpSetup, setSmtpSetup] = useState(false);
  // authentication
  const [isEnabled, setIsEnabled] = useState(false);

  const handleToggle = () => {
    setIsEnabled((prev) => !prev);
  };

  const [logoPreview, setLogoPreview] = useState<string>("")

  const [formData, setFormData] = useState<CompanyPayload>({
    account_code: "",
    garage_code: "",
    email: "",
    mobile: "",
    address: "",
    pin_address: "",
    description: "",
    logo: null
  })

  useEffect(() => {
    axiosAuth.get("/companies").then((res) => {
      const user = res.data.data
      setData(user)
      setFormData({
        account_code: user.account_code || "",
        garage_code: user.garage_code || "",
        email: user.email || "",
        mobile: user.mobile || "",
        address: user.address || "",
        pin_address: user.pin_address || "",
        description: user.description || "",
        logo: user.logo || ""
      })
    })
  }, [axiosAuth])


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) return

    setFormData((prev) => ({
      ...prev,
      logo: file
    }))

    const preview = URL.createObjectURL(file)
    setLogoPreview(preview)
  }

  const handleSubmit = async () => {
    const payload = new FormData()

    payload.append("account_code", formData.account_code)
    payload.append("garage_code", formData.garage_code)
    payload.append("email", formData.email)
    payload.append("mobile", formData.mobile)
    payload.append("address", formData.address)
    payload.append("pin_address", formData.pin_address)
    payload.append("description", formData.description)

    if (formData.logo) {
      payload.append("file", formData.logo)
    }

    await axiosAuth.post("/companies", payload)
    toast.success("Company updated successfully")
  }



  return (
    <div className="container mx-auto mt-6 md:mt-0">
      <h1 className="text-xl mb-6 font-medium">Main Settings</h1>
      <Tabs
        defaultValue="notifications"
        className="lg:flex lg:flex-row gap-6 setting_wrapper"
      >
        {/* sidebar */}
        <aside className="sidebar bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-8">
          <TabsList
            className="flex flex-col 
          p-0 bg-transparent! w-full space-y-6 items-start"
          >
            {/* personal */}
            <div className="w-full">
              <p className="text-sm font-semibold uppercase mb-2.5 text-black">
                Personal
              </p>
              <div className="space-y-1">
                <TabsTrigger
                  value="notifications"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <IoMdNotifications /> Notifications
                  </p>
                </TabsTrigger>
                <TabsTrigger
                  value="security"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  {" "}
                  <p className="flex items-center gap-2">
                    <IoIosLock /> Security
                  </p>{" "}
                </TabsTrigger>
              </div>
            </div>
            {/* organization */}
            <div className="w-full">
              <p className="text-sm font-semibold uppercase mb-2.5 text-black">
                Organization
              </p>
              <div className="space-y-1">
                <TabsTrigger
                  value="company"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <PiBuildingOfficeFill />
                    Company
                  </p>
                </TabsTrigger>
                <TabsTrigger
                  value="billing"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <IoDocumentText />
                    Billing & plans
                  </p>
                </TabsTrigger>
                <TabsTrigger
                  value="branches"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <IoIosPeople />
                    Branches
                  </p>
                </TabsTrigger>
                <TabsTrigger
                  value="integrations"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <PiPlugsConnectedFill />
                    Integrations
                  </p>
                </TabsTrigger>
              </div>
            </div>
            {/* others */}
            <div className="w-full">
              <p className="text-sm font-semibold uppercase mb-2.5 text-black">
                Others
              </p>
              <div className="space-y-1">
                <TabsTrigger
                  value="invoice template"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <PiInvoiceFill />
                    Invoice template
                  </p>
                </TabsTrigger>
                <TabsTrigger
                  value="mpi template"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <RiListCheck3 />
                    MPI template
                  </p>
                </TabsTrigger>
                <TabsTrigger
                  value="date_and_currency"
                  className="cursor-pointer w-full text-left items-start justify-start rounded data-[state=active]:bg-primary border-0 data-[state=active]:text-white py-2 px-4 hover:bg-primary/35"
                >
                  <p className="flex items-center gap-2">
                    <HiCalendarDateRange />
                    Dates & Currency
                  </p>
                </TabsTrigger>
              </div>
            </div>
            {/* profile */}
            <div className="w-full">
              <div
                // variant="ghost"
                className="relative h-9 rounded-full hover:bg-transparent p-0 flex items-center gap-1.5 cursor-pointer"
                aria-label="User menu"
              >
                <Avatar>
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                    className="grayscale"
                  />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-(--grayV) text-[13px] font-medium">
                    Justus Maina
                  </p>
                  <span className="text-(--grayV) text-[11px] block">
                    Developer
                  </span>
                </div>
              </div>
            </div>
          </TabsList>
        </aside>
        {/* right tabs content */}
        <div className="right_content">
          {/* notifications */}
          <TabsContent value="notifications">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* email */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <FaEnvelope />
                    </span>{" "}
                    Email
                  </p>
                  <div className="flex items-center gap-4">
                    <FieldLabel
                      htmlFor="product-update"
                      className="cursor-pointer"
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>Product updates</FieldTitle>
                          <FieldDescription>
                            News, announcements, and product updates.
                          </FieldDescription>
                        </FieldContent>
                        <Switch id="product-update" />
                      </Field>
                    </FieldLabel>
                  </div>
                  <div className="flex items-center gap-4">
                    <FieldLabel
                      htmlFor="security-updates"
                      className="cursor-pointer"
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>Security updates</FieldTitle>
                          <FieldDescription>
                            Important notifications about your account security.
                          </FieldDescription>
                        </FieldContent>
                        <Switch id="security-updates" />
                      </Field>
                    </FieldLabel>
                  </div>
                </Card>
                {/* phone */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <FiPhone />
                    </span>{" "}
                    Phone
                  </p>
                  <div className="flex items-center gap-4">
                    <FieldLabel
                      htmlFor="transactional-update"
                      className="cursor-pointer"
                    >
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>Transactional updates</FieldTitle>
                          <FieldDescription>
                            News, announcements, and product updates.
                          </FieldDescription>
                        </FieldContent>
                        <Switch id="transactional-update" />
                      </Field>
                    </FieldLabel>
                  </div>
                </Card>
                {/* phone */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <FaGlobe />
                    </span>{" "}
                    Web
                  </p>
                  <div className="flex items-center gap-4">
                    <FieldLabel htmlFor="web-push" className="cursor-pointer">
                      <Field orientation="horizontal">
                        <FieldContent>
                          <FieldTitle>Web Push</FieldTitle>
                          <FieldDescription>
                            Important notifications about your account activity.
                          </FieldDescription>
                        </FieldContent>
                        <Switch id="web-push" />
                      </Field>
                    </FieldLabel>
                  </div>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
          {/* security */}
          <TabsContent value="security">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Security</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* Change password */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <MdOutlineWifiPassword />
                    </span>{" "}
                    Change password
                  </p>
                  {/* Old Password */}
                  <div className="relative">
                    <label
                      htmlFor="oldPassword"
                      className="text-[13px] mb-1.5 block"
                    >
                      Old Password *
                    </label>

                    <Input
                      type={showOld ? "text" : "password"}
                      id="oldPassword"
                      placeholder="Old Password"
                      {...register("oldPassword", {
                        required: "Old password is required",
                      })}
                      className="text-[12px] sm:text-sm w-full"
                    />

                    <button
                      type="button"
                      onClick={() => setShowOld(!showOld)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-[13px]"
                    >
                      {showOld ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                    {errors.oldPassword && (
                      <p className="text-xs text-primary mt-1">
                        {errors.oldPassword.message}
                      </p>
                    )}
                  </div>
                  {/* New Password */}
                  <div className="relative">
                    <label
                      htmlFor="newPassword"
                      className="text-[13px] mb-1.5 block"
                    >
                      New Password *
                    </label>

                    <Input
                      type={showNew ? "text" : "password"}
                      id="newPassword"
                      placeholder="New Password"
                      {...register("newPassword", {
                        required: "New password is required",
                        minLength: {
                          value: 6,
                          message: "Minimum 6 characters",
                        },
                      })}
                      className="text-[12px] sm:text-sm w-full"
                    />

                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-[13px]"
                    >
                      {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                    {errors.newPassword && (
                      <p className="text-xs text-primary mt-1">
                        {errors.newPassword.message}
                      </p>
                    )}
                  </div>
                  {/* Confirm Password */}
                  <div className="relative">
                    <label
                      htmlFor="confirmPassword"
                      className="text-[13px] mb-1.5 block"
                    >
                      Confirm Password *
                    </label>

                    <Input
                      type={showConfirm ? "text" : "password"}
                      id="confirmPassword"
                      placeholder="Confirm Password"
                      {...register("confirmPassword", {
                        required: "Confirm password is required",
                        validate: (value) =>
                          value === newPassword || "Passwords do not match",
                      })}
                      className="text-[12px] sm:text-sm w-full"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-[13px]"
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                    {errors.confirmPassword && (
                      <p className="text-xs text-primary mt-1">
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                  {/* submit btn */}
                  <div className="flex justify-end">
                    <Button>Update Password</Button>
                  </div>
                </Card>
                {/* Multi Factor Authentication */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <SiAegisauthenticator />
                    </span>{" "}
                    Multi Factor Authentication
                  </p>
                  <div>
                    {/* Status */}
                    <div className="flex items-center gap-2 mb-4">
                      {/* Circle */}
                      <span
                        className={`w-3 h-3 rounded-full ${isEnabled ? "bg-green-500" : "bg-red-500"
                          }`}
                      ></span>

                      {/* Text */}
                      <p className="font-medium">{isEnabled ? "On" : "Off"}</p>
                    </div>

                    <p className="text-sm font-medium mb-2">
                      Email Authentication
                    </p>

                    <span className="text-sm text-muted-foreground block">
                      Two Factor Authentication, or 2FA, is an extra layer of
                      protection used to ensure the security of online accounts
                      beyond just a username and password.
                    </span>

                    <div className="mt-4">
                      <Button onClick={handleToggle}>
                        {isEnabled ? "Disable" : "Set Up"}
                      </Button>
                    </div>
                  </div>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
          {/* company */}
          <TabsContent value="company">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Company</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* Change password */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <PiBuildingOfficeFill />
                    </span>{" "}
                    Company Information
                  </p>
                  {/* Account Code */}
                  <div className="relative">
                    <label
                      htmlFor="accountCode"
                      className="text-[13px] mb-1.5 block"
                    >
                      Account Code *
                    </label>

                    <Input
                      type="text"
                      placeholder="PGL"
                      id="accountCode"
                      value={data?.account_code || ""}
                      onChange={handleChange}
                      disabled
                      className="text-[12px] sm:text-sm w-full"
                    />
                  </div>
                  {/* Garage Code */}
                  <div className="relative">
                    <label
                      htmlFor="garageCode"
                      className="text-[13px] mb-1.5 block"
                    >
                      Garage Code *
                    </label>

                    <Input
                      type="text"
                      placeholder="Garage Code"
                      value={formData.garage_code}
                      name="garage_code"
                      onChange={handleChange}
                      id="garageCode"
                      className="text-[12px] sm:text-sm w-full"
                    />
                  </div>
                  {/* Email Address */}
                  <div className="relative">
                    <label
                      htmlFor="emailAddress"
                      className="text-[13px] mb-1.5 block"
                    >
                      Email Address *
                    </label>

                    <Input
                      type="email"
                      placeholder="Enter Email"
                      value={formData.email}
                      name="email"
                      onChange={handleChange}
                      id="emailAddress"
                      className="text-[12px] sm:text-sm w-full"
                    />
                  </div>
                  {/* Mobile */}
                  <div className="relative">
                    <label
                      htmlFor="mobile"
                      className="text-[13px] mb-1.5 block"
                    >
                      Mobile *
                    </label>

                    <Input
                      type="number"
                      placeholder="Enter Mobile"
                      value={formData.mobile}
                      name="mobile"
                      onChange={handleChange}
                      id="mobile"
                      className="text-[12px] sm:text-sm w-full"
                    />
                  </div>
                  {/* Business Address */}
                  <div className="relative">
                    <label
                      htmlFor="businessAddress"
                      className="text-[13px] mb-1.5 block"
                    >
                      Business Address *
                    </label>

                    <Input
                      type="text"
                      placeholder="Enter Business Address"
                      value={formData.address}
                      name="address"
                      onChange={handleChange}
                      id="businessAddress"
                      className="text-[12px] sm:text-sm w-full"
                    />
                  </div>
                  {/* Business pin Address */}
                  <div className="relative">
                    <label
                      htmlFor="businessPinAddress"
                      className="text-[13px] mb-1.5 block"
                    >
                      Business Pin Address *
                    </label>

                    <Input
                      type="text"
                      placeholder="Enter Business Pin Number"
                      id="businessPinAddress"
                      value={formData.pin_address}
                      name="pin_address"
                      onChange={handleChange}
                      className="text-[12px] sm:text-sm w-full"
                    />
                  </div>
                  {/* Description */}
                  <div className="relative">
                    <label
                      htmlFor="description"
                      className="text-[13px] mb-1.5 block"
                    >
                      Description *
                    </label>
                    <Textarea
                      value={formData.description}
                      name="description"
                      onChange={handleChange}
                      placeholder="Type your message here."
                    />
                    {/* <textarea
                      placeholder="Description"
                      id="description"
                      className="text-[12px] sm:text-sm w-full"
                    /> */}
                  </div>
                  {/* Upload Area */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <label
                      htmlFor="comment-files"
                      className="border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center gap-2 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
                    >
                      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-primary text-xl">
                        +
                      </div>

                      <h4 className="font-medium text-gray-900">
                        Select files
                      </h4>

                      <p className="text-sm text-gray-500">
                        Drop files{" "}
                        <span className="text-red-500 underline">browse</span>{" "}
                        through your machine
                      </p>

                      {/* Hidden Input */}
                      <input
                        id="comment-files"
                        type="file"
                        multiple
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                    {/* logo */}
                    <div>
                      <img
                        src={logoPreview || `${import.meta.env.VITE_IMAGE_BASE_URL}${data?.file}`}
                        alt="logo"
                      />
                    </div>
                  </div>
                  {/* submit btn */}
                  <div>
                    <Button onClick={handleSubmit}>Save</Button>
                  </div>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
          {/* billing */}
          <TabsContent value="billing">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Billing & Plans</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* current plan */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <p className="font-medium flex items-center gap-2">
                    {" "}
                    <span className="min-w-8 min-h-8 bg-primary rounded-full flex items-center justify-center text-white">
                      <IoDocumentText />
                    </span>{" "}
                    <div>
                      <p>Current plan</p>
                      <span className="text-[13px] text-gray-400">
                        Your subscription is ACTIVE.You have 3 days left
                      </span>
                    </div>
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border border-primary rounded-md">
                    <div className="text-center sm:text-left">
                      <p className="text-2xl text-primary mb-6 flex items-center sm:items-start justify-center sm:justify-start">
                        <IoShapesOutline />
                      </p>
                      <span className="block font-medium mb-1">
                        Business Starter
                      </span>
                      <h3 className="font-medium text-xl flex items-center gap-2">
                        KSh18000.00
                        <span className="text-sm text-gray-400">/mo</span>
                      </h3>
                    </div>
                    <div>
                      <p className="bg-green-500 text-white py-1.5 px-4 rounded-full">
                        Current
                      </p>
                    </div>
                  </div>
                </Card>
                {/* Billing details */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium flex items-center gap-2">
                      {" "}
                      <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <CiMoneyBill />
                      </span>{" "}
                      Billing details
                    </p>
                    <button
                      className="cursor-pointer"
                      onClick={() => setBilling(true)}
                    >
                      <FiEdit size={18} color="#f04438" />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <Table className="border">
                      <TableBody>
                        {billings.map((item) => (
                          <TableRow key={item.Name}>
                            <TableCell className="font-medium">
                              {item.Name}
                            </TableCell>
                            <TableCell>{item.content}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>

                {/* Invoice history */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium flex items-center gap-2">
                      {" "}
                      <span className="min-w-8 min-h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <IoDocumentText />
                      </span>{" "}
                      <div>
                        <p>Invoice history</p>
                        <span className="text-[13px] text-gray-400">
                          If you've just made a payment, it may take a few hours
                          for it to appear in the table below.
                        </span>
                      </div>
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Table className="border">
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">
                            Start Date
                          </TableHead>
                          <TableHead>Expire Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead className="text-right"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {invoices.slice(0, 3).map((invoice, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">
                              {invoice.start}
                            </TableCell>
                            <TableCell>{invoice.end}</TableCell>
                            <TableCell>{invoice.amount}</TableCell>
                            <TableCell className="text-right">
                              <button className="text-primary cursor-pointer">
                                {invoice.download}
                              </button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
          {/* branches */}
          <TabsContent value="branches">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Branches</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* current plan */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="font-medium flex items-center gap-2">
                      {" "}
                      <span className="min-w-8 min-h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <IoIosPeople />
                      </span>{" "}
                      Specify the service centers that you have
                    </p>
                    <Button
                      className="cursor-pointer"
                      onClick={() => setCreateBranch(true)}
                    >
                      Add New Branch
                    </Button>
                  </div>
                  <Table className="border">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Branch</TableHead>
                        <TableHead>Currency</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {branches.map((item) => (
                        <TableRow key={item.name}>
                          <TableCell className="font-medium">
                            {item.name}{" "}
                            <span className="text-[13px] text-white py-0.5 px-4 rounded-full bg-green-500 ml-2">
                              Active
                            </span>
                          </TableCell>
                          <TableCell>{item.currency}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <button>
                                <FaEdit size={18} className="transition hover:text-primary cursor-pointer" />
                              </button>
                              <button>
                                <FaBan size={18} className="transition hover:text-primary cursor-pointer" />
                              </button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
          {/* integrations */}
          <TabsContent value="integrations">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Integrations</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* current plan */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium flex items-center gap-2">
                      {" "}
                      <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <PiPlugsConnectedFill />
                      </span>{" "}
                      Setup Integrations
                    </p>
                  </div>
                  <Table className="border">
                    <TableBody>
                      {/* m-pesa  */}
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <div className="w-14 h-14 rounded-full p-2 border border-[#e5e5e5]">
                              <img src={Mpessa} alt="icon" className="w-full h-full" />
                            </div>
                            <div>
                              <p className="text-sm font-medium mb-1">M-PESA</p>
                              <span className="text-[13px] text-(--grayV)">Simplify transactions with M-PESA for seamless financial management</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button onClick={() => setMpesaSetup(true)}>
                            Set Up <FiPlus />
                          </Button>
                        </TableCell>
                      </TableRow>
                      {/* Sms  */}
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <div className="w-14 h-14 rounded-full p-2 border border-[#e5e5e5]">
                              <img src={SMS} alt="icon" className="w-full h-full" />
                            </div>
                            <div>
                              <p className="text-sm font-medium mb-1">SMS</p>
                              <span className="text-[13px] text-(--grayV)">Efficient communication through SMS for reliable message delivery</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button onClick={() => setSmsSetup(true)}>
                            Set Up <FiPlus />
                          </Button>
                        </TableCell>
                      </TableRow>
                      {/* SMTP  */}
                      <TableRow>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <div className="w-14 h-14 rounded-full p-2 border border-[#e5e5e5]">
                              <img src={SMTP} alt="icon" className="w-full h-full" />
                            </div>
                            <div>
                              <p className="text-sm font-medium mb-1">SMTP</p>
                              <span className="text-[13px] text-(--grayV)">Integrate SMTP for streamlined email communication in-app</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button onClick={() => setSmtpSetup(true)}>
                            Set Up <FiPlus />
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
          {/* date_and_currency */}
          <TabsContent value="date_and_currency">
            <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
              <CardHeader>
                <CardTitle>Date And Currency</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm space-y-6">
                {/* Date Formate */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium flex items-center gap-2">
                      {" "}
                      <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <HiCalendarDateRange />
                      </span>{" "}
                      Date Formate
                    </p>
                  </div>

                  <div className="grid grid-cols-1">
                    {/* Date Formate */}
                    <div>
                      <label className="mb-1 block">Date Formate <span className="text-primary">*</span></label>
                      <Select defaultValue="March 1, 2026">
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="long_date">March 1, 2026</SelectItem>
                            <SelectItem value="short_date">03/1/2026</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <p className="text-sm font-medium mt-6">Fiscal Year End</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Month */}
                    <div>
                      <label className="mb-1 block">Month <span className="text-primary">*</span></label>
                      <Select defaultValue="January">
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="January">January</SelectItem>
                            <SelectItem value="February">February</SelectItem>
                            <SelectItem value="March">March</SelectItem>
                            <SelectItem value="April">April</SelectItem>
                            <SelectItem value="May">May</SelectItem>
                            <SelectItem value="June">June</SelectItem>
                            <SelectItem value="July">July</SelectItem>
                            <SelectItem value="August">August</SelectItem>
                            <SelectItem value="September">September</SelectItem>
                            <SelectItem value="October">October</SelectItem>
                            <SelectItem value="November">November</SelectItem>
                            <SelectItem value="December">December</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                    {/* Date */}
                    <div>
                      <label className="mb-1 block">Date <span className="text-primary">*</span></label>
                      <Select defaultValue="1">
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="4">4</SelectItem>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="6">6</SelectItem>
                            <SelectItem value="7">7</SelectItem>
                            <SelectItem value="8">8</SelectItem>
                            <SelectItem value="9">9</SelectItem>
                            <SelectItem value="10">10</SelectItem>
                            <SelectItem value="11">11</SelectItem>
                            <SelectItem value="12">12</SelectItem>
                            <SelectItem value="13">13</SelectItem>
                            <SelectItem value="14">14</SelectItem>
                            <SelectItem value="15">15</SelectItem>
                            <SelectItem value="16">16</SelectItem>
                            <SelectItem value="17">17</SelectItem>
                            <SelectItem value="18">18</SelectItem>
                            <SelectItem value="19">19</SelectItem>
                            <SelectItem value="20">20</SelectItem>
                            <SelectItem value="21">21</SelectItem>
                            <SelectItem value="22">22</SelectItem>
                            <SelectItem value="23">23</SelectItem>
                            <SelectItem value="24">24</SelectItem>
                            <SelectItem value="25">25</SelectItem>
                            <SelectItem value="26">26</SelectItem>
                            <SelectItem value="27">27</SelectItem>
                            <SelectItem value="28">28</SelectItem>
                            <SelectItem value="29">29</SelectItem>
                            <SelectItem value="30">30</SelectItem>
                            <SelectItem value="31">31</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Card>
                {/* Business Currency */}
                <Card className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded px-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium flex items-center gap-2">
                      {" "}
                      <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <BsCurrencyDollar />
                      </span>{" "}
                      Business Currency
                    </p>
                  </div>

                  <div className="grid grid-cols-1">
                    {/* Currency */}
                    <div>
                      <label className="mb-1 block">Currency <span className="text-primary">*</span></label>
                      <Select defaultValue="KES">
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="long_date">KES</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Card>
                <div className="flex justify-end">
                  <Button>Save</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>

      {/* all modals below */}

      {/* billings and plans modal */}
      <SecondaryModal
        isOpen={billing}
        setIsOpen={setBilling}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <BillingAndPlansModal
          handleClose={() => setBilling(false)}
        ></BillingAndPlansModal>
      </SecondaryModal>

      {/* create branches modal */}
      <SecondaryModal
        isOpen={createBranch}
        setIsOpen={setCreateBranch}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <CreateBranchModal
          handleClose={() => setCreateBranch(false)}
        ></CreateBranchModal>
      </SecondaryModal>

      {/* M-pesa Setup Modal */}
      <SecondaryModal
        isOpen={mpesaSetup}
        setIsOpen={setMpesaSetup}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <MpesaSetupModal
          handleClose={() => setMpesaSetup(false)}
        ></MpesaSetupModal>
      </SecondaryModal>

      {/* SMS Setup Modal */}
      <SecondaryModal
        isOpen={smsSetup}
        setIsOpen={setSmsSetup}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <SmsSetupModal
          handleClose={() => setSmsSetup(false)}
        ></SmsSetupModal>
      </SecondaryModal>

      {/* SMTP Setup Modal */}
      <SecondaryModal
        isOpen={smtpSetup}
        setIsOpen={setSmtpSetup}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <SmtpSetupModal
          handleClose={() => setSmtpSetup(false)}
        ></SmtpSetupModal>
      </SecondaryModal>
    </div>
  );
};

export default Settings;
