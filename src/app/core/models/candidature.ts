import { User } from "./user";

export enum StatutCandidature{
    EN_ATTENTE = 'EN_ATTENTE',
    ACCEPTEE = 'ACCEPTEE',
    REFUSEE = 'REFUSEE'
}


export interface Candidature {
    id : number;
    user? : User;
    numeroCandidat : string;
    etablissement : string;
    niveau : string;
    domaine : string;
    domaineStage : string;
    dateDebut : Date | string;
    dateFin : Date | string;
    statut : StatutCandidature;
    commentaireAdmin? : string;
    dateCreation : Date | string;
    dateValidation ?: Date | string;
}

export interface CandidatureRequest {
    etablissement: string;
    niveau: string;
    domaine: string;
    domaineStage: string;
    dateDebut: Date | string;
    dateFin: Date | string;
}
