import { Card } from "../../components/ui/Card"
import { MedicosTable } from "../../components/medicos/MedicosTable"
import { Header } from "../../components/layout/Header"

export const DashboardPage = () => {
    return (
        <>
            <main className="flex flex-1 flex-col overflow-hidden text-white">

                <Header
                    title="Panel Administrativo"
                    description="Gestiona el sistema medico"
                >

                </Header>
                <section className='flex flex-1 flex-col gap-4 overflow-y-auto p-6'>



                    <div className="grid grid-cols-4 gap-3">
                        <Card
                            titulo="Médicos activos"
                            valor={18}
                            descripcion="2 este mes"
                        />

                        <Card
                            titulo="Pacientes registrados"
                            valor={247}
                            descripcion="15 este mes"
                        />

                        <Card
                            titulo="Turnos hoy"
                            valor={34}
                            descripcion="12 pendientes"
                        />

                        <Card
                            titulo="Usuarios registrados"
                            valor={34}
                            descripcion="4 este mes"
                        />
                    </div>

                    <h2 className=" mt-5 text-[13px] font-medium">
                        Ultimos médicos registrados
                    </h2>
                    <MedicosTable />

                    <h2 className=" mt-5 text-[13px] font-medium">
                        Próximos turnos
                    </h2>

                    <h2 className=" mt-5 text-[13px] font-medium">
                        Acciones rápidas
                    </h2>
                </section>
            </main>
        </>
    )
}
