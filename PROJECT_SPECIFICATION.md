# Password Manager - TypeScript/React Rewrite Specification

## Project Overview

Rewrite the existing PHP-based Password Manager application using modern web technologies. The application should be a secure, web-based password management system that allows users to store, organize, and manage their passwords and access credentials.

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling and development server
- **React Router** for client-side routing
- **React Hook Form** for form management
- **React Query (TanStack Query)** for server state management
- **Tailwind CSS** for styling
- **Headless UI** for accessible components
- **Lucide React** for icons
- **Framer Motion** for animations

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **Prisma** as ORM
- **PostgreSQL** as database
- **bcrypt** for password hashing
- **jsonwebtoken** for authentication
- **crypto** (Node.js built-in) for encryption
- **zod** for request validation
- **helmet** for security headers
- **cors** for cross-origin resource sharing

### Development Tools
- **ESLint** and **Prettier** for code formatting
- **Husky** for git hooks
- **Jest** and **React Testing Library** for testing
- **Docker** for containerization
- **TypeScript** strict mode enabled

## Architecture

### Frontend Architecture
```
src/
├── components/          # Reusable UI components
├── pages/              # Route components
├── hooks/              # Custom React hooks
├── services/           # API service layer
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
├── contexts/           # React contexts
├── assets/             # Static assets
└── styles/             # Global styles
```

### Backend Architecture
```
src/
├── controllers/        # Request handlers
├── services/          # Business logic
├── models/            # Prisma models
├── middleware/        # Express middleware
├── routes/            # API routes
├── utils/             # Utility functions
├── types/             # TypeScript types
├── config/            # Configuration
└── validators/        # Request validation schemas
```

## Core Features

### 1. Authentication & User Management
- **User Registration**
  - Email validation
  - Strong password requirements (min 12 chars, mixed case, numbers, symbols)
  - Account verification via email
- **User Login**
  - JWT-based authentication
  - Session management with refresh tokens
  - "Remember me" functionality
- **User Profile**
  - Profile information management
  - Password change functionality
  - Account deletion

### 2. Password Management
- **Password Categories**
  - Create, edit, delete categories
  - Color-coded categories
  - Category-based organization
- **Password Entries**
  - Dynamic field system (username, password, URL, notes, custom fields)
  - Encrypted storage of sensitive data
  - Password strength indicator
  - Password generation with customizable options
  - Password history tracking
- **Password Operations**
  - Copy to clipboard with auto-clear
  - Reveal/hide password functionality
  - Bulk operations (delete, move categories)
  - Search and filter functionality

### 3. Security Features
- **Encryption**
  - Client-side encryption of sensitive data before sending to server
  - Server-side encryption of stored data
  - Zero-knowledge architecture principles
- **Access Control**
  - JWT-based authentication
  - Role-based access control (user, admin)
  - Session timeout and auto-logout
- **Security Measures**
  - Password breach checking integration
  - Two-factor authentication support
  - Secure password sharing (optional)
  - Activity logging

### 4. User Interface
- **Responsive Design**
  - Mobile-first approach
  - Desktop and tablet optimization
  - Dark/light theme toggle
- **Modern UI Components**
  - Clean, intuitive interface
  - Modal dialogs for forms
  - Toast notifications
  - Loading states and skeletons
- **Accessibility**
  - WCAG 2.1 compliance
  - Keyboard navigation
  - Screen reader support

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  is_verified BOOLEAN DEFAULT false,
  role VARCHAR(20) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Categories Table
