import type { ReactNode } from "react";

interface TableCellProps {
    children: ReactNode;
}

export const TableCell = ({ children }: TableCellProps) => {
    return (
        <td className="border-b border px-2.5 py-2.25">
            {children}
        </td>
    );
};