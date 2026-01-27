import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { AsyncPipe, DatePipe } from '@angular/common';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Loading } from '../../../shared/loading/loading';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink, DatePipe, Loading, AsyncPipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {

  private readonly candidatureService: CandidatureService = inject(CandidatureService);
  candidaturesRecentes = signal<Candidature[]>([]);
  loading$ = this.candidatureService.loading$;

  async ngOnInit() {
    this.candidatureService.setLoading(true);
    try {
      const data = await this.candidatureService.getAllCandidatures();
      this.candidaturesRecentes.set(data);
    } finally {
      this.candidatureService.setLoading(false);
    }
  }

  getStatutClass(statut: StatutCandidature): string {
    switch (statut) {
      case StatutCandidature.EN_ATTENTE: return 'status-pending';
      case StatutCandidature.ACCEPTEE: return 'status-accepted';
      case StatutCandidature.REFUSEE: return 'status-rejected';
      default: return '';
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
