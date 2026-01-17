import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecruiterGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    // Simple check - in a real app, you'd verify user credentials/role
    const isRecruiter = localStorage.getItem('userRole') === 'recruiter';

    if (isRecruiter) {
      return true;
    } else {
      // Redirect to jobs page if not a recruiter
      alert('You need to be logged in as a recruiter to access this page.');
      this.router.navigate(['/jobs']);
      return false;
    }
  }
}
