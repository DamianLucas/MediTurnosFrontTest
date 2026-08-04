import type { ReactNode } from "react";

interface TableHeaderProps {
    children: ReactNode;
}

export const TableHeader = ({ children }: TableHeaderProps) => {
    return (
        <th className="border-b border px-2.5 py-1.5 text-left text-[11px] font-medium">
            {children}
        </th>
    );
};