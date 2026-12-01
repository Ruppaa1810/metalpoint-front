export interface Usuario {
    id: number;
    name: string;
    email: string;
    direccion?: string | null;    // dirección de envío predeterminada
}
