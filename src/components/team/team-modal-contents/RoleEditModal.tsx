import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import useAuthAxios from "@/hooks/useAuthAxios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type Role = {
  id: number;
  name: string;
};

type Team = {
  name: string;
  email: string;
  number: string;
  country: string;
  role: string;
  password: string;
};

export default function RoleEditModal({
  handleClose,
  id,
}: {
  handleClose: () => void;
  id: number | null;
}) {
  const axiosAuth = useAuthAxios();

  const [roles, setRoles] = useState<Role[]>([]);
  const [form, setForm] = useState<Team>({
    name: "",
    email: "",
    number: "",
    country: "",
    role: "",
    password: "",
  });


  useEffect(() => {
    if (!id) return;

    axiosAuth.get(`/teams/${id}`).then((res) => {
      const data = res.data.data;

      setRoles(data.roles);

      setForm({
        name: data.team.name || "",
        email: data.team.email || "",
        number: data.team.number || "",
        country: data.team.country || "",
        role: data.team.roles?.[0]?.name || "",
        password: "",
      });
    });
  }, [axiosAuth, id]);

  const handleChange = (key: keyof Team, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const validateForm = () => {

    if (form.password && form.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return false;
    }

    return true;
  };

  const handleUpdate = async () => {
    if (!id) return;

    if (!validateForm()) return;

    try {
      const payload = {
        name: form.name,
        email: form.email,
        number: form.number,
        role: form.role,
        country: form.country,
        password: form.password,
      };

      await axiosAuth.post(`/teams/${id}`, payload);

      toast.success("User updated successfully");
      handleClose();
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };
  return (
    <div className="lg:mt-8">
      <div className="space-y-3 lg:pr-6">
        <div className="grid grid-cols-2 gap-4">
          <Input
            placeholder="Enter name"
            className="w-full"
            label="Name"
            required
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />

          <Input
            placeholder="Enter email"
            className="w-full"
            label="Email"
            required
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            placeholder="Enter phone number"
            className="w-full"
            label="Phone"
            required
            value={form.number}
            onChange={(e) => handleChange("number", e.target.value)}
          />

          <SelectInput
            label="Select Role"
            required
            value={form.role}
            onChange={(v: string) => handleChange("role", v)}
            options={roles.map((r) => ({
              value: r.name,
              label: r.name,
            }))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SelectInput
            label="Country"
            required
            value={form.country}
            onChange={(v: string) => handleChange("country", v)}
            options={[
              { value: "kenya", label: "Kenya" },
              { value: "bangladesh", label: "Bangladesh" },
              { value: "iran", label: "Iran" },
              { value: "usa", label: "USA" },
              { value: "palestine", label: "Palestine" },
              { value: "syria", label: "Syria" },
            ]}
          />

          <Input
            placeholder="Enter password"
            className="w-full"
            label="Password"
            type="password"
            required
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <Button variant="outline" className="rounded" onClick={handleClose}>
          Cancel
        </Button>

        <Button
          onClick={handleUpdate}
          className="bg-primary hover:bg-primary rounded"
        >
          Save
        </Button>
      </div>
    </div>
  );
}