export type Medico = {
    id: number;
    user_id: number;
    nombre: string;
    apellido: string;
    email: string;
    matricula: string;
    especialidad: string;
    activo: boolean;
};

export type CrearMedicoRequest = {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
    matricula: string;
    especialidad: string;
};

export type ActualizarMedicoRequest = {
    nombre: string;
    apellido: string;
    email: string;
    especialidad: string;
};