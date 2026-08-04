import type { Medico } from "../../types/medico"
import { StatusBadge } from "../ui/StatusBadge"
import { Table } from "../ui/Table"
import { TableBody } from "../ui/TableBody"
import { TableCell } from "../ui/TableCell"
import { TableHead } from "../ui/TableHead"
import { TableHeader } from "../ui/TableHeader"
import { TableRow } from "../ui/TableRow"




type MedicosTableProps = {
    medicos: Medico[];
};

export const MedicosTable = ({ medicos }: MedicosTableProps) => {
    return (


        <Table>
            <TableHead>
                <TableRow>

                    <TableHeader>Nombre</TableHeader>
                    <TableHeader>Especialidad</TableHeader>
                    <TableHeader>Matrícula</TableHeader>
                    <TableHeader>Estado</TableHeader>
                    <TableHeader>Acciones</TableHeader>
                </TableRow>
            </TableHead>

            <TableBody>
                {medicos.map((medico) => (
                    <TableRow key={medico.id}>
                        <TableCell>{medico.nombre} {medico.apellido}</TableCell>
                        <TableCell>{medico.especialidad}</TableCell>
                        <TableCell>{medico.matricula}</TableCell>
                        <TableCell>
                            <StatusBadge>
                                {medico.activo ? "Activo" : "Inactivo"}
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
