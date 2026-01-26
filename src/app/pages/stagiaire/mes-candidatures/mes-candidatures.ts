import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from '../../navbar/navbar';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature, StatutCandidature } from '../../../core/models/candidature';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CandidatureDetail } from '../candidature-detail/candidature-detail';

@Component({
  selector: 'app-mes-candidatures',
  imports: [FormsModule, RouterLink, CandidatureDetail],
  templateUrl: './mes-candidatures.html',
  styleUrl: './mes-candidatures.css',
})
export class MesCandidatures implements OnInit {

  candidatureService: CandidatureService = inject(CandidatureService);
  candidatures: Candidature[] = [];
  filteredCandidatures: Candidature[] = [];
  searchStatut = 'TOUS';

  ngOnInit(): void {
    this.candidatureService.getMesCandidatures().subscribe(
      data => {
        this.candidatures = data;
        this.filteredCandidatures = data;
      }
    )
  }

  onFilter() {
    if (this.searchStatut === 'TOUS') {
      this.filteredCandidatures = [...this.candidatures];
    }
    else{
    this.filteredCandidatures = this.candidatures.filter(
      c => c.statut === this.searchStatut
    )
  }
  }


}
