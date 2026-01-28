import { Candidature } from "./candidature";

export enum Role {
    STAGIAIRE = 'STAGIAIRE',
    ADMIN = 'ADMIN'
}

export interface User {
    id: number;
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    role: Role;
    dateCreation: Date | string;
    actif?: boolean;
    candidatures?: Candidature[];
}

export interface UserResponse {
    id: number;
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    role: string;
    actif: boolean;
    dateCreation: string;
}