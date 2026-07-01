import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/utils/cn";
import { BiMoon } from "react-icons/bi";
import {
  FaBox,
  FaChartBar,
  FaDollarSign,
  FaHandshake,
  FaUsers,
  FaUsersCog,
} from "react-icons/fa";
import {
  HiChevronDown,
  HiOutlineArrowsRightLeft,
  HiOutlineClipboardDocumentList,
} from "react-icons/hi2";
import { IoAppsOutline, IoNotificationsOutline } from "react-icons/io5";
import {
  RiLogoutCircleRLine,
  RiSearch2Line,
  RiShieldCheckLine,
  RiUser3Line,
} from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";

import { useState } from "react";

import { useNavContext } from "@/context/nav-context";
import { Folder, Grid, Mail, ShoppingCart, X } from "lucide-react";
import useAuthAxios from "@/hooks/useAuthAxios";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { clearAuth } from "@/lib/redux/features/auth-slice";

const notifications = [
  {
    id: 1,
    title: "New Files available",
    time: "10 hours ago",
    icon: <Folder className="h-5 w-5 text-white" />,
    bg: "bg-pink-500",
    unread: true,
  },
  {
    id: 2,
    title: "Updates available",
    time: "2 days ago",
    icon: <Grid className="h-5 w-5 text-white" />,
    bg: "bg-purple-500",
    unread: true,
  },
  {
    id: 3,
    title: "New order received",
    time: "1 hour ago",
    icon: <ShoppingCart className="h-5 w-5 text-white" />,
    bg: "bg-teal-500",
    unread: false,
  },
  {
    id: 4,
    title: "New review received",
    time: "1 day ago",
    icon: <Mail className="h-5 w-5 text-white" />,
    bg: "bg-orange-500",
    unread: false,
  },
];

const locations = ["PGL - HQ", "PGL - MOMBASA"];

interface HeaderProps {
  isCollapsed: boolean;
  toggleCollapse: () => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Header = ({
  isCollapsed,
  toggleCollapse,
  isOpen,
  toggleSidebar,
}: HeaderProps) => {
  const unreadCount = notifications.filter((n) => n.unread).length;
  const [selected, setSelected] = useState("PGL - HQ");
  const { setActiveNav } = useNavContext();
  const navigate = useNavigate();
  const axios = useAuthAxios();
  const dispatch = useDispatch();

  const handleLogOut = async () => {
    try {
      await axios.post("/logout");
      dispatch(clearAuth());
      toast.success("Logged out successfully");
      navigate("/signin");
    } catch (error) {
      console.log(error);
      dispatch(clearAuth());
      toast.success("Logged out successfully");
      navigate("/signin");
    }
  };

  const apps = [
    {
      id: 1,
      title: "CUSTOMERS",
      subtitle: "CRM",
      icon: <FaUsers className="h-5 w-5 transition-all hover:text-white" />,
      path: "/app/customer",
      onClick: () => setActiveNav("customer"),
    },
    {
      id: 2,
      title: "INVENTORY",
      subtitle: " MANAGEMENT",
      icon: <FaBox className="h-5 w-5 transition-all hover:text-white" />,
      path: "/app/inventory/products",
      onClick: () => setActiveNav("inventory"),
    },
    {
      id: 3,
      title: " ACCOUNTS",
      subtitle: "MANAGEMENT",
      icon: (
        <FaDollarSign className="h-5 w-5 transition-all hover:text-white" />
      ),
      path: "/app/inventory/transactions",
      onClick: () => setActiveNav("accounts"),
    },
    {
      id: 4,
      title: "TEAM",
      subtitle: "MANAGEMENT",
      icon: <FaUsersCog className="h-5 w-5 transition-all hover:text-white" />,
      path: "/app/inventory/team",
      onClick: () => setActiveNav("team"),
    },
    {
      id: 5,
      title: "REPORTS",
      subtitle: "ANALYSIS",
      icon: <FaChartBar className="h-5 w-5 transition-all hover:text-white" />,
      path: "/app/inventory/reports",
      onClick: () => setActiveNav("reports"),
    },
    {
      id: 6,
      title: "DEALERS",
      subtitle: "PARTNERSHIPS",
      icon: <FaHandshake className="h-5 w-5 transition-all hover:text-white" />,
      path: "/app/inventory/dealers",
      onClick: () => setActiveNav("dealers"),
    },
    // {
    //   id: 7,
    //   title: "MARKETPLACE",
    //   subtitle: "LEADS",
    //   icon: <FaShoppingCart className="h-5 w-5 transition-all hover:text-white" />,
    //   path: "/app/inventory/marketplace",
    //   onClick: () => setActiveNav("marketplace"),
    // },
  ];

  return (
    <header className="h-16 bg-white flex items-center justify-between px-4 sm:px-6 sticky top-0 left-0 right-0 z-30 md:static md:z-20 border-b border-(--border100) shadow-[0_7px_26px_rgba(154,154,204,0.1)]">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={
            isCollapsed || !isOpen ? "Expand sidebar" : "Collapse sidebar"
          }
          onClick={() => {
            if (window.innerWidth < 768) {
              toggleSidebar();
            } else {
              toggleCollapse();
            }
          }}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center",
            "bg-primary text-white hover:bg-primary/90 transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 cursor-pointer",
          )}
        >
          <HiOutlineArrowsRightLeft
            size={18}
            className={cn((isCollapsed || !isOpen) && "rotate-180")}
          />
        </button>

