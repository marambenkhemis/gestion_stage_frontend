import { Role } from "./user";

export interface LoginRequest {
    email : string;
    password : string;
}

export interface RegisterRequest{
    nom : string;
    prenom : string;
    email : string;
    password : string;
    telephone : string;
}

export interface AuthResponse{
    token : string;
    type : string;
    role : Role;
}
