import type { ReactNode } from "react"

type TableProps = {
    children: ReactNode
}


export const Table = ({ children }: TableProps) => {
    return (
        <div className="w-full overflow-hidden rounded-xl bg-gray-800 px-4.5 py-4">
            <table className="w-full border-collapse text-[12px]">
                {children}
            </table>
        </div>
    )
}
