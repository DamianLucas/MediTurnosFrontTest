
import { Button } from "../../components/ui/Button"
import { PacientesTable } from "../../components/pacientes/PacientesTable"
import { SearchInput } from "../../components/ui/SearchInput"
import { Header } from "../../components/layout/Header"
import type { Paciente } from "../../types/paciente"






const pacientes: Paciente[] = [
    {
        id: 3,
        nombre: "Ara",
        apellido: "Martina",
        dni: "33222111",
        email: "aracoco@gmail.com",
        telefono: "2225557755",
        fecha_nacimiento: "12-09-1999",
        direccion: "Calle falsa 123",
        obra_social: "Aion",
        medico_tratante_id: 3,
        activo: true,
    }
]

export const PacientesPage = () => {
    return (
        <>
            <Header
                title="Pacientes"
                description="Gestioná altas, datos clínicos y turnos de tus pacientes."
            >
                <Button>
                    Registrar nuevo paciente
                </Button>
            </Header>

            <SearchInput />

            <div className="mx-auto w-full max-w-6xl flex justify-center">
                <section className='w-7xl grid grid-cols-1 place-items-center gap-2 overflow-y-auto p-6 text-white'>
                    <PacientesTable pacientes={pacientes} />
                </section>
            </div>
        </>
    )
}
