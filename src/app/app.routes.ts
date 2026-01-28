import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';
import { StagiaireDashboard } from './pages/stagiaire/stagiaire-dashboard/stagiaire-dashboard';
import { NouvelleCandidature } from './pages/stagiaire/nouvelle-candidature/nouvelle-candidature';
import { MesCandidatures } from './pages/stagiaire/mes-candidatures/mes-candidatures';
import { DetailCandidature } from './pages/admin/detail-candidature/detail-candidature';
import { GestionCandidature } from './pages/admin/gestion-candidature/gestion-candidature';
import { Home } from './pages/home/home';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { Profile } from './pages/profile/profile';


export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    {
        path: '', component: MainLayout, children: [
            { path: 'home', component: Home },
            {
                path: 'stagiaire', canActivate: [authGuard],
                children: [
                    { path: 'dashboard', component: StagiaireDashboard },
                    { path: 'nouvelle-candidature', component: NouvelleCandidature },
                    { path: 'mes-candidatures', component: MesCandidatures }
                ]
            },
            {
                path: 'admin', canActivate: [authGuard, roleGuard],
                children: [
                    { path: 'dashboard', component: AdminDashboard },
                    { path: 'candidatures', component: GestionCandidature },
                    { path: 'candidatures/:id', component: DetailCandidature }
                ]
            },
            {
                path: 'profile', canActivate: [authGuard],
                children: [
                    { path: '', component: Profile },
                ]
            },
        ]
    },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: '**', redirectTo: '/home' }
];
