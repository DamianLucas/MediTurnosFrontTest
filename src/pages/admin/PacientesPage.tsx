
import { AddButton } from "../../components/AddButton"
import { Header } from "../../components/Header"
import { PacientesTable } from "../../components/PacientesTable"
import { SearchInput } from "../../components/SearchInput"




export const PacientesPage = () => {
    return (
        <>
            <Header
                title="Pacientes"
                description="Gestioná altas, datos clínicos y turnos de tus pacientes."
            >
                <AddButton>
                    Registrar nuevo paciente
                </AddButton>
            </Header>

            <SearchInput />

            <section className=' grid grid-cols-2 place-items-center gap-4 overflow-y-auto p-6 text-white'>
                <PacientesTable />
                <PacientesTable />
                <PacientesTable />

            </section>
        </>
    )
}
