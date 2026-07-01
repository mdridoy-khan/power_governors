import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useEffect, useState } from "react";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";

export default function AddRoleMemberModal({ handleClose }: { handleClose: any }) {
    const axiosAuth = useAuthAxios();
    const [roleName, setRoleName] = useState("");
    const [rolePermission, setRolePermission] = useState<any[]>([]);
    const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);

    const groupPermissions = (permissions: any[]) => {
        return permissions.reduce((acc: any, permission) => {
            const [group, name] = permission.name.split(".");

            if (!acc[group]) {
                acc[group] = [];
            }

            acc[group].push({
                id: permission.id,
                name: name,
                fullName: permission.name
            });

            return acc;
        }, {});
    };

    const formatLabel = (text: string) => {
        return text
            .replaceAll("_", " ")
            .replace(/\b\w/g, (l) => l.toUpperCase());
    };

    useEffect(() => {
        axiosAuth.get("/all-permissions").then((res) => {
            setRolePermission(res.data.data);
        });
    }, [])

    const groupedPermissions = groupPermissions(rolePermission);


    const handlePermissionChange = (id: number, checked: boolean) => {
        let updated;

        if (checked) {
            updated = [...selectedPermissions, id];
        } else {
            updated = selectedPermissions.filter((permId) => permId !== id);
        }

        setSelectedPermissions(updated);
    };

    const handleSave = async () => {
        const payload = {
            name: roleName,
            permissions: selectedPermissions
        };

        await axiosAuth.post("/roles", payload);
        toast.success("Role created successfully");


        handleClose();
    };


    return (
        <div className="space-y-3">
            <div className="space-y-4">
                <Input
                    placeholder="Enter role name"
                    className="w-full"
                    label="Role Name"
                    required
                    value={roleName}
                    onChange={(e) => setRoleName(e.target.value)}
                />
                <div className="space-y-6">
                    {/* CATALOGUE */}
                    <div className="">
                        {/* <p className="text-sm font-semibold my-2">CATALOGUE</p> */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {
                                Object.entries(groupedPermissions).map(([group, permissions]: any) => (
                                    <div key={group} className="mb-4">
                                        <p className="text-sm font-semibold my-2 uppercase">{group}</p>

                                        <FieldGroup>
                                            {
                                                permissions.map((permission: any) => (
                                                    <Field orientation="horizontal" key={permission.id}>
                                                        <Checkbox
                                                            id={permission.fullName}
                                                            name={permission.fullName}
                                                            checked={selectedPermissions.includes(permission.id)}
                                                            onCheckedChange={(checked) =>
                                                                handlePermissionChange(permission.id, !!checked)
                                                            }
                                                        />
                                                        <FieldLabel htmlFor={permission.fullName}>
                                                            {formatLabel(permission.name)}
                                                        </FieldLabel>
                                                    </Field>
                                                ))
                                            }
                                        </FieldGroup>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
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
    )
}
