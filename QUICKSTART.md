# Quick Start Guide - Job Portal

## Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Both Servers

**Terminal 1 - Angular Development Server:**

```bash
npm start
```

**Terminal 2 - JSON Server (Backend):**

```bash
npx json-server --watch db.json --port 3001
```

### Step 3: Open in Browser

Navigate to: http://localhost:4200

## Accessing Features

### 🔍 Browse Jobs

1. Click "Jobs" in the navbar
2. View all available job listings
3. Click "View Details" on any job card

### 📝 Apply for a Job

1. From job details, click "Apply Now"
2. Fill in the application form
3. Click "Submit Application"

### 👔 Recruiter Dashboard

1. Open browser console: `F12`
2. Run: `localStorage.setItem('userRole', 'recruiter')`
3. Click "Recruiter" in navbar

### ➕ Post a New Job

1. Go to Recruiter Dashboard
2. Click "Post New Job" tab
3. Fill in all fields:
   - Job Title
   - Company Name
   - Location
   - Salary
   - Experience Required
   - Job Description
   - Posted Date
4. Click "Post Job"

### 📊 View Applications

1. In Recruiter Dashboard
2. Click "Applications" tab
3. See all submitted applications

## Sample Data

The `db.json` file contains 3 sample jobs:

1. **Frontend Developer** at Google
2. **Backend Developer** at Microsoft
3. **Full Stack Developer** at Amazon

## API Documentation

All API calls use http://localhost:3001

### Jobs

- `GET /jobs` - All jobs
- `GET /jobs/1` - Job with ID 1
- `POST /jobs` - Create new job
- `PUT /jobs/1` - Update job
- `DELETE /jobs/1` - Delete job

### Applicants & Applications

- `GET /applicants` - All applicants
- `POST /applicants` - Create applicant
- `GET /applications` - All applications
- `POST /applications` - Submit application

## Keyboard Shortcuts

- `Ctrl+K` or `Cmd+K` in browser - Open search (if implemented)
- `F12` - Open browser developer tools
- `Ctrl+Shift+C` - Inspect element

## Useful Console Commands

### Enable Recruiter Mode

```javascript
localStorage.setItem('userRole', 'recruiter');
location.reload();
```

### Disable Recruiter Mode

```javascript
localStorage.removeItem('userRole');
location.reload();
```

### View All Stored Data

```javascript
console.log(localStorage);
```

## Common Issues & Solutions

### Issue: Jobs not loading

**Solution:**

- Ensure JSON server is running on port 3001
- Check browser console for CORS errors
- Verify db.json exists in project root

### Issue: Can't access dashboard

**Solution:**

- Set recruiter role in console (see above)
- Hard refresh page (Ctrl+Shift+R)
- Clear localStorage and set role again

### Issue: Form validation errors

**Solution:**

- Ensure all required fields are filled
- Email must be valid format (example@domain.com)
- Experience must be a number
- Check error messages under form fields

## Project Structure at a Glance

```
src/
├── app/
│   ├── components/        # UI Components
│   ├── services/          # API Services
│   ├── models/            # TypeScript Interfaces
│   ├── guards/            # Route Guards
│   └── app.routes.ts      # Routes
├── db.json                # Mock Database
└── index.html             # HTML Entry Point
```

## Next Steps to Learn

1. Explore the component files in `src/app/components/`
2. Review service implementations in `src/app/services/`
3. Understand routing in `src/app/app.routes.ts`
4. Check form validation in `apply-job.component.ts`
5. Study guard logic in `src/app/guards/recruiter.guard.ts`

## Build for Production

```bash
npm run build
```

Output goes to `dist/job-portal/`

## Run Tests

```bash
npm test
```

## Development Tips

- Use VS Code with Angular extension
- Install Angular DevTools browser extension
- Enable source maps for debugging
- Use reactive forms for better control
- Keep services focused on single responsibility

## Useful Resources

- [Angular Documentation](https://angular.dev)
- [Angular Material](https://material.angular.io)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev)

---

**You're all set! Start exploring the Job Portal now! 🎉**
