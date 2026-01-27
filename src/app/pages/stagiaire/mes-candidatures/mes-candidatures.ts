import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CandidatureService } from '../../../core/services/candidature-service';
import { Candidature } from '../../../core/models/candidature';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CandidatureDetail } from '../candidature-detail/candidature-detail';
import { Loading } from '../../../shared/loading/loading';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-mes-candidatures',
  imports: [FormsModule, RouterLink, CandidatureDetail, Loading, AsyncPipe],
  templateUrl: './mes-candidatures.html',
  styleUrl: './mes-candidatures.css',
})
export class MesCandidatures implements OnInit {

  candidatureService: CandidatureService = inject(CandidatureService);
  candidatures = signal<Candidature[]>([]);
  searchStatut = signal('TOUS');
  loading$ = this.candidatureService.loading$;

  filteredCandidatures = computed(() => {
    const statut = this.searchStatut();
    if (statut === 'TOUS') {
      return this.candidatures();
    }
    return this.candidatures().filter(c => c.statut === statut);
  });

  async ngOnInit() {
    await this.loadCandidatures();
  }

  async loadCandidatures() {
    this.candidatureService.setLoading(true);
    try {
      const data = await this.candidatureService.getMesCandidatures();
      this.candidatures.set(data);
    } finally {
      this.candidatureService.setLoading(false);
    }
  }
}
