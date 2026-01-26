import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature } from '../../../core/models/candidature';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../../navbar/navbar';

@Component({
  selector: 'app-nouvelle-candidature',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './nouvelle-candidature.html',
  styleUrl: './nouvelle-candidature.css',
})
export class NouvelleCandidature implements OnInit {

  private readonly candidatureService=inject(CandidatureService);
  private readonly router=inject(Router);
  private readonly fb = inject(FormBuilder);
  candidatureForm!: FormGroup;
  errorMessage = '';
  niveaux = ['Licence', 'Master 1', 'Master 2', 'Ingénieur', 'Doctorat'];
  domaines = ['Informatique', 'Gestion', 'Marketing', 'Finance', 'Ressources Humaines', 'Autre'];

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

  onSubmit(){
    if(this.candidatureForm.invalid) return;
    this.candidatureService.createCandidature(this.candidatureForm.value).subscribe({
      next:()=>{
        alert('Candidature créée avec succès ! En attente de validation.');
        this.router.navigate(['/stagiaire/mes-candidatures']);
      },
      error:()=>{
        this.errorMessage='Erreur lors de la création de la candidature. Veuillez réessayer.';
      }
    })
  }
}
