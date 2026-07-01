import ProfileImage from "../assets/profile/avatar.avif";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import { HiEnvelope } from "react-icons/hi2";

import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineSettings } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import useAuthAxios from "@/hooks/useAuthAxios";
import { useEffect, useState } from "react";
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";

interface User {
  name?: string
  avatar?: string
  status?: string
  email?: string
  number?: string
  country?: string
}

const Account = () => {
  const axiosAuth = useAuthAxios()

  const [data, setData] = useState<User>({})
  const [isLoading, setIsLoading] = useState(true)

  const [form, setForm] = useState({
    name: "",
    country: "",
    email: "",
    number: ""
  })

  const [avatarFile, setAvatarFile] = useState<File | null>(null)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosAuth.get("/profile")
        const user = res.data.data

        setData(user)

        setForm({
          name: user.name || "",
          country: user.country || "",
          email: user.email || "",
          number: user.number || ""
        })
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProfile()
  }, [axiosAuth])

  const { name, avatar, status, email, number, country } = data

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))
  }


  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setAvatarFile(file)

    const preview = URL.createObjectURL(file)

    setData((prev) => ({
      ...prev,
      avatar: preview
    }))
  }


  const handleSubmit = async () => {
    const formData = new FormData()

    formData.append("name", form.name)
    formData.append("country", form.country)
    formData.append("email", form.email)
    formData.append("number", form.number)

    if (avatarFile) {
      formData.append("avatar", avatarFile)
    }

    try {
      const res = await axiosAuth.post("/profile/update", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })

      setData(res.data.data)

      toast.success("Profile updated successfully")
    } catch (error) {
      console.error(error)
      toast.error("Something went wrong")
    }
  }

  const handleDeleteAccount = async () => {
    try {
      await axiosAuth.delete("/profile/delete")

      toast.success("Account deleted successfully")

      localStorage.removeItem("persist:auth")

      window.location.href = "/signin"
    } catch (error) {
      console.error(error)
      toast.error("Failed to delete account")
    }
  }



  if (isLoading) {
    return (
      <div className="container mx-auto mt-6">
        <div className="bg-white border rounded p-6 animate-pulse">
          <div className="flex gap-6 items-center">

            {/* avatar skeleton */}
            <div className="w-45 h-45 bg-gray-200 rounded-full"></div>

            <div className="space-y-3 w-full">
              <div className="h-5 bg-gray-200 rounded w-40"></div>
              <div className="h-4 bg-gray-200 rounded w-60"></div>
              <div className="h-4 bg-gray-200 rounded w-52"></div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto mt-6 md:mt-0">
      <h1 className="text-xl mb-6 font-medium">Profile</h1>
      <div className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded">
        {/* profile info */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 p-5">
          {/* profile image */}
          <div
            className={`w-45 h-45 rounded relative border-3  ${status === "active" ? "profile_active" : "profile_offline"
              }`}
          >
            <img
              src={avatar ? `${import.meta.env.VITE_IMAGE_BASE_URL}${avatar}` : ProfileImage}
              alt="profile image"
              className="w-full h-full rounded object-cover"
            />

            <input
              type="file"
              id="avatarUpload"
              className="hidden"
              accept="image/*"
              onChange={handleAvatarChange}
            />

            <label
              htmlFor="avatarUpload"
              className="absolute bottom-1 right-2 bg-primary text-white p-2 rounded-full cursor-pointer shadow-md hover:scale-105 transition"
            >
              <FaCamera size={14} />
            </label>
          </div>
          {/* content */}
          <div>
            <h3 className="text-xl font-medium">{name}</h3>
            {/* <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
              <span className="flex items-center gap-2 text-sm text-(--grayV)">
                <BsPersonVcard /> Frontend Developer
              </span>
              <span className="flex items-center gap-2 text-sm text-(--grayV)">
                <FaCar /> West fransisco,Alabama
              </span>
              <span className="flex items-center gap-2 text-sm text-(--grayV)">
                <FaRegFlag /> New Jersey
              </span>
            </div> */}
            <div className="flex flex-col gap-2 mt-5">
              <p className="flex items-center gap-2 text-sm text-(--grayV) font-medium">
                {" "}
                <FaPhone /> Phone:{" "}
                <span className="font-normal">{number}</span>
              </p>
              <p className="flex items-center gap-2 text-sm text-(--grayV) font-medium">
                {" "}
                <HiEnvelope /> Email:{" "}
                <span className="font-normal">{email}</span>
              </p>
              <p className="flex items-center gap-2 text-sm text-(--grayV) font-medium">
                {" "}
                <FaLocationDot /> Location{" "}
                <span className="font-normal">{country}</span>
              </p>
            </div>
          </div>
        </div>
        {/* tabs */}
        <div className="border-t border-(--border100) pb-5">
          <Tabs defaultValue="basic details" className="sm:ml-4 lg:ml-10">
            <TabsList className="mb-2 mt-4 flex flex-wrap gap-2 p-0 bg-transparent!">
              <TabsTrigger
                value="basic details"
                className="data-[state=active]:shadow-none data-[state=active]:text-primary rounded-none py-2 cursor-pointer"
              >
                Basic Details
              </TabsTrigger>
              <TabsTrigger
                value="share location"
                className="data-[state=active]:shadow-none data-[state=active]:text-primary rounded-none py-2 cursor-pointer"
              >
                Share Location
              </TabsTrigger>
              <TabsTrigger
                value="theme options"
                className="data-[state=active]:shadow-none data-[state=active]:text-primary rounded-none py-2 cursor-pointer"
              >
                Theme Options
              </TabsTrigger>
              <TabsTrigger
                value="delete account"
                className="data-[state=active]:shadow-none data-[state=active]:text-primary rounded-none py-2 cursor-pointer"
              >
                Delete Account
              </TabsTrigger>
            </TabsList>
            {/* tabs content */}
            <TabsContent
              value="basic details"
              className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-5 ml-2 mr-2 sm:mr-6 lg:mr-12"
            >
              <p className="font-medium mb-8">Basic Details</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <div>
                  <label className="text-sm font-medium">Name *</label>
                  <Input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 shadow-[1px_1px_7px_rgba(154,154,204,0.1)] border border-(--border100) p-4 rounded bg-white"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Country *</label>
                  <Input
                    name="country"
                    type="text"
                    value={form.country}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Email Address *</label>
                  <Input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Mobile *</label>
                  <Input
                    name="number"
                    type="tel"
                    value={form.number}
                    onChange={handleChange}
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-28 mt-2 rounded"
                >
                  Save
                </Button>

              </div>
            </TabsContent>

            <TabsContent
              value="share location"
              className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-5 ml-2 mr-2 sm:mr-6 lg:mr-12"
            >
              <p className="font-medium mb-8 flex items-center gap-2"> <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white"><IoLocationOutline /></span> Share Location</p>
              <div className="flex items-center gap-4">
                <FieldLabel htmlFor="switch-share" className="cursor-pointer">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Enable location sharing</FieldTitle>
                      <FieldDescription>
                        Your privacy and security are paramount. We use your location data solely to enhance your app experience, ensuring tailored and reliable service without sharing it with third parties.
                      </FieldDescription>
                    </FieldContent>
                    <Switch id="switch-share" />
                  </Field>
                </FieldLabel>
              </div>
            </TabsContent>
            <TabsContent
              value="theme options"
              className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-5 ml-2 mr-2 sm:mr-6 lg:mr-12"
            >
              <p className="font-medium mb-8 flex items-center gap-2"> <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white"><MdOutlineSettings /></span>Theme Options</p>
              <div>
                <RadioGroup defaultValue="light">
                  <FieldLabel htmlFor="light" className="cursor-pointer">
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>Light Mode</FieldTitle>
                        <FieldDescription>
                          Best for bright environments
                        </FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value="light" id="light" />
                    </Field>
                  </FieldLabel>
                  <FieldLabel htmlFor="dark" className="cursor-pointer">
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>Dark Mode</FieldTitle>
                        <FieldDescription>Recommended for dark rooms</FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value="dark" id="dark" />
                    </Field>
                  </FieldLabel>
                </RadioGroup>
              </div>
            </TabsContent>
            <TabsContent
              value="delete account"
              className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-5 ml-2 mr-2 sm:mr-6 lg:mr-12"
            >
              <p className="font-medium mb-8 flex items-center gap-2"> <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white"><MdDeleteOutline /></span>Delete Account</p>

              <div className="space-y-4">
                <p className="text-sm font-medium">Delete your account and all of your source data. This is irreversible.</p>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="rounded border border-primary text-primary hover:text-white hover:bg-primary"
                    >
                      Delete Account
                    </Button>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Account</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your
                        account and remove all of your data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>

                      <AlertDialogAction
                        onClick={handleDeleteAccount}
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        Yes, Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>

            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Account;
