export type Paciente = {
    id: number;
    nombre: string;
    apellido: string;
    dni: string;
    email: string;
    telefono: string;
    fecha_nacimiento: string;
    direccion: string;
    obra_social: string;
    medico_tratante_id: number | null;
    activo: boolean;
};

export type CrearPacienteRequest = {
    nombre: string;
    apellido: string;
    dni: string;
    email: string;
    telefono: string;
    fecha_nacimiento: string;
    direccion: string;
    obra_social: string;
};

export type ActualizarPacienteRequest = {
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    direccion: string;
    obra_social: string;
};