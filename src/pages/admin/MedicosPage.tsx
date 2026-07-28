
import { AddButton } from "../../components/AddButton"
import { Header } from "../../components/Header"
import { MedicosTable } from "../../components/MedicosTable"
import { SearchInput } from "../../components/SearchInput"


export const MedicosPage = () => {
    return (
        <>
            <Header
                title="Medicos"
                description="Gestioná altas y datos de los Medicos."
            >
                <AddButton>
                    Registrar nuevo Medico
                </AddButton>
            </Header>

            <SearchInput />

            <section className=' grid grid-cols-2 place-items-center gap-6 overflow-y-auto p-6 text-white'>
                <MedicosTable />
                <MedicosTable />
                <MedicosTable />
            </section>


        </>


    )
}
