import { Routes } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list';
import { JobDetailComponent } from './components/job-detail/job-detail';
import { ApplyJobComponent } from './components/apply-job/apply-job';
import { CompanyDashboardComponent } from './components/company-dashboard/company-dashboard';
import { RecruiterGuard } from './guards/recruiter.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
  { path: 'jobs', component: JobListComponent },
  { path: 'job/:id', component: JobDetailComponent },
  { path: 'apply/:id', component: ApplyJobComponent },
  {
    path: 'dashboard',
    component: CompanyDashboardComponent,
    canActivate: [RecruiterGuard]
  }
];