        <div className="relative hidden lg:block">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-transparent focus-within:bg-white focus-within:border-primary focus-within:shadow-sm hover:bg-gray-50 transition-all">
            <RiSearch2Line size={18} color="#8a94a6" />
            <input
              type="search"
              placeholder="Search..."
              className="bg-transparent border-none! outline-none text-sm placeholder:text-gray w-48 lg:w-64"
              aria-label="Search dashboard"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="hidden xl:block rounded-[5px] py-1 px-2 relative z-30 bg-white border border-(--border100) cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/20 text-primary">
                  <HiOutlineClipboardDocumentList size={16} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-(--slateV)">
                    POWER GOVERNORS LIMITED
                  </p>

                  <p className="mt-0.5 text-[12px] font-medium text-primary">
                    {selected}
                  </p>
                </div>

                <HiChevronDown size={14} className="text-slate-500" />
              </div>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="start" className="w-57.5 p-1">
            {locations.map((item) => (
              <DropdownMenuItem
                key={item}
                onClick={() => setSelected(item)}
                className={`flex items-center gap-2 text-[12px] cursor-pointer ${
                  selected === item ? "bg-muted font-medium" : ""
                }`}
              >
                <HiOutlineClipboardDocumentList size={14} />
                {item}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <button className="cursor-pointer">
          <BiMoon size={20} />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="cursor-pointer">
              <IoAppsOutline size={20} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-80 max-h-87.5 overflow-y-auto p-4 shadow-[0_0.25rem_0.625rem_hsla(0,0%,8%,0.1)] border border-(--border100) border-border/50 scrollbar-hide"
          >
            <DropdownMenuLabel className="text-base tracking-wider uppercase px-1">
              Apps
            </DropdownMenuLabel>

            <div className="grid grid-cols-2 gap-3 mt-2">
              {apps.map((app) => (
                <Link key={app.id} to={app.path} onClick={app.onClick}>
                  <DropdownMenuItem
                    key={app.id}
                    className="group flex flex-col items-center justify-center p-3 rounded-md cursor-pointer border border-transparent hover:border-border hover:bg-accent transition-all duration-200"
                  >
                    <div className="h-10 w-10 rounded-lg bg-muted/50 text-muted-foreground flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {app.icon}
                    </div>
                    <div className="flex flex-col items-center justify-center gap-0.5">
                      <span className="text-[12px] font-medium block text-foreground leading-tight">
                        {app.title}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-medium tracking-wide">
                        {app.subtitle}
                      </span>
                    </div>
                  </DropdownMenuItem>
                </Link>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative cursor-pointer">
              <IoNotificationsOutline size={20} />

              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-1 flex h-4 w-4 items-center justify-center">
                  {/* Pulse ring */}
                  <span className="absolute h-full w-full rounded-full bg-primary notification-pulse" />

                  {/* Count badge */}
                  <span className="relative z-10 h-3 w-3 rounded-full bg-primary text-[8px] text-white flex items-center justify-center font-medium">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                </span>
              )}
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-80 rounded-md p-0 shadow-[0_0.25rem_0.625rem_hsla(0,0%,8%,0.1)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h3 className="text-base font-medium">Notifications</h3>
              {unreadCount > 0 && (
                <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600">
                  {unreadCount} Unread
                </span>
              )}
            </div>

            {/* Notification List */}
            <div className="max-h-[360px] overflow-y-auto">
              {notifications.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  className={cn(
                    "flex items-start gap-3 px-4 py-3 rounded-none cursor-pointer border-b last:border-b-0 group",
                    item.unread && "bg-blue-50/50",
                  )}
                >
                  {/* Icon background */}
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded bg-primary text-white",
                    )}
                  >
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 items-center min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.title}
                      </p>
                      <button
                        className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Add your delete logic here
                          console.log("Delete notification", item.id);
                        }}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <span>{item.time}</span>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>

            <DropdownMenuSeparator />

            {/* Footer */}
            <button
              className="justify-center py-3 text-sm font-medium text-white bg-primary rounded-br-md rounded-bl-md rounded-tr-none rounded-tl-none hover:text-white hover:bg-primary w-full cursor-pointer"
              onSelect={() => {
                // Handle "View All" click
                console.log("View all notifications");
              }}
            >
              View All
            </button>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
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
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-56 shadow-[0_0.25rem_0.625rem_hsla(0,0%,8%,0.1)]"
          >
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link to="/account" className="flex items-center w-full">
                <RiUser3Line className="mr-2 h-4 w-4" /> Account
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link to="/settings" className="flex items-center w-full">
                <RiShieldCheckLine className="mr-2 h-4 w-4" /> Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer text-primary focus:text-primary">
              <button
                onClick={handleLogOut}
                className="flex items-center gap-2 w-full cursor-pointer"
              >
                <RiLogoutCircleRLine className="mr-2 h-4 w-4" /> Logout
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
