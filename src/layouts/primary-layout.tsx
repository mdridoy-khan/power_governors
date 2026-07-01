import { Outlet } from 'react-router-dom'

export default function PrimaryLayout() {
    return (
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 lg:p-6 h-full">
            <Outlet />
        </main>
    )
}
