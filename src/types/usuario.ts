import type { Rol } from "./rol";

export type Usuario = {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    rol: Rol;
    activo: boolean;
};

export type CrearUsuarioRequest = {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
    rol: Rol;
};

export type ActualizarUsuarioRequest = {
    nombre: string;
    apellido: string;
    email: string;
    rol: Rol;
};