
import { Button } from "../../components/ui/Button"
import { MedicosTable } from "../../components/medicos/MedicosTable"
import { SearchInput } from "../../components/ui/SearchInput"
import { Header } from "../../components/layout/Header"
import type { Medico } from "../../types/medico"



const medicos: Medico[] = [
    {
        id: 1,
        user_id: 2,
        nombre: "Damian",
        apellido: "Lucas",
        email: "damiandr@gmail.com",
        matricula: "123456",
        especialidad: "Cardiologia",
        activo: true,
    },
    {
        id: 2,
        user_id: 3,
        nombre: "Juan",
        apellido: "Lopez",
        email: "juandr@gmail.com",
        matricula: "222222",
        especialidad: "Patologia",
        activo: false,
    },
]


export const MedicosPage = () => {
    return (
        <>
            <Header
                title="Medicos"
                description="Gestioná altas y datos de los Medicos."
            >
                <Button>
                    Registrar nuevo Medico
                </Button>
            </Header>

            <SearchInput />

            <div className="mx-auto w-full max-w-6xl flex justify-center">
                <section className='w-7xl grid grid-cols-1 place-items-center gap-2 overflow-y-auto p-6 text-white'>
                    <MedicosTable medicos={medicos} />
                </section>
            </div>
        </>


    )
}
