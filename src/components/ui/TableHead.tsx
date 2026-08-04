import type { ReactNode } from "react";

type TableHeadProps = {
    children: ReactNode;
}

export const TableHead = ({ children }: TableHeadProps) => {
    return (
        <thead>
            {children}
        </thead>
    );
}
