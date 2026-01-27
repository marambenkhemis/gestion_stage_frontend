import { Component, inject, OnInit, signal } from '@angular/core';
import { UserResponse } from '../../../core/models/user';
import { AuthService } from '../../../core/services/auth-service';
import { DatePipe } from '@angular/common';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { CandidatureService } from '../../../core/services/candidature-service';
import { RouterLink } from '@angular/router';
import { toast, NgxSonnerToaster } from 'ngx-sonner';

@Component({
  selector: 'app-stagiaire-dashboard',
  imports: [DatePipe, RouterLink, NgxSonnerToaster],
  templateUrl: './stagiaire-dashboard.html',
  styleUrl: './stagiaire-dashboard.css',
})
export class StagiaireDashboard implements OnInit {

  authService: AuthService = inject(AuthService);
  candidatureService: CandidatureService = inject(CandidatureService);
  currentUser: UserResponse | null = null;
  candidatures = signal<Candidature[]>([]);
  errorMessage = '';

  async ngOnInit() {
    console.log('StagiaireDashboard initialized');
    await this.loadCandidatures();
  }

  async loadCandidatures() {
    this.candidatureService.setLoading(true);
    try {
      const data = await this.candidatureService.getMesCandidatures();
      this.candidatures.set(data);
    } catch {
      toast.error('Erreur lors du chargement des candidatures');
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
      default: return '';
    }
  }

}
