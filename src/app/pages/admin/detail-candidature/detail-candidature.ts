import { Component, inject, OnInit, signal } from '@angular/core';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, DatePipe } from '@angular/common';
import { toast } from 'ngx-sonner';
import { Loading } from '../../../shared/loading/loading';

@Component({
  selector: 'app-detail-candidature',
  imports: [FormsModule, DatePipe, RouterLink, Loading, AsyncPipe],
  templateUrl: './detail-candidature.html',
  styleUrl: './detail-candidature.css',
})
export class DetailCandidature implements OnInit {

  private  candidatureService = inject(CandidatureService);
  private  route = inject(ActivatedRoute);
  private  router = inject(Router);
  candidature=signal<Candidature | null>(null);
  showRejet = false;
  commentaireRejet = '';
  loading$ = this.candidatureService.loading$;
  toast = toast;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCandidature(id);
  }

  async loadCandidature(id: number) {
    this.candidatureService.setLoading(true);
    try {
      const data = await this.candidatureService.getCandidatureById(id);
      this.candidature.set(data);
    } finally {
      this.candidatureService.setLoading(false);
    }
  }

  async validerCandidature() {
    if (!confirm('Êtes-vous sûr de vouloir accepter cette candidature?')) return;

    this.candidatureService.setLoading(true);
    try {
      const data = await  this.candidatureService.validerCandidature(this.candidature()!.id!)
      this.candidature.set(data);
      this.toast.success('Candidature acceptée avec succès');
      await this.router.navigate(['/admin/candidatures']);
    } finally {
      this.candidatureService.setLoading(false);
    }
  }

  openRejet() {
    this.showRejet = true;
  }

  closeRejet() {
    this.showRejet = false;
    this.commentaireRejet = '';
  }

  async refuserCandidature() {
    if (!this.commentaireRejet.trim()) {
      this.toast.error('Veuillez saisir un commentaire');
      return;
    }

    this.candidatureService.setLoading(true);

    try {
      const data = await this.candidatureService.refuserCandidature(this.candidature()!.id!, this.commentaireRejet);
      this.candidature.set(data);
      this.closeRejet();
      this.toast.success('Candidature refusée.');
      await this.router.navigate(['/admin/candidatures']);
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

  isEnAttente() {
    return this.candidature()?.statut === StatutCandidature.EN_ATTENTE;
  }

}
