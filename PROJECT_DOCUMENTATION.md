# Job Portal and Recruitment Management System

A modern, fully-functional Job Portal and Recruitment Management System built with Angular 21 and TypeScript. This single-page application (SPA) connects job seekers and recruiters through an interactive and responsive platform.

## Project Overview

This project demonstrates advanced Angular concepts including:

- Component Architecture & Data Binding
- Services and Dependency Injection
- Reactive Forms and Form Validation
- Routing with Guards
- Angular Material UI Components
- RxJS Observables
- HTTP Client Integration
- TypeScript Interfaces & Type Safety

## Features

### For Job Seekers

- **Browse Jobs**: View all available job postings with detailed information
- **Job Details**: Explore comprehensive job descriptions including salary, experience requirements, and company info
- **Apply for Jobs**: Submit job applications with personal information and resume

### For Recruiters

- **Post Jobs**: Create new job openings with complete details
- **Manage Postings**: View and delete job listings
- **Track Applications**: Monitor applicant submissions for posted jobs

## Tech Stack

- **Framework**: Angular 21
- **Language**: TypeScript 5.9
- **UI Library**: Angular Material 21
- **HTTP Client**: Angular HttpClient with RxJS Observables
- **Forms**: Reactive Forms with Validators
- **Styling**: CSS3 + Material Design
- **Backend**: JSON Server (mock API)
- **Development**: Node.js, npm, Angular CLI

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/                 # Navigation bar component
│   │   ├── job-list/               # Display all jobs
│   │   ├── job-detail/             # Job detail view
│   │   ├── apply-job/              # Job application form
│   │   └── company-dashboard/      # Recruiter dashboard
│   ├── services/
│   │   ├── job.service.ts          # Job CRUD operations
│   │   ├── applicant.service.ts    # Applicant & Application management
│   │   └── company.service.ts      # Company management
│   ├── models/
│   │   ├── job.model.ts            # Job interface
│   │   ├── applicant.model.ts      # Applicant interface
│   │   ├── application.model.ts    # Application interface
│   │   └── company.model.ts        # Company interface
│   ├── guards/
│   │   └── recruiter.guard.ts      # Route protection for recruiters
│   ├── app.routes.ts               # Application routing configuration
│   ├── app.config.ts               # App configuration & providers
│   └── app.ts                      # Root component
├── db.json                          # Mock database
└── index.html                       # Entry point
```

## Setup Instructions

### 1. Prerequisites

- Node.js (v16+) and npm
- Angular CLI v21

### 2. Installation

```bash
# Navigate to project directory
cd job-portal

# Install dependencies
npm install

# Install Angular Animations (if not included)
npm install @angular/animations
```

### 3. Running the Application

**Terminal 1 - Start Angular Dev Server:**

```bash
npm start
```

The application will be available at `http://localhost:4200`

**Terminal 2 - Start JSON Server (Mock Backend):**

```bash
npx json-server --watch db.json --port 3001
```

### 4. Building for Production

```bash
npm run build
```

The compiled output will be in the `dist/` directory.

## API Endpoints

The application uses a mock backend with the following endpoints:

- `GET /jobs` - Retrieve all jobs
- `GET /jobs/:id` - Get job details
- `POST /jobs` - Create a new job
- `PUT /jobs/:id` - Update a job
- `DELETE /jobs/:id` - Delete a job
- `GET /applicants` - Get all applicants
- `POST /applicants` - Create a new applicant
- `GET /applications` - Get all applications
- `POST /applications` - Create an application
- `GET /companies` - Get all companies

## Key Components

### 1. **Navbar Component**

- Navigation across all pages
- Links to jobs and recruiter dashboard
- Persistent top navigation bar

### 2. **Job List Component**

- Displays all available jobs in card format
- Shows job title, company, location, and salary
- Links to detailed job view

### 3. **Job Detail Component**

- Complete job information display
- Apply button for job seekers
- Navigation controls

