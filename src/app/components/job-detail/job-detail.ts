import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

import { JobService } from '../../services/job.service';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './job-detail.html',
  styleUrl: './job-detail.css',
})
export class JobDetailComponent implements OnInit {

  job?: Job;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jobService: JobService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];

    this.jobService.getJobById(id).subscribe(data => {
      this.job = data;
    });
  }

  applyForJob(): void {
    if (this.job) {
      this.router.navigate(['/apply', this.job.id]);
    }
  }

  goBack(): void {
    this.router.navigate(['/jobs']);
  }
}
