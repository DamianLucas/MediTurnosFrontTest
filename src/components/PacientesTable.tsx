
export const PacientesTable = () => {
    return (
        <div className="w-full overflow-hidden rounded-xl  px-4.5 py-4 bg-gray-800">

            <table className="w-full border-collapse text-[12px]">
                <thead>
                    <tr>
                        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
                            Nombre
                        </th>

                        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
                            DNI
                        </th>

                        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
                            Contacto
                        </th>

                        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
                            Medico
                        </th>

                        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
                            Estado
                        </th>

                        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
                            Acciones
                        </th>

                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td className="border-b border-[0.5px] px-2.5 py-2.25">
                            Damian Lucas
                        </td>

                        <td className="border-b border px-2.5 py-2.25">
                            34.223.222
                        </td>

                        <td className="flex flex-col border-b border px-2.5 py-2.25">
                            <span>223-222-333</span>
                            <span>correo@correo.com</span>

                        </td>

                        <td className="border-b border px-2.5 py-2.25">

                            <span className="inline-block rounded-full bg-[#EAF3DE] px-2.25 py-0.5 text-[11px] font-medium text-[#27500A]">
                                Dr. Messi
                            </span>

                        </td>

                        <td className="border-b border px-2.5 py-2.25">

                            <span className="inline-block rounded-full bg-[#EAF3DE] px-2.25 py-0.5 text-[11px] font-medium text-[#27500A]">
                                Activo
                            </span>

                        </td>

                        <td className="border-b border px-2.5 py-2.25">
                            <button className="inline-block rounded-full bg-[#1D9E75] px-2.25 py-0.5 text-[11px] font-medium text-white cursor-pointer">
                                Ver
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

    )
}
