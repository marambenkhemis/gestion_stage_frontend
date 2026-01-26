import { Component, inject, OnInit } from '@angular/core';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../../core/layout/navbar/navbar';

@Component({
  selector: 'app-gestion-candidature',
  imports: [Navbar, DatePipe, RouterLink, FormsModule],
  templateUrl: './gestion-candidature.html',
  styleUrl: './gestion-candidature.css',
})
export class GestionCandidature implements OnInit {

  private readonly candidatureService = inject(CandidatureService);
  candidatures: Candidature[] = [];
  filteredCandidatures: Candidature[] = [];
  selectedStatut = 'TOUS';
  search = '';

  async ngOnInit() {
      await this.loadCandidatures();
  }

  async loadCandidatures() {
    this.candidatureService.setLoading(true);
    try{
      this.candidatures = await this.candidatureService.getAllCandidatures();
    }finally{
      this.candidatureService.setLoading(false);
    }
  }

  onSearchChange() {
    let filtered = this.candidatures;
    if (this.search) {
      const search = this.search.toLowerCase();
      filtered = filtered.filter(c =>
        c.user?.nom.toLowerCase().includes(search) ||
        c.user?.prenom.toLowerCase().includes(search) ||
        c.user?.email.toLowerCase().includes(search) ||
        c.domaineStage.toLowerCase().includes(search) ||
        c.etablissement.toLowerCase().includes(search)
      );
    }
    this.filteredCandidatures = filtered;
  }

  onFilterChange() {
    if (this.selectedStatut === 'TOUS') {
      this.filteredCandidatures = [...this.candidatures];
    }
    else {
      this.filteredCandidatures = this.candidatures.filter(
        c => c.statut === this.selectedStatut
      )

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
