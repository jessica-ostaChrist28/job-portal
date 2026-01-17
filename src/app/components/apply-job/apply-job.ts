import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { ApplicantService } from '../../services/applicant.service';
import { JobService } from '../../services/job.service';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-apply-job',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './apply-job.html',
  styleUrl: './apply-job.css',
})
export class ApplyJobComponent implements OnInit {
  applyForm!: FormGroup;
  job?: Job;
  jobId?: number;
  submitting = false;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private applicantService: ApplicantService,
    private jobService: JobService
  ) {}

  ngOnInit() {
    this.jobId = this.route.snapshot.params['id'];
    this.initForm();
    this.loadJob();
  }

  private initForm() {
    this.applyForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      experience: ['', [Validators.required, Validators.min(0)]],
      resume: ['', Validators.required]
    });
  }

  private loadJob() {
    if (this.jobId) {
      this.jobService.getJobById(this.jobId).subscribe(data => {
        this.job = data;
      });
    }
  }

  submitApplication() {
    if (this.applyForm.valid && this.jobId) {
      this.submitting = true;
      const applicantData = this.applyForm.value;

      this.applicantService.createApplicant(applicantData).subscribe({
        next: (applicant) => {
          this.applicantService.createApplication({
            jobId: this.jobId!,
            applicantId: applicant.id,
            appliedDate: new Date()
          }).subscribe({
            next: () => {
              this.successMessage = 'Application submitted successfully!';
              setTimeout(() => {
                this.router.navigate(['/jobs']);
              }, 2000);
            },
            error: () => {
              this.submitting = false;
              alert('Error submitting application');
            }
          });
        },
        error: () => {
          this.submitting = false;
          alert('Error creating applicant record');
        }
      });
    }
  }

  goBack() {
    this.router.navigate(['/job', this.jobId]);
  }
}
