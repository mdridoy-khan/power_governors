import SecondaryModal from "@/components/shared/secondary-modal/secondary-modal";
import CreateMemberModalContents from "@/components/team/team-modal-contents/member-modal-contents";
import TeamTable from "@/components/team/team-table";
// import { Button } from "@/components/ui/button";
import type { Member } from "@/types/team";
import { FaPlus } from "react-icons/fa6";
// import { Plus } from "lucide-react";
import TabGroup from "@/components/shared/tab-group";
import AddRoleMemberModal from "@/components/team/team-modal-contents/AddRoleMemberModal";
import FilterSelect from "@/components/ui/filter-select";
import PrimaryButton from "@/components/ui/primary-button";
import SearchBox from "@/components/ui/search-box";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useEffect, useState } from "react";
import RoleCard from "../components/team/RoleCard";
import useAuthAxios from "@/hooks/useAuthAxios";
import UpdateRoleModal from "@/components/team/team-modal-contents/UpdateRoleModal";


type Role = {
  id: number
  name: string
  users_count: number
  avatar?: string
  users: any[] | null

}

type ApiUser = {
  id: number
  name: string
  email: string
  country: string
  number: string
  avatar: string | null
  status: string
  roles: {
    id: number
    name: string
  }[]
}

export default function Team() {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [addRoleMember, setAddRoleMember] = useState(false);

  const [updateRoleOpen, setUpdateRoleOpen] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);

  const axiosAuth = useAuthAxios();
  const [roles, setRoles] = useState<Role[]>([]);

  const [search, setSearch] = useState("");

  const [members, setMembers] = useState<Member[]>([]);
  const [refresh, setRefresh] = useState(false);

  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const [statusFilter, setStatusFilter] = useState("");

  const handleStatusChange = (id: number, status: boolean) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status, isActive: status } : m
      )
    );
  };



  useEffect(() => {
    axiosAuth.get("/roles").then((res) => {
      setRoles(res.data.data);
    });

  }, [axiosAuth, addRoleMember, updateRoleOpen]);


  useEffect(() => {
    axiosAuth.get("/teams").then((res) => {
      const data = res.data.data.teams.data;

      const mapped: Member[] = data.map((user: ApiUser) => ({
        id: user.id,
        image: user.avatar,
        name: user.name,
        number: user.number,
        role: user.roles?.[0]?.name,
        isActive: user.status === "active",
        status: user.status === "active"
      }));

      setMembers(mapped);
    });
  }, [axiosAuth, createModalOpen, refresh]);

  const filteredMembers = members
    .filter((m) =>
      statusFilter === ""
        ? true
        : statusFilter === "active"
          ? m.status === true
          : m.status === false
    )
    .filter((m) =>
      search === ""
        ? true
        : m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.number.includes(search)
    );

  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage)

  const paginatedMembers = filteredMembers.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  )


  return (
    <div className=" text-black">
      <Tabs defaultValue="members" className="gap-0">
        <TabGroup
          options={[
            { label: "Members", value: "members" },
            { label: "Roles", value: "roles" }
          ]}
          containerClassName="rounded-t-none z-50"
        />
        <TabsContent value="members">
          {/* table */}
          <div className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-5">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold mb-1.5">Administrators Accounts</p>
                <span className="block text-sm text-(--grayV)">
                  Find all of your seller's administrator accounts and their associated
                  roles
                </span>
              </div>
              <PrimaryButton onClick={() => setCreateModalOpen(true)}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center">
                  <FaPlus />
                </span>
                Add New User
              </PrimaryButton>
            </div>
            <div className="relative overflow-x-auto bg-white shadow-xs rounded-base border border-default border-b-0 mt-6 rounded-t-sm">
              <div className="p-4 flex flex-col lg:flex-row gap-6 md:gap-0 lg:items-center justify-between">
                <SearchBox
                  value={search}
                  onChange={setSearch}
                />
                <div className="flex gap-4 items-center flex-wrap md:flex-nowrap">
                  <FilterSelect
                    options={[
                      { value: "banned", label: "Banned" },
                      { value: "active", label: "Active" },
                    ]}
                    label="Status"
                    value={statusFilter}
                    onChange={setStatusFilter}
                  />
                </div>
              </div>
            </div>
            {/* Header */}
            <div className="gap-4 rounded mb-4">
              {/* tabs */}
              <Tabs defaultValue="all" className="gap-0">
                <TabGroup
                  options={[
                    { label: "All", value: "all" },
                    { label: "Admin", value: "admin" },
                    { label: "Manager", value: "manager" },
                    { label: "Staff", value: "staff" },
                  ]}
                  containerClassName="rounded-t-none"
                />

                <TabsContent value="all">
                  <TeamTable
                    technicians={paginatedMembers}
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    onStatusChange={handleStatusChange}
                    onUpdated={() => setRefresh((prev) => !prev)}
                  />
                </TabsContent>

                <TabsContent value="admin">
                  <TeamTable
                    technicians={paginatedMembers.filter(
                      (m) => m.role?.toLowerCase() === "admin"
                    )}
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    onStatusChange={handleStatusChange}
                    onUpdated={() => setRefresh((prev) => !prev)}
                  />
                </TabsContent>

                <TabsContent value="manager">
                  <TeamTable
                    technicians={paginatedMembers.filter(
                      (m) => m.role?.toLowerCase() === "manager"
                    )}
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    onStatusChange={handleStatusChange}
                    onUpdated={() => setRefresh((prev) => !prev)}
                  />
                </TabsContent>

                <TabsContent value="staff">
                  <TeamTable
                    technicians={paginatedMembers.filter(
                      (m) => m.role?.toLowerCase() === "staff"
                    )}
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    onStatusChange={handleStatusChange}
                    onUpdated={() => setRefresh((prev) => !prev)}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="roles">
          {/* role create section */}
          <div className="bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-5 mb-6">
            <p className="font-semibold mb-1.5">Administrator Roles Available</p>
            <span className="block text-sm text-(--grayV)">
              A role provide access to predefined menus and features so that
              depanding on the assigned role (Super admin, Manager, Accountant) an
              administrator can have access to what he needs
            </span>

            <div className="mt-6">
              {/* data card section */}
              <div className="lg:col-span-8 xl:col-span-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {roles.map((role) => (
                    <RoleCard
                      key={role.id}
                      id={role.id}
                      name={role.name}
                      users_count={role.users_count}
                      avatars={role?.users || []}
                      setAddRoleMember={setAddRoleMember}
                      setUpdateRoleOpen={setUpdateRoleOpen}
                      setSelectedRoleId={setSelectedRoleId}
                    />
                  ))}
                  {/* button section */}
                  <div className="flex items-center justify-center h-full">
                    <PrimaryButton onClick={() => setAddRoleMember(true)}>
                      <span className="w-6 h-6 rounded-full flex items-center justify-center">
                        <FaPlus />
                      </span>
                      Add New Roles
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* create task modal */}
      <SecondaryModal
        isOpen={createModalOpen}
        setIsOpen={setCreateModalOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <CreateMemberModalContents
          handleClose={() => setCreateModalOpen(false)}
          onCreated={() => setRefresh((prev) => !prev)}
        />
      </SecondaryModal>

      {/* create role task modal */}
      <SecondaryModal
        isOpen={addRoleMember}
        setIsOpen={setAddRoleMember}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <AddRoleMemberModal handleClose={() => setAddRoleMember(false)} />

      </SecondaryModal>


      <SecondaryModal
        isOpen={updateRoleOpen}
        setIsOpen={setUpdateRoleOpen}
        icon={
          <img
            src="https://img.icons8.com/?size=48&id=20750&format=png"
            className="w-16"
          />
        }
      >
        <UpdateRoleModal
          roleId={selectedRoleId}
          handleClose={() => setUpdateRoleOpen(false)}
        />
      </SecondaryModal>
    </div>
  );
}
