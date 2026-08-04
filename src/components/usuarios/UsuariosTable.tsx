import type { Usuario } from "../../types/usuario"

import { StatusBadge } from "../ui/StatusBadge"
import { Table } from "../ui/Table"
import { TableBody } from "../ui/TableBody"
import { TableCell } from "../ui/TableCell"
import { TableHead } from "../ui/TableHead"
import { TableHeader } from "../ui/TableHeader"
import { TableRow } from "../ui/TableRow"



type UsuariosTableProps = {
    usuarios: Usuario[];
};


export const UsuariosTable = ({ usuarios }: UsuariosTableProps) => {


    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableHeader>Usuario</TableHeader>
                    <TableHeader>Rol</TableHeader>
                    <TableHeader>Estado</TableHeader>
                    <TableHeader>Acciones</TableHeader>
                </TableRow>
            </TableHead>

            <TableBody>

                {usuarios.map((usuario) => (
                    <TableRow key={usuario.id}>
                        <TableCell>{usuario.nombre}</TableCell>
                        <TableCell>{usuario.rol}</TableCell>
                        <TableCell>
                            <StatusBadge>
                                {usuario.activo ? "Activo" : "Inactivo"}
                            </StatusBadge>
                        </TableCell>

                        <TableCell>
                            <button className="inline-block rounded-full border border-transparent px-2.25 py-0.5 text-[11px] font-medium text-white cursor-pointer transition-colors duration-300 hover:border-emerald-400">
                                . . .
                            </button>
                        </TableCell>

                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
