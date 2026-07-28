import type { ReactNode } from "react";



type ButtonProps = {
    children: ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
};

export const AddButton = ({
    children,
    onClick,
    type = "button",
    disabled = false,
}: ButtonProps) => {
    return (
        <>
            <button
                type={type}
                onClick={onClick}
                disabled={disabled}
                className="rounded-lg bg-[#1D9E75] hover:bg-[#06644d] px-3.5 py-1.5 text-[13px] text-white cursor-pointer"
            >
                {children}
            </button>
        </>
    )
}
