import type { Usuario } from "../../types/usuario";

import { Header } from "../../components/layout/Header"
import { Button } from "../../components/ui/Button"
import { SearchInput } from "../../components/ui/SearchInput"
import { UsuariosTable } from "../../components/usuarios/UsuariosTable"



const usuarios: Usuario[] = [
    {
        id: 1,
        nombre: "Damian",
        apellido: "Lucas",
        email: "damian@gmail.com",
        rol: "admin",
        activo: true,
    },
    {
        id: 2,
        nombre: "Carlos",
        apellido: "Méndez",
        email: "carlos@gmail.com",
        rol: "medico",
        activo: true,
    },
    {
        id: 3,
        nombre: "Ara",
        apellido: "Miau",
        email: "ara@gmail.com",
        rol: "medico",
        activo: false,
    },
];

export const UsersPage = () => {
    return (
        <>

            <Header
                title="Gestion de Usuarios"
                description="Administrá los médicos y personal administrativo del sistema."
            >
                <Button>
                    Registrar nuevo Usuario
                </Button>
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

            <div className="mx-auto w-full max-w-6xl flex justify-center rounded-xl mt-20 p-2 bg-gray-600">
                <section className='w-7xl grid grid-cols-1 place-items-center gap-2 overflow-y-auto p-6 text-white'>
                    <UsuariosTable usuarios={usuarios} />
                </section>
            </div>

        </>
    )
}
