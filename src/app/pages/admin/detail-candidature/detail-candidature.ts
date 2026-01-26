import { Component, inject, OnInit } from '@angular/core';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Navbar } from '../../navbar/navbar';

@Component({
  selector: 'app-detail-candidature',
  imports: [FormsModule,DatePipe,Navbar,RouterLink],
  templateUrl: './detail-candidature.html',
  styleUrl: './detail-candidature.css',
})
export class DetailCandidature implements OnInit {

  private readonly candidatureService = inject(CandidatureService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  candidature: Candidature | null = null;
  showRejet = false;
  commentaireRejet = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCandidature(id);
  }

  loadCandidature(id: number) {
    this.candidatureService.getCandidatureById(id).subscribe(
      data => this.candidature = data
    )
  }

  validerCandidature() {
    if (!this.candidature) return;
    if (!confirm('Êtes-vous sûr de vouloir accepter cette candidature?')) return;
    this.candidatureService.validerCandidature(this.candidature.id!).subscribe(
      data => {
        this.candidature = data;
        alert('Candidature acceptée avec succès');
        this.router.navigate(['/admin/candidatures']);
      }
    )
  }

  openRejet() {
    this.showRejet = true;
  }

  closeRejet() {
    this.showRejet = false;
    this.commentaireRejet = '';
  }

  refuserCandidature() {
    if (!this.candidature) return;
    if (!this.commentaireRejet.trim()) {
      alert('Veuillez saisir un commentaire');
      return;
    }
    this.candidatureService.refuserCandidature(this.candidature.id!,this.commentaireRejet).subscribe(
      data => {
        this.candidature = data;
        this.closeRejet();
        alert('Candidature refusée.');
        this.router.navigate(['/admin/candidatures']);
      }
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
      case StatutCandidature.EN_ATTENTE: return 'En attente';
      case StatutCandidature.ACCEPTEE: return 'Acceptée';
      case StatutCandidature.REFUSEE: return 'Refusée';
      default: return statut;
    }
  }

  isEnAttente() {
    return this.candidature?.statut === StatutCandidature.EN_ATTENTE;
  }

}
