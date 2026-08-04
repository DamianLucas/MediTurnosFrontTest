

export const SearchInput = () => {
    return (
        <>
            <div className="flex justify-center items-center w-2xl p-2 pl-7">
                <form className="w-2xl flex-1 mt-3 bg-gray-50 rounded-lg">
                    <input
                        type="text"
                        className="w-full pl-2 h-10 text-lg bg-white rounded-lg"
                        placeholder="Buscar por nombre, DNI, email..."
                    />
                </form>
            </div>
        </>
    )
}
