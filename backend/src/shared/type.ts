/* === Admin ===*/
export type Role = 'Admin' | 'SuperAdmin' | 'User'

export interface IAdmin {
    id?: string | number;
    name: string;
    role: Role;
    email: string;
    password: string;
    createdAt?: string;
    updatedAt?: string;
}

