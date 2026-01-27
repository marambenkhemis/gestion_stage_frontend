import { Component, inject, OnInit, signal } from '@angular/core';
import { UserResponse } from '../../../core/models/user';
import { AuthService } from '../../../core/services/auth-service';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { CandidatureService } from '../../../core/services/candidature-service';
import { RouterLink } from '@angular/router';
import { toast, NgxSonnerToaster } from 'ngx-sonner';
import { Loading } from '../../../shared/loading/loading';

@Component({
  selector: 'app-stagiaire-dashboard',
  imports: [DatePipe, RouterLink, NgxSonnerToaster, Loading, AsyncPipe],
  templateUrl: './stagiaire-dashboard.html',
  styleUrl: './stagiaire-dashboard.css',
})
export class StagiaireDashboard implements OnInit {

  authService: AuthService = inject(AuthService);
  candidatureService: CandidatureService = inject(CandidatureService);
  user = signal<UserResponse | null>(null);
  candidatures = signal<Candidature[]>([]);
  loading$ = this.candidatureService.loading$;
  errorMessage = '';

  async ngOnInit() {
    await this.loadUser();
    await this.loadCandidatures();
  }

  async loadUser() {
    try {
      const userData = await this.authService.getCurrentUser();
      this.user.set(userData);
    } catch {
      toast.error('Erreur lors du chargement du profil');
    }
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
