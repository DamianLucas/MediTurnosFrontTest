import type { Paciente } from "../../types/paciente"
import { StatusBadge } from "../ui/StatusBadge"
import { Table } from "../ui/Table"
import { TableBody } from "../ui/TableBody"
import { TableCell } from "../ui/TableCell"
import { TableHead } from "../ui/TableHead"
import { TableHeader } from "../ui/TableHeader"
import { TableRow } from "../ui/TableRow"




type PacientesTableProps = {
    pacientes: Paciente[];
};

export const PacientesTable = ({ pacientes }: PacientesTableProps) => {
    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableHeader>Nombre</TableHeader>
                    <TableHeader>DNI</TableHeader>
                    <TableHeader>Contacto</TableHeader>
                    <TableHeader>Medico</TableHeader>
                    <TableHeader>Estado</TableHeader>
                    <TableHeader>Acciones</TableHeader>
                </TableRow>
            </TableHead>

            <TableBody>
                {pacientes.map((paciente) => (
                    <TableRow key={paciente.id}>
                        <TableCell>{paciente.nombre} {paciente.apellido}</TableCell>
                        <TableCell>{paciente.dni}</TableCell>
                        <TableCell>
                            <div className="flex flex-col">
                                <span>{paciente.telefono}</span>
                                <span>{paciente.email}</span>
                            </div>
                        </TableCell>
                        <TableCell>{paciente.medico_tratante_id}</TableCell>
                        <TableCell>
                            <StatusBadge>
                                {paciente.activo ? "Activo" : "Inactivo"}
                            </StatusBadge>
                        </TableCell>
                        <TableCell>
                            <button className="inline-block rounded-full bg-[#1D9E75] px-2.25 py-0.5 text-[11px] font-medium text-white cursor-pointer">
                                Ver
                            </button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
