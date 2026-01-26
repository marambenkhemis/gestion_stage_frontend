import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature } from '../../../core/models/candidature';
import { Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-nouvelle-candidature',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './nouvelle-candidature.html',
  styleUrl: './nouvelle-candidature.css',
})
export class NouvelleCandidature implements OnInit {

  private readonly candidatureService = inject(CandidatureService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  candidatureForm!: FormGroup;
  errorMessage = '';
  niveaux = ['Licence', 'Master 1', 'Master 2', 'Ingénieur', 'Doctorat'];
  domaines = ['Informatique', 'Gestion', 'Marketing', 'Finance', 'Ressources Humaines', 'Autre'];
  toast = toast;

  ngOnInit(): void {
    this.candidatureForm = this.fb.nonNullable.group({
      etablissement: ['', Validators.required],
      niveau: ['', Validators.required],
      domaine: ['', Validators.required],
      domaineStage: ['', Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required]
    })
  }

  async onSubmit() {
    this.candidatureService.setLoading(true);
    try {
      const res: Candidature = await this.candidatureService.createCandidature(this.candidatureForm.value);
      await this.router.navigate(['/stagiaire/mes-candidatures']);
    } catch (err: any) {
      this.toast.error('Erreur lors de la création de la candidature. Veuillez réessayer.');
    } finally {
      this.candidatureService.setLoading(false);
    }
  }
}
