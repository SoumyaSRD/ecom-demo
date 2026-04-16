import { UserRole } from '../../../core/models/auth.model';

export interface User {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    image: string;
    name?: string; // For backward compatibility
    role?: UserRole;
    status?: string;
}