```sql
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(150) NOT NULL,
  color VARCHAR(7) DEFAULT '#3B82F6',
  icon VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Password Entries Table
```sql
CREATE TABLE password_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  encrypted_data TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_accessed TIMESTAMP
);
```

### Sessions Table
```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  refresh_token VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset confirmation

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/change-password` - Change password
- `DELETE /api/users/account` - Delete account

### Categories
- `GET /api/categories` - Get user categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Password Entries
- `GET /api/passwords` - Get passwords (with pagination, filtering)
- `POST /api/passwords` - Create password entry
- `PUT /api/passwords/:id` - Update password entry
- `DELETE /api/passwords/:id` - Delete password entry
- `GET /api/passwords/:id` - Get specific password entry
- `POST /api/passwords/generate` - Generate password

### Utility
- `POST /api/utils/check-breach` - Check password breach
- `GET /api/utils/password-strength` - Analyze password strength

## Security Requirements

### Encryption Strategy
1. **Client-side encryption** of sensitive fields before API calls
2. **Server-side encryption** of stored data using AES-256-GCM
3. **Key derivation** using PBKDF2 with user's master password
4. **Zero-knowledge architecture** - server cannot decrypt user data

### Authentication & Authorization
1. **JWT tokens** with short expiration (15 minutes)
2. **Refresh tokens** with longer expiration (7 days)
3. **Role-based access control** (RBAC)
4. **Rate limiting** on authentication endpoints
5. **CSRF protection** using SameSite cookies

### Data Protection
1. **Input validation** using Zod schemas
2. **SQL injection prevention** through Prisma ORM
3. **XSS protection** through proper escaping
4. **Secure headers** using Helmet.js
5. **HTTPS enforcement** in production

## UI/UX Requirements

### Design System
- **Color palette** with primary, secondary, and accent colors
- **Typography** with consistent font sizes and weights
- **Spacing** using Tailwind's spacing scale
- **Components** following atomic design principles

### User Experience
- **Loading states** for all async operations
- **Error handling** with user-friendly messages
- **Success feedback** for completed actions
- **Keyboard shortcuts** for power users
- **Search functionality** with fuzzy matching

### Responsive Design
- **Mobile-first** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch-friendly** interface for mobile devices
- **Optimized performance** for all devices

## Development Guidelines

### Code Quality
- **TypeScript strict mode** enabled
- **ESLint** with strict rules
- **Prettier** for consistent formatting
- **Husky** for pre-commit hooks
- **100% type coverage** for critical paths

### Testing Strategy
- **Unit tests** for utilities and services
- **Integration tests** for API endpoints
- **Component tests** for React components
- **E2E tests** for critical user flows
- **Minimum 80% code coverage**

### Performance
- **Code splitting** for route-based chunks
- **Lazy loading** for non-critical components
- **Memoization** for expensive calculations
- **Virtual scrolling** for large lists
- **Service worker** for offline functionality

### Security
- **Environment variables** for sensitive configuration
- **Secrets management** using secure storage
- **Regular dependency updates** and security audits
- **OWASP guidelines** compliance
- **Penetration testing** before deployment

## Deployment Strategy

### Development Environment
- **Docker Compose** for local development
- **Hot reload** for frontend and backend
- **Database migrations** using Prisma
- **Environment configuration** using .env files

### Production Environment
- **Docker containers** for deployment
- **PostgreSQL** as production database
- **Redis** for session storage and caching
- **Nginx** as reverse proxy
- **SSL/TLS** certificates for HTTPS
- **Monitoring** and logging setup

## Migration Strategy

### Data Migration
1. **Export** existing data from PHP application
2. **Transform** data to match new schema
3. **Re-encrypt** passwords using new encryption method
4. **Import** data into new PostgreSQL database
5. **Verify** data integrity and user access

### User Migration
1. **Notification** to existing users about migration
2. **Account verification** process for security
3. **Password reset** requirement for enhanced security
4. **Gradual rollout** with fallback to old system
5. **Support documentation** for users

## Future Enhancements

### Advanced Features
- **Secure password sharing** between users
- **Team/organization** support
- **Password auditing** and compliance reporting
- **Mobile application** using React Native
- **Browser extension** for auto-fill functionality

### Integrations
- **SSO providers** (Google, Microsoft, etc.)
- **Password breach monitoring** services
- **Backup and sync** with cloud storage
- **API access** for third-party integrations
- **Import/export** from other password managers

## Success Criteria

### Performance Metrics
- **Page load time** < 2 seconds
- **API response time** < 200ms
- **Database queries** optimized for performance
- **Bundle size** < 500KB (gzipped)

### Security Metrics
- **Zero known vulnerabilities** in dependencies
- **Security headers** properly configured
- **Encryption** properly implemented
- **Access controls** functioning correctly

### User Experience Metrics
- **User satisfaction** > 4.5/5
- **Task completion rate** > 95%
- **Error rate** < 1%
- **Accessibility** WCAG 2.1 AA compliant

This specification provides a comprehensive roadmap for rewriting the Password Manager application using modern web technologies while maintaining security and usability as top priorities. 