import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from "../../navbar/navbar";
import { RouterLink } from '@angular/router';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { DatePipe } from '@angular/common';
import { CandidatureService } from '../../../core/services/candidature-service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [Navbar, RouterLink,DatePipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit{

  private readonly candidatureService:CandidatureService=inject(CandidatureService);
  candidaturesRecentes: Candidature[] = [];

  ngOnInit(): void {
    this.candidatureService.getAllCandidatures().subscribe(
      data=>this.candidaturesRecentes=data
    )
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
