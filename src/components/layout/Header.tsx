import { DateIcon } from "../icons/DateIcon"


type HeaderProps = {
    title: string;
    description: string;
    children?: React.ReactNode;
}


export const Header = ({ title, description, children }: HeaderProps) => {
    return (
        <>
            <header className="sticky top-0 z-10 flex items-end justify-between flex-wrap gap-3 p-2 text-amber-50 bg-gray-700">
                <div>
                    <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h1>
                    {/* <p className="text-sm text-muted-foreground mt-1">Gestioná altas y datos clínicos de los Medicos.</p> */}
                    <p className="text-sm text-muted-foreground mt-1">{description}</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground" data-tsd-source="/src/routes/index.tsx:215:13">
                        <DateIcon />Domingo 19 de julio, 2026
                    </div>
                    {children}
                </div>
            </header>
        </>
    )
}
