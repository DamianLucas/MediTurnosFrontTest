import type { ReactNode } from "react";

interface StatusBadgeProps {
    children: ReactNode;
}

export const StatusBadge = ({ children }: StatusBadgeProps) => {
    return (
        <span className="inline-block rounded-full bg-[#EAF3DE] px-2.25 py-0.5 text-[11px] font-medium text-[#27500A]">
            {children}
        </span>
    );
}