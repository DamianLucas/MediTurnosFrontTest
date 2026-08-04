import { Outlet } from "react-router"
import { SideBar } from "../components/layout/SideBar"



export const AdminLayout = () => {
    return (

        <div className="flex h-screen w-full bg-gray-900">
            <SideBar />
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>
        </div>
    )
}
