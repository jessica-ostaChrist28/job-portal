import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Applicant } from '../models/applicant.model';
import { Application } from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicantService {
  private applicantUrl = 'http://localhost:3001/applicants';
  private applicationUrl = 'http://localhost:3001/applications';

  constructor(private http: HttpClient) {}

  getApplicants(): Observable<Applicant[]> {
    return this.http.get<Applicant[]>(this.applicantUrl);
  }

  getApplicantById(id: number): Observable<Applicant> {
    return this.http.get<Applicant>(`${this.applicantUrl}/${id}`);
  }

  createApplicant(applicant: Applicant): Observable<Applicant> {
    return this.http.post<Applicant>(this.applicantUrl, applicant);
  }

  updateApplicant(id: number, applicant: Applicant): Observable<Applicant> {
    return this.http.put<Applicant>(`${this.applicantUrl}/${id}`, applicant);
  }

  deleteApplicant(id: number): Observable<void> {
    return this.http.delete<void>(`${this.applicantUrl}/${id}`);
  }

  getApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(this.applicationUrl);
  }

  getApplicationById(id: number): Observable<Application> {
    return this.http.get<Application>(`${this.applicationUrl}/${id}`);
  }

  createApplication(application: Application): Observable<Application> {
    return this.http.post<Application>(this.applicationUrl, application);
  }

  deleteApplication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.applicationUrl}/${id}`);
  }
}
