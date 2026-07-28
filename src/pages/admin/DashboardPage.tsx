import { DashboardCard } from "../../components/DashboardCard"
import { MedicosTable } from "../../components/MedicosTable"

export const DashboardPage = () => {
    return (
        <>
            <main className="flex flex-1 flex-col overflow-hidden text-white">

                <header className="flex bg-[#0F6E56] h-13 shrink-0 items-center justify-between border-b px-6">

                    <span className="text-[15px] font-medium">
                        Dashboard
                    </span>

                    <div className="flex items-center gap-3">
                        <button className="rounded-lg bg-[#1D9E75] hover:bg-[#06644d] px-3.5 py-1.5 text-[13px] text-white cursor-pointer">
                            Nuevo turno
                        </button>
                    </div>

                </header>

                <section className='flex flex-1 flex-col gap-4 overflow-y-auto p-6'>



                    <div className="grid grid-cols-4 gap-3">
                        <DashboardCard
                            titulo="Médicos activos"
                            valor={18}
                            descripcion="2 este mes"
                        />

                        <DashboardCard
                            titulo="Pacientes registrados"
                            valor={247}
                            descripcion="15 este mes"
                        />

                        <DashboardCard
                            titulo="Turnos hoy"
                            valor={34}
                            descripcion="12 pendientes"
                        />
                    </div>

                    <h2 className=" mt-5 text-[13px] font-medium">
                        Médicos registrados recientemente
                    </h2>
                    <MedicosTable />
                </section>
            </main>
        </>
    )
}
