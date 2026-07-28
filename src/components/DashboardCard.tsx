type DashboardCardProps = {
    titulo: string;
    valor: number;
    descripcion: string;
};

export const DashboardCard = ({ titulo, descripcion, valor }: DashboardCardProps) => {
    return (
        <div className="rounded-xl border bg-gray-800 px-4 py-3.5">
            <div className="mb-1.5 text-[11px]">
                {titulo}
            </div>

            <div className="text-[22px] font-medium">
                {valor}
            </div>

            <div className="mt-1 text-[11px] text-[#0F6E56]">
                {descripcion}
            </div>
        </div>
    )
}
