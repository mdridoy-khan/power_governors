import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "../ui/button"
import { EditIcon } from "lucide-react"
import { FaRegTrashAlt } from "react-icons/fa"
import useAuthAxios from "@/hooks/useAuthAxios"
import { toast } from "react-toastify"
import { useState } from "react"

type User = {
  avatar?: string
  name?: string
}

type RoleCardProps = {
  id: number
  name: string
  users_count: number
  avatars: User[]
  setAddRoleMember: React.Dispatch<React.SetStateAction<boolean>>;
  setUpdateRoleOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedRoleId: React.Dispatch<React.SetStateAction<number | null>>;
}

const RoleCard = ({
  id,
  name: title,
  users_count: accountCount,
  avatars,
  setUpdateRoleOpen,
  setSelectedRoleId
}: RoleCardProps) => {
  const visibleUsers = avatars.slice(0, 2)

  const extraUsers = accountCount - visibleUsers.length

  const axiosAuth = useAuthAxios();

  const [deleteCard, setDeleteCard] = useState(false);


  const handleDelete = async (id: number) => {
    try {
      await axiosAuth.delete(`/roles/${id}`);
      toast.success("Role deleted successfully");

      setDeleteCard(true);
    } catch (error) {
      console.log(error);
    }
  };


  if (deleteCard) return null;

  return (
    <div className='bg-white border border-(--border100) shadow-[1px_1px_7px_rgba(154,154,204,0.1)] rounded p-4'>

      <div className='flex items-center justify-between mb-4'>
        <span className='text-[13px] text-(--grayV) font-medium'>
          {accountCount} ACCOUNTS
        </span>

        <div className="flex items-center -space-x-3">

          {visibleUsers.map((user, index) => (
            <Avatar
              key={index}
              className="border-2 border-white relative z-10"
            >
              {user?.avatar && (
                <AvatarImage src={user.avatar} alt={user.name || "User"} />
              )}

              <AvatarFallback>
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          ))}

          {(accountCount === 0 || extraUsers > 0) && (
            <div className="relative z-20 flex items-center justify-center w-8 h-8 text-sm font-semibold bg-gray-200 rounded-full border-2 border-white">
              {accountCount === 0 ? 0 : `+${extraUsers}`}
            </div>
          )}

        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h4 className='font-semibold mb-1'>{title}</h4>
          <span className='block text-sm text-primary'>Default Permissions</span>
        </div>

        <div className="flex items-center justify-between gap-1">
          <Button
            className="text-[13px] h-7 w-7 rounded"
            onClick={() => {
              setSelectedRoleId(id);
              setUpdateRoleOpen(true);
            }}
          >
            <EditIcon />
          </Button>
          <Button
            className="text-[13px] h-7 w-7 rounded"
            onClick={() => handleDelete(id)}
          >
            <FaRegTrashAlt />
          </Button>
        </div>
      </div>

    </div>
  )
}

export default RoleCard