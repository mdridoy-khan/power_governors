import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import SelectInput from "@/components/ui/select-input"
import useAuthAxios from "@/hooks/useAuthAxios"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

type Role = {
  id: number
  name: string
  users_count: number
  users: {
    id: number
    name: string
    avatar: string | null
  }[]
}

type FormState = {
  name: string
  email: string
  phone: string
  role_id?: string
  country: string
  password: string
}

type Errors = {
  name?: string
  email?: string
  phone?: string
  role_id?: string
  country?: string
  password?: string
}

export default function CreateMemberModalContents({
  handleClose,
  onCreated
}: {
  handleClose: () => void
  onCreated: () => void
}) {

  const axiosAuth = useAuthAxios()

  const [roles, setRoles] = useState<Role[]>([])
  const [errors, setErrors] = useState<Errors>({})

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    role_id: undefined,
    country: "",
    password: ""
  })

  useEffect(() => {
    axiosAuth.get("/roles").then((res) => {
      setRoles(res.data.data)
    })
  }, [axiosAuth])

  const roleOptions = roles.map((role) => ({
    value: role.name,
    label: role.name
  }))

  const handleChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({
      ...prev,
      [key]: value
    }))
    setErrors((prev) => ({
      ...prev,
      [key]: ""
    }))
  }

  const validate = () => {
    const newErrors: Errors = {}

    if (!form.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email"
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required"
    }

    if (!form.role_id) {
      newErrors.role_id = "Role is required"
    }

    if (!form.country) {
      newErrors.country = "Country is required"
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required"
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {

    if (!validate()) return

    try {

      const payload = {
        name: form.name,
        email: form.email,
        number: form.phone,
        role: form.role_id,
        country: form.country,
        password: form.password
      }

      await axiosAuth.post("/teams", payload)

      toast.success("Member created successfully")

      onCreated()
      handleClose()

    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong")
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-4">
        <Input
          placeholder="Enter name"
          label="Name"
          required
          value={form.name}
          error={errors.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("name", e.target.value)}
        />

        <Input
          placeholder="Enter email"
          label="Email"
          type="email"
          required
          value={form.email}
          error={errors.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("email", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          placeholder="Enter phone number"
          label="Phone"
          type="number"
          required
          value={form.phone}
          error={errors.phone}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("phone", e.target.value)}
        />

        <SelectInput
          label="Select Role"
          required
          options={roleOptions}
          value={form.role_id}
          error={errors.role_id}
          onChange={(value: string) => handleChange("role_id", value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <SelectInput
          label="Country"
          required
          options={[
            { value: "kenya", label: "Kenya" },
            { value: "bangladesh", label: "Bangladesh" },
            { value: "iran", label: "Iran" },
            { value: "usa", label: "USA" },
            { value: "palestine", label: "Palestine" },
            { value: "syria", label: "Syria" },
          ]}
          value={form.country}
          error={errors.country}
          onChange={(value: string) => handleChange("country", value)}
        />

        <Input
          placeholder="Enter password"
          type="password"
          label="Password"
          required
          value={form.password}
          error={errors.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("password", e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <Button
          variant="outline"
          onClick={handleClose}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          className="bg-primary"
        >
          Save
        </Button>
      </div>
    </div>
  )
}