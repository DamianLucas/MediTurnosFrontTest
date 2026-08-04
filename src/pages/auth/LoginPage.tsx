
import { Form } from "../../components/layout/Form"
import { LogoIcon } from "../../components/icons/LogoIcon"

export const LoginPage = () => {
    return (
        <div className="flex min-h-screen bg-gray-900">
            {/* Panel izquierdo verde */}
            <div className="hidden md:flex w-72 bg-[#0F6E56] flex-col items-center justify-center px-10 gap-6 shrink-0">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                    <LogoIcon />
                </div>

                <div className="text-center">
                    <h1 className="text-white text-xl font-medium">MediTurnos</h1>
                    <p className="text-white/60 text-sm mt-2 leading-relaxed">
                        Sistema de gestión de turnos médicos
                    </p>
                </div>
            </div>

            {/* Panel derecho: formulario */}
            <div className="flex-1 flex items-center justify-center px-8">
                <div className="w-full max-w-sm">

                    <div className="mb-8">
                        <h2 className="text-lg font-medium text-gray-900">Iniciar sesión</h2>
                        <p className="text-sm text-amber-50 mt-1">Ingresá con tu cuenta institucional</p>
                    </div>

                    <Form />

                    <p className="mt-5 text-xs text-amber-50 text-center">
                        El acceso es exclusivo para personal autorizado
                    </p>
                </div>
            </div>
        </div>
    )
}
