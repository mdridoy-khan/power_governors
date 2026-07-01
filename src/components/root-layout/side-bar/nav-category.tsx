import React from 'react';

interface SidebarCategoryProps {
    title: string;
}

const NavCategory: React.FC<SidebarCategoryProps> = ({ title }) => {
    return (
        <div className="lg:pl-2 pr-6 lg:mt-5 mb-2 text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider" >{title}</div>
    )
};

export default NavCategory;