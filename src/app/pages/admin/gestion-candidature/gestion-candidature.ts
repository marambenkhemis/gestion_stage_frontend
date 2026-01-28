import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { AsyncPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Loading } from '../../../shared/loading/loading';

@Component({
  selector: 'app-gestion-candidature',
  imports: [DatePipe, RouterLink, FormsModule, Loading, AsyncPipe],
  templateUrl: './gestion-candidature.html',
  styleUrl: './gestion-candidature.css',
})
export class GestionCandidature implements OnInit {

  private readonly candidatureService = inject(CandidatureService);
  candidatures = signal<Candidature[]>([]);
  selectedStatut = signal('TOUS');
  search = signal('');
  loading$ = this.candidatureService.loading$;

  filteredCandidatures = computed(() => {
    let filtered = this.candidatures();
    const searchTerm = this.search().toLowerCase();
    const statut = this.selectedStatut();

    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.user?.nom.toLowerCase().includes(searchTerm) ||
        c.user?.prenom.toLowerCase().includes(searchTerm) ||
        c.user?.email.toLowerCase().includes(searchTerm) ||
        c.domaineStage.toLowerCase().includes(searchTerm) ||
        c.etablissement.toLowerCase().includes(searchTerm)
      );
    }

    if (statut !== 'TOUS') {
      filtered = filtered.filter(c => c.statut === statut);
    }

    return filtered;
  });

  async ngOnInit() {
    await this.loadCandidatures();
  }

  async loadCandidatures() {
    this.candidatureService.setLoading(true);
    try {
      const data = await this.candidatureService.getAllCandidatures();
      this.candidatures.set(data);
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
      case StatutCandidature.EN_ATTENTE: return 'En_attente';
      case StatutCandidature.ACCEPTEE: return 'Acceptée';
      case StatutCandidature.REFUSEE: return 'Refusée';
      default: return statut;
    }
  }

}
