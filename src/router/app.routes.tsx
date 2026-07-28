import { createBrowserRouter } from "react-router";
import { LoginPage } from '../pages/auth/LoginPage';
import { PacientesPage } from "../pages/admin/PacientesPage";
import { AgendaPage } from "../pages/admin/AgendaPage";
import { DashboardPage } from "../pages/admin/DashboardPage";
import { UsersPage } from "../pages/admin/UsersPage";
import { TurnosPage } from "../pages/admin/TurnosPage";
import { AdminLayout } from "../Layouts/AdminLayout";
import { MedicosPage } from "../pages/admin/MedicosPage";

export const appRouter = createBrowserRouter([

    {
        path: "/",
        element: <LoginPage />,
    },

    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: "usuarios",
                element: <UsersPage />
            },
            {
                path: "medicos",
                element: <MedicosPage />
            },
            {
                path: "pacientes",
                element: <PacientesPage />
            },
            {
                path: "agenda",
                element: <AgendaPage />
            },
            {
                path: "turnos",
                element: <TurnosPage />
            },
        ]
    }
]);
