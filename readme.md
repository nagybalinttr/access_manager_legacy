# Password Manager - TypeScript/React

A secure, modern password manager built with TypeScript, React, and Node.js. This project is a complete rewrite of the original PHP application using modern web technologies.

## 🚀 Features

- **Secure Authentication**: JWT-based authentication with refresh tokens
- **Password Management**: Create, read, update, and delete password entries
- **Category Organization**: Organize passwords into color-coded categories
- **Client-Side Encryption**: Zero-knowledge architecture with client-side encryption
- **Password Generation**: Generate strong, customizable passwords
- **Responsive Design**: Mobile-first responsive design with dark/light theme
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- **Real-time Updates**: Real-time updates using React Query
- **Type Safety**: Full TypeScript support with strict type checking

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **React Query** for server state management
- **React Router** for navigation
- **React Hook Form** for form management
- **Framer Motion** for animations

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **Prisma** as ORM
- **PostgreSQL** database
- **JWT** for authentication
- **bcrypt** for password hashing
- **Modern encryption** (AES-256-GCM)

### DevOps
- **Docker** and **Docker Compose** for containerization
- **ESLint** and **Prettier** for code quality
- **Vitest** for frontend testing
- **Jest** for backend testing

## 📋 Prerequisites

- Node.js 18+ 
- Docker and Docker Compose
- PostgreSQL (if running locally)

## 🏃‍♂️ Quick Start

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd access-manager-szakdolgozat
   ```

2. **Start the application**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: localhost:5432

### Local Development

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials and secrets
   ```

4. **Set up the database**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

### Backend (.env)
```env
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/password_manager?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_REFRESH_SECRET="your-super-secret-refresh-jwt-key-here"

# Encryption Configuration
ENCRYPTION_SECRET="your-32-character-encryption-secret-key"

# Server Configuration
PORT=5000
NODE_ENV="development"
CORS_ORIGIN="http://localhost:3000"
```

### Frontend (.env)
```env
VITE_API_URL="http://localhost:5000"
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
npm run test:coverage
```

### Frontend Tests
```bash
cd frontend
npm run test
npm run test:coverage
```

## 🏗️ Project Structure

```
├── backend/                 # Backend API server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript types
│   │   └── config/          # Configuration
│   ├── prisma/              # Database schema
│   └── package.json
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Route components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   └── types/           # TypeScript types
│   └── package.json
├── docker/                  # Docker configurations
├── docs/                    # Documentation
├── backup/                  # Original PHP application
├── docker-compose.yml       # Docker Compose config
└── README.md
```

## 🔐 Security Features

- **Zero-knowledge architecture**: Client-side encryption before transmission
- **Modern encryption**: AES-256-GCM encryption for stored data
- **Secure authentication**: JWT tokens with refresh token rotation
- **Password hashing**: bcrypt with configurable salt rounds
- **Rate limiting**: Protection against brute force attacks
- **CSRF protection**: SameSite cookies and CSRF tokens
- **Security headers**: Comprehensive security headers via Helmet.js

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token

### Password Management
- `GET /api/passwords` - Get user passwords
- `POST /api/passwords` - Create new password
- `PUT /api/passwords/:id` - Update password
- `DELETE /api/passwords/:id` - Delete password

### Categories
- `GET /api/categories` - Get user categories
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Original PHP application for inspiration and requirements
- React and Node.js communities for excellent tooling
- All contributors and maintainers

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Note**: This is a thesis project (szakdolgozat) demonstrating modern web development practices and security implementations in password management systems. 