### 4. **Apply Job Component**

- Reactive form with validation
- Fields: Name, Email, Experience, Resume
- Form submission with success feedback

### 5. **Company Dashboard Component**

- Three tabs: Post Jobs, View Jobs, Applications
- Job posting form with Material Design
- Job management (delete operations)
- Application tracking table

### 6. **Recruiter Guard**

- Protects the dashboard route
- Checks for recruiter role in localStorage
- Redirects unauthorized users

## Services

### Job Service

Handles all job-related API operations:

- `getJobs()` - Fetch all jobs
- `getJobById(id)` - Fetch specific job
- `createJob(job)` - Post new job
- `updateJob(id, job)` - Update job details
- `deleteJob(id)` - Remove job

### Applicant Service

Manages applicants and applications:

- `createApplicant(applicant)` - Register new applicant
- `getApplications()` - Fetch all applications
- `createApplication(application)` - Submit application

### Company Service

Company management operations:

- `getCompanies()` - Fetch all companies
- `createCompany(company)` - Register new company

## Data Models

### Job Interface

```typescript
interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: number;
  experience: string;
  description: string;
  postedDate: Date;
}
```

### Applicant Interface

```typescript
interface Applicant {
  id: number;
  name: string;
  email: string;
  experience: number;
  resume?: string;
}
```

### Application Interface

```typescript
interface Application {
  id?: number;
  jobId: number;
  applicantId: number;
  appliedDate: Date;
}
```

### Company Interface

```typescript
interface Company {
  id: number;
  name: string;
  email: string;
}
```

## Routing Configuration

The application uses Angular's modern routing system:

```
'/' → Redirect to '/jobs'
'/jobs' → Job list page
'/job/:id' → Job detail page
'/apply/:id' → Job application form
'/dashboard' → Recruiter dashboard (protected by RecruiterGuard)
```

## Accessing Recruiter Dashboard

To access the recruiter dashboard:

1. Open browser console (F12)
2. Run: `localStorage.setItem('userRole', 'recruiter')`
3. Navigate to `/dashboard`

## Testing

Run the test suite:

```bash
npm test
```

Each component includes a spec file with basic tests that can be expanded.

## Styling

The application uses:

- **Angular Material** - Pre-built UI components
- **CSS3** - Custom styling for specific components
- **Responsive Design** - Mobile-friendly layout

## Features Demonstrated

✅ TypeScript interfaces and strong typing
✅ Component composition and reusability
✅ Reactive Forms with validation
✅ RxJS Observables and Operators
✅ HTTP Client and API integration
✅ Route guards and protection
✅ Dependency Injection
✅ Angular Material integration
✅ Responsive UI design
✅ Form handling and submission
✅ Data binding and directives

## Future Enhancements

- Authentication system with JWT tokens
- Pagination for job listings
- Advanced search and filtering
- Email notifications
- File upload for resumes
- Interview scheduling
- Rating and review system
- Database integration (SQL/NoSQL)
- User profile management
- Analytics dashboard

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

The application uses:

- Angular's built-in change detection optimization
- Lazy loading for routes (can be implemented)
- Tree-shaking for unused code elimination
- Production optimizations with `ng build --prod`

## Troubleshooting

### Port 4200 already in use

```bash
ng serve --port 4300
```

### Port 3001 already in use

```bash
npx json-server --watch db.json --port 3002
# Update service URLs accordingly
```

### Module not found errors

```bash
npm install
rm -rf node_modules package-lock.json
npm install
```

### Changes not reflecting

- Clear browser cache (Ctrl+Shift+Delete)
- Restart Angular dev server
- Check browser console for errors

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Author

Created as a learning project demonstrating Angular best practices and modern web development techniques.

## Support

For issues, questions, or suggestions:

- Check the documentation
- Review Angular official docs: https://angular.dev
- Check Material docs: https://material.angular.io

---

**Happy Coding! 🚀**
