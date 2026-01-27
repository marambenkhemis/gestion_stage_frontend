import { Component, inject, OnInit } from '@angular/core';
import { User, UserResponse } from '../../../core/models/user';
import { AuthService } from '../../../core/services/auth-service';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { CandidatureService } from '../../../core/services/candidature-service';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../../core/layout/navbar/navbar';

@Component({
  selector: 'app-stagiaire-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './stagiaire-dashboard.html',
  styleUrl: './stagiaire-dashboard.css',
})
export class StagiaireDashboard implements OnInit {

  authService: AuthService = inject(AuthService);
  candidatureService: CandidatureService = inject(CandidatureService)
  currentUser: UserResponse | null = null;
  candidatures: Candidature[] = [];
  errorMessage = '';

  async ngOnInit() {
    console.log('StagiaireDashboard initialized');
    await this.loadCandidatures();
  }

  async loadCandidatures() {
    console.log('Loading candidatures...');
    this.candidatureService.setLoading(true);
    try {
      this.candidatures = await this.candidatureService.getMesCandidatures();
    }catch{
      console.error('Erreur lors du chargement des candidatures');
    } finally{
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
      default: return '';
    }
  }

}
