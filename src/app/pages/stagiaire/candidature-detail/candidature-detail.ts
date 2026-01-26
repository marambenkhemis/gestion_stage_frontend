import { Component, Input } from '@angular/core';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-candidature-detail',
  imports: [DatePipe],
  templateUrl: './candidature-detail.html',
  styleUrl: './candidature-detail.css',
})
export class CandidatureDetail {

  @Input() candidature!: Candidature;

  getStatutClass(statut: StatutCandidature): string {
    switch (statut) {
      case StatutCandidature.EN_ATTENTE: return 'status-pending';
      case StatutCandidature.ACCEPTEE: return 'status-accepted';
      case StatutCandidature.REFUSEE: return 'status-rejected';
      default: return statut;
    }
  }

  getStatutLabel(statut: StatutCandidature): string {
    switch (statut) {
      case StatutCandidature.EN_ATTENTE: return 'En attente';
      case StatutCandidature.ACCEPTEE: return 'Acceptée';
      case StatutCandidature.REFUSEE: return 'Refusée';
      default: return statut;
    }
  }

}
