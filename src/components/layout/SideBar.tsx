import { NavLink } from "react-router"
import { LogoIcon } from "../icons/LogoIcon"


export const SideBar = () => {
    return (
        <>
            <aside className="flex w-55 shrink-0 flex-col bg-[#0F6E56]">
                <div className="border-b border-white/10 px-4.5 pt-5 pb-4">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8.5 w-8.5 items-center justify-center rounded-lg bg-white/15">
                            <LogoIcon />
                        </div>
                        <div>
                            <div className="text-[15px] font-medium text-white">MediTurnos</div>
                            <div className="mt-px text-[11px] text-white/55">Panel admin</div>
                        </div>
                    </div>
                </div>


                <div className="px-2.5 pt-3 pb-1 text-[10px] font-medium uppercase tracking-[0.08em] text-white/40">
                    General
                </div>

                <NavLink
                    to="/admin"
                    end
                    className={({ isActive }) =>
                        `mx-2 my-px flex items-center gap-2.5 rounded-lg px-3.5 py-2.25 text-[13px] transition-colors ${isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10"
                        }`
                    }
                >
                    <i className="ti ti-users text-[16px]"></i>
                    Dashboard
                </NavLink>

                <div className="px-2.5 pt-3 pb-1 text-[10px] font-medium uppercase tracking-[0.08em] text-white/40">
                    Gestión
                </div>

                <NavLink
                    to="/admin/medicos"
                    className={({ isActive }) =>
                        `mx-2 my-px flex items-center gap-2.5 rounded-lg px-3.5 py-2.25 text-[13px] transition-colors ${isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10"
                        }`
                    }
                >
                    <i className="ti ti-users text-[16px]"></i>
                    Medicos
                </NavLink>

                <NavLink
                    to="/admin/pacientes"
                    className={({ isActive }) =>
                        `mx-2 my-px flex items-center gap-2.5 rounded-lg px-3.5 py-2.25 text-[13px] transition-colors ${isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10"
                        }`
                    }
                >
                    <i className="ti ti-users text-[16px]"></i>
                    Pacientes
                </NavLink>

                <NavLink
                    to="/admin/usuarios"
                    className={({ isActive }) =>
                        `mx-2 my-px flex items-center gap-2.5 rounded-lg px-3.5 py-2.25 text-[13px] transition-colors ${isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10"
                        }`
                    }
                >
                    <i className="ti ti-users text-[16px]"></i>
                    Usuarios
                </NavLink>


                <div className="px-2.5 pt-3 pb-1 text-[10px] font-medium uppercase tracking-[0.08em] text-white/40">
                    Operaciones
                </div>

                <NavLink
                    to="/admin/agenda"
                    className={({ isActive }) =>
                        `mx-2 my-px flex items-center gap-2.5 rounded-lg px-3.5 py-2.25 text-[13px] transition-colors ${isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10"
                        }`
                    }
                >
                    <i className="ti ti-users text-[16px]"></i>
                    Agendas
                </NavLink>

                <NavLink
                    to="/admin/turnos"
                    className={({ isActive }) =>
                        `mx-2 my-px flex items-center gap-2.5 rounded-lg px-3.5 py-2.25 text-[13px] transition-colors ${isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10"
                        }`
                    }
                >
                    <i className="ti ti-users text-[16px]"></i>
                    Turnos
                    <span className="ml-auto rounded-full bg-white/20 px-1.75 py-px text-[10px] text-white">
                        12
                    </span>
                </NavLink>

                <div
                    className="mt-auto flex items-center gap-2.5 border-t border-white/10 px-4 py-3.5">

                    <div
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[12px] font-medium text-white">
                        LA
                    </div>

                    <div>
                        <div className="text-[12px] font-medium text-white">
                            L. Administrador
                        </div>

                        <div className="text-[11px] text-white/50">
                            admin
                        </div>
                    </div>
                </div>

            </aside >
        </>
    )
}
