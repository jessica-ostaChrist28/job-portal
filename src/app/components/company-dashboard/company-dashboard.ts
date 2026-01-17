import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { JobService } from '../../services/job.service';
import { ApplicantService } from '../../services/applicant.service';
import { Job } from '../../models/job.model';
import { Application } from '../../models/application.model';

@Component({
  selector: 'app-company-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './company-dashboard.html',
  styleUrl: './company-dashboard.css',
})
export class CompanyDashboardComponent implements OnInit {
  jobs: Job[] = [];
  applications: Application[] = [];
  jobForm!: FormGroup;
  displayedColumns: string[] = ['id', 'title', 'company', 'location', 'salary'];
  applicationColumns: string[] = ['jobId', 'applicantId', 'appliedDate', 'actions'];

  constructor(
    private jobService: JobService,
    private applicantService: ApplicantService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.loadJobs();
    this.loadApplications();
  }

  private initForm() {
    this.jobForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      company: ['', [Validators.required, Validators.minLength(2)]],
      location: ['', [Validators.required, Validators.minLength(2)]],
      salary: ['', [Validators.required, Validators.min(0)]],
      experience: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      postedDate: [new Date(), Validators.required]
    });
  }

  private loadJobs() {
    this.jobService.getJobs().subscribe(data => {
      this.jobs = data;
    });
  }

  private loadApplications() {
    this.applicantService.getApplications().subscribe(data => {
      this.applications = data;
    });
  }

  postJob() {
    if (this.jobForm.valid) {
      const newJob = this.jobForm.value;
      this.jobService.createJob(newJob).subscribe(
        () => {
          this.loadJobs();
          this.jobForm.reset({ postedDate: new Date() });
          alert('Job posted successfully!');
        },
        (error) => {
          alert('Error posting job');
          console.error(error);
        }
      );
    }
  }

  deleteJob(id: number) {
    if (confirm('Are you sure you want to delete this job?')) {
      this.jobService.deleteJob(id).subscribe(
        () => {
          this.loadJobs();
          alert('Job deleted successfully!');
        },
        (error) => {
          alert('Error deleting job');
          console.error(error);
        }
      );
    }
  }

  viewApplications() {
    this.loadApplications();
  }
}
