
import Header from "@/components/ui/Header";
import Sidebar from "@/components/ui/Sidebar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleCollapse = () => setIsCollapsed((prev) => !prev);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isCollapsed}
        toggleSidebar={toggleSidebar}
      // toggleCollapse={toggleCollapse}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* header */}
        <Header
          isCollapsed={isCollapsed}
          toggleCollapse={toggleCollapse}
          isOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
