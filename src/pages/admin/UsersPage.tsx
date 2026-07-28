import { AddButton } from "../../components/AddButton"
import { Header } from "../../components/Header"
import { SearchInput } from "../../components/SearchInput"



export const UsersPage = () => {
    return (
        <>

            <Header
                title="Gestion de Usuarios"
                description="Administrá los médicos y personal administrativo del sistema."
            >
                <AddButton>
                    Registrar nuevo Usuario
                </AddButton>
            </Header>

            <div className="flex flex-1 justify-between  bg-card text-card-foreground shadow bg-gray-600">
                <div className="flex flex-col space-y-1.5 p-6 gap-2 text-white">
                    <div className="font-semibold leading-none tracking-tight">
                        Usuarios del Sistema
                    </div>
                    <div className="text-sm text-muted-foreground">6 de 6 resultados</div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <SearchInput />
                </div>
            </div>
        </>
    )
}
