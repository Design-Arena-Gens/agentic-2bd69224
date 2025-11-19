# WorkFlicks CMS - Job Portal Management System

A robust, scalable Content Management System for the WorkFlicks.in Job Portal built with Firebase, Google Cloud, and Next.js.

## Features

### 🎯 Core Functionality
- **Role-Based Access Control (RBAC)**: Super Admin, Admin, Recruiter, and Job Seeker roles
- **Job Management**: Create, edit, and manage job postings with full lifecycle tracking
- **Company Management**: Manage company profiles, verification status, and branding
- **Application Tracking**: Review and process job applications with status workflow
- **Audit Logging**: Complete activity tracking for compliance and security
- **System Settings**: Configure platform-wide settings and preferences

### 🔒 Security
- Firebase Authentication (Email/Password & Google Sign-in)
- Custom Claims for role management
- Firestore Security Rules for data access control
- Storage Security Rules for file uploads
- Data encryption at rest and in transit
- Comprehensive audit logging

### 🏗️ Architecture
- **Frontend**: Next.js 14 with React & TypeScript
- **Backend**: Firebase (Firestore, Auth, Storage, Cloud Functions)
- **Database**: Cloud Firestore with indexed queries
- **Storage**: Firebase Cloud Storage for media assets
- **Hosting**: Vercel for global CDN delivery

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Firebase account
- Vercel account (for deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd workflicks-cms
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password and Google)
   - Create a Firestore database
   - Create a Storage bucket
   - Copy your Firebase config

4. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Firebase credentials:
```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

5. Deploy Firestore rules:
```bash
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
firebase deploy --only firestore:indexes
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

Build the application:
```bash
npm run build
```

### Deployment

Deploy to Vercel:
```bash
vercel deploy --prod
```

## User Roles

### Super Admin
- Full system access
- Manage all admins and users
- Configure system settings
- View audit logs
- Security management

### Admin
- Manage jobs, companies, and applications
- User management (non-admin users)
- View audit logs
- System settings

### Recruiter
- Manage jobs for their company
- Review applications
- Update application status

### Job Seeker
- Browse jobs
- Submit applications
- Track application status

## Project Structure

```
workflicks-cms/
├── app/                      # Next.js app directory
│   ├── dashboard/           # Dashboard pages
│   │   ├── jobs/           # Job management
│   │   ├── companies/      # Company management
│   │   ├── applications/   # Application management
│   │   ├── users/          # User management
│   │   ├── audit/          # Audit logs
│   │   ├── security/       # Security center
│   │   └── settings/       # System settings
│   ├── login/              # Authentication
│   └── globals.css         # Global styles
├── components/              # Reusable components
│   ├── Sidebar.tsx         # Navigation sidebar
│   └── ProtectedRoute.tsx  # Route protection
├── lib/                     # Utilities and configs
│   ├── firebase.ts         # Firebase initialization
│   ├── types.ts            # TypeScript types
│   └── auth-context.tsx    # Auth state management
├── firestore.rules         # Firestore security rules
├── storage.rules           # Storage security rules
└── firebase.json           # Firebase configuration
```

## Security Rules

The CMS implements strict security rules:

- **Firestore Rules**: Role-based document access control
- **Storage Rules**: File type and size validation
- **Authentication**: Custom claims for RBAC
- **Data Validation**: Strictly typed schemas

## Technologies

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Firebase**: Backend infrastructure
  - Firestore: NoSQL database
  - Authentication: User management
  - Storage: File storage
  - Cloud Functions: Serverless logic
- **React Icons**: Icon library

## License

Proprietary - WorkFlicks.in

## Support

For support, email support@workflicks.in
