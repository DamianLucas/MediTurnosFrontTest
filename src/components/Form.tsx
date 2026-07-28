
export const Form = () => {
    return (
        <form className="flex flex-col gap-4">

            <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-xs font-medium text-amber-50">
                    Correo electrónico
                </label>
                <input
                    type="email"
                    placeholder="Email"
                    className="h-10 rounded-lg border border-gray-200 px-3 text-sm text-amber-50 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1D9E75] focus:border-transparent transition"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-xs font-medium text-amber-50">
                    Contraseña
                </label>
                <input
                    type="password"
                    placeholder="••••••••"
                    className="h-10 rounded-lg border border-gray-200 px-3 text-sm text-amber-50 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1D9E75] focus:border-transparent transition"
                />
            </div>

            <button
                type="submit"
                className="mt-1 h-10 rounded-lg bg-[#1D9E75] text-white text-sm font-medium hover:bg-[#0F6E56] transition-colors cursor-pointer"
            >
                Ingresar al sistema
            </button>

        </form>
    )
}
