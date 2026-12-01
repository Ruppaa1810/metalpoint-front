export interface Usuario {
    id: number;
    name: string;
    email: string;
    direccion?: string | null;    // dirección de envío predeterminada
    created_at?: string;          // fecha de registro
    roles?: { id: number; name: string }[];
}
