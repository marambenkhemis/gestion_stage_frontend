import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from "../../navbar/navbar";
import { User, UserResponse } from '../../../core/models/user';
import { AuthService } from '../../../core/services/auth-service';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { CandidatureService } from '../../../core/services/candidature-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-stagiaire-dashboard',
  imports: [Navbar, AsyncPipe,DatePipe,RouterLink],
  templateUrl: './stagiaire-dashboard.html',
  styleUrl: './stagiaire-dashboard.css',
})
export class StagiaireDashboard implements OnInit {

  authService: AuthService = inject(AuthService);
  candidatureService: CandidatureService = inject(CandidatureService)
  currentUser: UserResponse | null = null;
  candidatures:Candidature[]=[];
  errorMessage = '';

  ngOnInit() {
    // if (this.authService.isAuthenticated()) {
    //   this.authService.loadUser().subscribe();
    // }
    this.loadCandidatures();
  }

loadCandidatures() {
  this.candidatureService.getMesCandidatures().subscribe({
    next: (data) => {
      this.candidatures = data;
    },
    error: (error) => {
      this.errorMessage = 'Erreur lors du chargement des candidatures';
    }
  });
}

  getStatutClass(statut: StatutCandidature): String {
    switch (statut) {
      case StatutCandidature.EN_ATTENTE: return 'status-pending';
      case StatutCandidature.ACCEPTEE: return 'status-accepted';
      case StatutCandidature.REFUSEE: return 'status-rejected';
      default: return '';
    }
  }

  getStatutLabel(statut: StatutCandidature): String {
    switch (statut) {
      case StatutCandidature.EN_ATTENTE: return 'En attente';
      case StatutCandidature.ACCEPTEE: return 'Acceptée';
      case StatutCandidature.REFUSEE: return 'Refusée';
      default: return '';
    }
  }

}
