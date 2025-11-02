# 🚗 CarLinker - Automotive Service Platform

<div align="center">

![CarLinker](https://img.shields.io/badge/CarLinker-Automotive_Platform-blue?style=for-the-badge)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.2.3-green?style=for-the-badge&logo=spring)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.2-blue?style=for-the-badge&logo=typescript)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange?style=for-the-badge&logo=mysql)

**A comprehensive automotive service platform connecting car owners with automotive experts**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Architecture](#-architecture) • [API Documentation](#-api-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup-spring-boot)
  - [Frontend Setup](#frontend-setup-react)
- [Architecture](#-architecture)
- [API Documentation](#-api-documentation)
- [User Roles](#-user-roles)
- [Database Schema](#-database-schema)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**CarLinker** is a full-stack automotive service platform that bridges the gap between car owners and automotive experts. The platform provides a comprehensive ecosystem for:

- 🚙 **Car Management** - Users can list, browse, and manage their vehicles
- 👨‍🔧 **Expert Services** - Connect with certified automotive experts
- 📅 **Appointment Booking** - Schedule test drives and consultations
- 💬 **Consultations** - Real-time communication with experts
- 🛒 **Shop** - Browse and purchase automotive products
- 📊 **Admin Dashboard** - Comprehensive management tools
- 🔐 **Secure Authentication** - JWT-based authentication system

---

## ✨ Features

### For Car Owners (Users)
- ✅ Browse and search available cars
- ✅ Add and manage personal vehicles
- ✅ Book test drive appointments
- ✅ Schedule consultations with experts
- ✅ View expert profiles and ratings
- ✅ Shop for automotive products
- ✅ Manage profile and preferences

### For Automotive Experts
- ✅ Create and manage professional profile
- ✅ Complete onboarding process with certifications
- ✅ Manage service reservations
- ✅ Track appointments and consultations
- ✅ Update availability and services offered
- ✅ View earnings and subscription status

### For Administrators
- ✅ User management (view, edit, activate/deactivate)
- ✅ Car listings management
- ✅ Expert verification and approval
- ✅ Subscription management
- ✅ Onboarding request review
- ✅ System-wide analytics and reporting

---

## 🛠 Tech Stack

### Backend (Spring Boot)
| Technology | Version | Purpose |
|------------|---------|---------|
| **Spring Boot** | 3.2.3 | Core framework |
| **Spring Security** | 3.2.3 | Authentication & Authorization |
| **Spring Data JPA** | 3.2.3 | Database ORM |
| **MySQL** | 8.x | Relational Database |
| **JWT (JJWT)** | 0.11.5 | Token-based authentication |
| **Lombok** | Latest | Reduce boilerplate code |
| **Maven** | 3.x | Dependency management |
| **Java** | 17/19 | Programming language |

### Frontend (React + TypeScript)
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | UI Framework |
| **TypeScript** | 5.0.2 | Type-safe JavaScript |
| **Vite** | 4.3.9 | Build tool & dev server |
| **React Router** | 6.11.2 | Client-side routing |
| **TanStack Query** | 4.6.1 | Data fetching & caching |
| **React Hook Form** | 7.51.0 | Form management |
| **Zod** | 3.22.4 | Schema validation |
| **TailwindCSS** | 3.3.2 | Utility-first CSS |
| **React Icons** | 5.0.1 | Icon library |
| **React Hot Toast** | 2.4.1 | Toast notifications |
| **JWT Decode** | 2.2.0 | JWT token parsing |

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **TypeScript** - Static type checking

---

## 📁 Project Structure

```
project/
├── CarLinker_client/                 # Frontend React Application
│   ├── src/
│   │   ├── api/                     # API service layer
│   │   │   └── services/            # API service modules
│   │   │       ├── adminServices.ts
│   │   │       ├── appointmentServices.ts
│   │   │       ├── authServices.ts
│   │   │       ├── carServices.ts
│   │   │       ├── consultationServices.ts
│   │   │       ├── expertServices.ts
│   │   │       ├── expertProfileServices.ts
│   │   │       ├── subscriptionServices.ts
│   │   │       └── userController.ts
│   │   ├── assets/                  # Static assets (images, icons)
│   │   ├── components/              # Reusable components
│   │   │   ├── commons/             # Common components
│   │   │   └── ui/                  # UI components
│   │   │       ├── aside/           # Sidebar navigation
│   │   │       ├── footer/          # Footer component
│   │   │       ├── headers/         # Header/AppBar
│   │   │       └── modals/          # Modal dialogs
│   │   ├── constants/               # App constants
│   │   ├── context/                 # React Context providers
│   │   │   ├── authContext/         # Authentication context
│   │   │   └── ProtectionRouter/    # Route protection
│   │   ├── data/                    # Static data
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── pages/                   # Page components
│   │   │   ├── auth/                # Authentication pages
│   │   │   ├── expert/              # Expert dashboard pages
│   │   │   │   ├── Dashboard/
│   │   │   │   ├── Onboarding/
│   │   │   │   └── Reservations/
│   │   │   └── main/                # Main application pages
│   │   │       ├── AddCar/
│   │   │       ├── AdminDashbord/
│   │   │       ├── Contact/
│   │   │       ├── Expore Cars/
│   │   │       ├── Experts/
│   │   │       ├── ExpertDashboard/
│   │   │       ├── Home/
│   │   │       ├── Shop/
│   │   │       └── User/
│   │   ├── routes/                  # Route definitions
│   │   ├── types/                   # TypeScript type definitions
│   │   ├── utils/                   # Utility functions
│   │   ├── App.tsx                  # Root component
│   │   ├── main.tsx                 # Entry point
│   │   └── apiConfig.ts             # API configuration
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
└── carlinker_spring/                # Backend Spring Boot Application
    ├── src/
    │   ├── main/
    │   │   ├── java/com/carlinker/
    │   │   │   ├── config/          # Security & CORS configuration
    │   │   │   ├── configuration/   # App configuration
    │   │   │   ├── controllers/     # REST API Controllers
    │   │   │   │   ├── AdminController.java
    │   │   │   │   ├── AdminExpertController.java
    │   │   │   │   ├── AdminOnboardingController.java
    │   │   │   │   ├── AdminSubscriptionController.java
    │   │   │   │   ├── AppointmentController.java
    │   │   │   │   ├── AuthController.java
    │   │   │   │   ├── CarController.java
    │   │   │   │   ├── ConsultationController.java
    │   │   │   │   ├── ExpertController.java
    │   │   │   │   ├── ExpertOnboardingController.java
    │   │   │   │   ├── ExpertProfileController.java
    │   │   │   │   ├── ExpertReservationController.java
    │   │   │   │   └── UserController.java
    │   │   │   ├── dtos/            # Data Transfer Objects
    │   │   │   ├── entities/        # JPA Entities
    │   │   │   │   ├── User.java
    │   │   │   │   ├── Car.java
    │   │   │   │   ├── Expert.java
    │   │   │   │   ├── ExpertCertification.java
    │   │   │   │   ├── ExpertLocation.java
    │   │   │   │   ├── ExpertOnboarding.java
    │   │   │   │   ├── ExpertReservation.java
    │   │   │   │   ├── ExpertService.java
    │   │   │   │   ├── ExpertStaff.java
    │   │   │   │   ├── ExpertSubscription.java
    │   │   │   │   ├── Appointment.java
    │   │   │   │   └── Consultation.java
    │   │   │   ├── enums/           # Enumerations
    │   │   │   ├── repositories/    # JPA Repositories
    │   │   │   ├── services/        # Business logic
    │   │   │   │   ├── admin/
    │   │   │   │   ├── appointment/
    │   │   │   │   ├── auth/
    │   │   │   │   ├── car/
    │   │   │   │   ├── consultation/
    │   │   │   │   ├── expert/
    │   │   │   │   ├── jwt/
    │   │   │   │   ├── onboarding/
    │   │   │   │   └── subscription/
    │   │   │   ├── util/            # Utility classes
    │   │   │   └── CarlinkerSpringApplication.java
    │   │   └── resources/
    │   │       ├── application.properties
    │   │       ├── static/
    │   │       └── templates/
    │   └── test/                    # Test classes
    └── pom.xml                      # Maven configuration
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Java Development Kit (JDK)** 17 or 19
- **Maven** 3.6+
- **Node.js** 16+ and npm/yarn
- **MySQL** 8.0+
- **Git**

### Backend Setup (Spring Boot)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project/carlinker_spring
   ```

2. **Configure MySQL Database**
   
   Create a MySQL database:
   ```sql
   CREATE DATABASE carLinker2;
   ```

3. **Update Database Configuration**
   
   Edit `src/main/resources/application.properties`:
   ```properties
   server.port=8083
   
   spring.datasource.url=jdbc:mysql://localhost/carLinker2?createDatabaseIfNotExist=true
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   
   spring.jpa.hibernate.ddl-auto=update
   spring.jpa.show-sql=true
   ```

4. **Build and Run**
   ```bash
   # Using Maven Wrapper (recommended)
   ./mvnw clean install
   ./mvnw spring-boot:run
   
   # Or using Maven directly
   mvn clean install
   mvn spring-boot:run
   ```

5. **Verify Backend is Running**
   
   The backend should be running on `http://localhost:8083`
   
   **Access Swagger UI:** Open `http://localhost:8083/swagger-ui.html` in your browser to view the interactive API documentation

### Frontend Setup (React)

1. **Navigate to Frontend Directory**
   ```bash
   cd ../CarLinker_client
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure API Endpoint**
   
   The API endpoint is configured in `src/apiConfig.ts`:
   ```typescript
   export const baseUrl = 'http://localhost:8083';
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Access the Application**
   
   Open your browser and navigate to `http://localhost:5173`

### Build for Production

**Backend:**
```bash
cd carlinker_spring
./mvnw clean package
java -jar target/carlinker_spring-0.0.1-SNAPSHOT.jar
```

**Frontend:**
```bash
cd CarLinker_client
npm run build
# Build output will be in the 'dist' folder
```

---

## 🏗 Architecture

### System Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────┐
│                 │         │                  │         │             │
│  React Client   │ ◄─────► │  Spring Boot API │ ◄─────► │   MySQL DB  │
│  (Port 5173)    │  HTTP   │   (Port 8083)    │   JPA   │             │
│                 │  REST   │                  │         │             │
└─────────────────┘         └──────────────────┘         └─────────────┘
        │                            │
        │                            │
        ▼                            ▼
   TailwindCSS              Spring Security
   React Router                   JWT
   TanStack Query            Hibernate ORM
```

### Backend Architecture (Layered)

```
┌──────────────────────────────────────────┐
│          Controllers Layer               │
│  (REST API Endpoints - @RestController)  │
└──────────────────┬───────────────────────┘
                   │
┌──────────────────▼───────────────────────┐
│          Services Layer                  │
│  (Business Logic - @Service)             │
└──────────────────┬───────────────────────┘
                   │
┌──────────────────▼───────────────────────┐
│       Repositories Layer                 │
│  (Data Access - @Repository)             │
└──────────────────┬───────────────────────┘
                   │
┌──────────────────▼───────────────────────┐
│          Entities Layer                  │
│  (JPA Entities - @Entity)                │
└──────────────────────────────────────────┘
```

### Frontend Architecture

```
┌──────────────────────────────────────────┐
│              Pages                       │
│  (Route Components)                      │
└──────────────────┬───────────────────────┘
                   │
┌──────────────────▼───────────────────────┐
│           Components                     │
│  (Reusable UI Components)                │
└──────────────────┬───────────────────────┘
                   │
┌──────────────────▼───────────────────────┐
│          API Services                    │
│  (HTTP Requests - TanStack Query)        │
└──────────────────┬───────────────────────┘
                   │
┌──────────────────▼───────────────────────┐
│         Context/State                    │
│  (Auth, Global State)                    │
└──────────────────────────────────────────┘
```

---

## 📡 API Documentation

### 🔗 Swagger UI Access

Once the backend is running, you can access the interactive API documentation:

**Swagger UI:** `http://localhost:8083/swagger-ui.html`

**OpenAPI JSON:** `http://localhost:8083/api-docs`

The Swagger UI provides:
- ✅ Interactive API testing
- ✅ Complete endpoint documentation
- ✅ Request/Response schemas
- ✅ Authentication testing with JWT tokens

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | User login | No |
| POST | `/api/auth/refresh` | Refresh JWT token | Yes |

### User Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/user/profile` | Get user profile | Yes (USER) |
| PUT | `/api/user/profile` | Update user profile | Yes (USER) |
| GET | `/api/user/cars` | Get user's cars | Yes (USER) |
| GET | `/api/user/appointments` | Get user appointments | Yes (USER) |
| GET | `/api/user/consultations` | Get user consultations | Yes (USER) |

### Car Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/cars` | Get all cars | No |
| GET | `/api/cars/{id}` | Get car by ID | No |
| POST | `/api/cars` | Add new car | Yes (USER) |
| PUT | `/api/cars/{id}` | Update car | Yes (USER) |
| DELETE | `/api/cars/{id}` | Delete car | Yes (USER) |
| GET | `/api/cars/search` | Search cars | No |

### Expert Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/experts` | Get all experts | No |
| GET | `/api/experts/{id}` | Get expert by ID | No |
| GET | `/api/expert/profile` | Get expert profile | Yes (EXPERT) |
| PUT | `/api/expert/profile` | Update expert profile | Yes (EXPERT) |
| POST | `/api/expert/onboarding` | Submit onboarding | Yes (EXPERT) |
| GET | `/api/expert/reservations` | Get reservations | Yes (EXPERT) |
| PUT | `/api/expert/reservations/{id}` | Update reservation | Yes (EXPERT) |

### Appointment Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/appointments` | Book appointment | Yes (USER) |
| GET | `/api/appointments/{id}` | Get appointment | Yes |
| PUT | `/api/appointments/{id}` | Update appointment | Yes |
| DELETE | `/api/appointments/{id}` | Cancel appointment | Yes |

### Consultation Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/consultations` | Create consultation | Yes (USER) |
| GET | `/api/consultations/{id}` | Get consultation | Yes |
| PUT | `/api/consultations/{id}` | Update consultation | Yes |
| GET | `/api/consultations/user` | Get user consultations | Yes (USER) |

### Admin Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/admin/users` | Get all users | Yes (ADMIN) |
| GET | `/api/admin/users/{id}` | Get user by ID | Yes (ADMIN) |
| PUT | `/api/admin/users/{id}` | Update user | Yes (ADMIN) |
| DELETE | `/api/admin/users/{id}` | Delete user | Yes (ADMIN) |
| GET | `/api/admin/cars` | Get all cars | Yes (ADMIN) |
| GET | `/api/admin/experts` | Get all experts | Yes (ADMIN) |
| PUT | `/api/admin/experts/{id}/approve` | Approve expert | Yes (ADMIN) |
| GET | `/api/admin/subscriptions` | Get subscriptions | Yes (ADMIN) |
| GET | `/api/admin/onboarding` | Get onboarding requests | Yes (ADMIN) |
| PUT | `/api/admin/onboarding/{id}/approve` | Approve onboarding | Yes (ADMIN) |

---

## 👥 User Roles

### 1. **USER** (Car Owner)
- Browse and search cars
- Add/manage personal vehicles
- Book appointments and consultations
- View expert profiles
- Shop for products

### 2. **EXPERT** (Automotive Professional)
- Manage professional profile
- Complete onboarding with certifications
- Manage reservations and appointments
- Provide consultations
- Track earnings

### 3. **ADMIN** (System Administrator)
- Full system access
- User management
- Expert verification
- Content moderation
- Analytics and reporting

---

## 🗄 Database Schema

### Core Entities

#### User
```sql
- id (PK)
- email (unique)
- password (encrypted)
- firstName
- lastName
- phoneNumber
- role (USER, EXPERT, ADMIN)
- isActive
- createdAt
- updatedAt
```

#### Car
```sql
- id (PK)
- userId (FK)
- brand
- model
- year
- price
- mileage
- fuelType
- transmission
- description
- images
- status
- createdAt
```

#### Expert
```sql
- id (PK)
- userId (FK)
- specialization
- experience
- rating
- certifications
- availability
- hourlyRate
- isVerified
```

#### ExpertOnboarding
```sql
- id (PK)
- expertId (FK)
- businessName
- businessType
- location
- certifications
- services
- staff
- status (PENDING, APPROVED, REJECTED)
- submittedAt
```

#### Appointment
```sql
- id (PK)
- userId (FK)
- carId (FK)
- appointmentDate
- appointmentTime
- status
- notes
- createdAt
```

#### Consultation
```sql
- id (PK)
- userId (FK)
- expertId (FK)
- subject
- description
- status
- scheduledDate
- createdAt
```

#### ExpertReservation
```sql
- id (PK)
- expertId (FK)
- userId (FK)
- serviceType
- scheduledDate
- status
- price
- notes
```

#### ExpertSubscription
```sql
- id (PK)
- expertId (FK)
- planType
- startDate
- endDate
- status
- price
```

---

## 💻 Development

### Code Style & Linting

**Frontend:**
```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format

# Type check
npm run type-check
```

**Backend:**
- Follow Java naming conventions
- Use Lombok annotations to reduce boilerplate
- Write meaningful comments for complex logic

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add your feature description"

# Push to remote
git push origin feature/your-feature-name

# Create Pull Request
```

### Commit Message Convention

Follow conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

---

## 🎨 UI/UX Design System

### Color Palette
- **Primary**: Blue gradients (`from-blue-500 to-blue-600`)
- **Secondary**: Purple gradients (`from-purple-500 to-purple-600`)
- **Accent**: Pink gradients (`from-pink-500 to-pink-600`)
- **Background**: `#F8FAFC`
- **Text**: Dark gray for primary, light gray for secondary

### Component Styling
- **Cards**: `rounded-2xl` with `shadow-lg`
- **Buttons**: `rounded-xl` with gradient backgrounds
- **Spacing**: Consistent `p-8`, `gap-6`, `space-y-6`
- **Icons**: Feather Icons from `react-icons/fi`

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- Flexible grid layouts with TailwindCSS

---

## 🧪 Testing

### Backend Testing
```bash
cd carlinker_spring
./mvnw test
```

### Frontend Testing
```bash
cd CarLinker_client
npm run test
```

---

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Encryption**: BCrypt password hashing
- **CORS Configuration**: Controlled cross-origin requests
- **Role-Based Access Control**: Protected routes and endpoints
- **Input Validation**: Zod schema validation on frontend
- **SQL Injection Prevention**: JPA parameterized queries

---

## 🚢 Deployment

### Backend Deployment
1. Build the JAR file: `./mvnw clean package`
2. Deploy to your server or cloud platform
3. Configure environment variables
4. Set up MySQL database
5. Run: `java -jar target/carlinker_spring-0.0.1-SNAPSHOT.jar`

### Frontend Deployment
1. Build: `npm run build`
2. Deploy `dist` folder to:
   - Netlify
   - Vercel
   - AWS S3 + CloudFront
   - Nginx/Apache server

### Environment Variables

**Backend** (`application.properties`):
```properties
server.port=8083
spring.datasource.url=jdbc:mysql://YOUR_DB_HOST/carLinker2
spring.datasource.username=YOUR_DB_USER
spring.datasource.password=YOUR_DB_PASSWORD
```

**Frontend** (`apiConfig.ts`):
```typescript
export const baseUrl = 'YOUR_API_URL';
```

---

## 📊 Performance Optimization

### Frontend
- Code splitting with React.lazy()
- Image optimization
- TanStack Query caching
- Memoization with useMemo/useCallback
- Lazy loading for routes

### Backend
- Database indexing
- Query optimization
- Connection pooling
- Caching strategies
- Pagination for large datasets

---

## 🐛 Troubleshooting

### Common Issues

**Backend won't start:**
- Check MySQL is running
- Verify database credentials
- Ensure port 8083 is available

**Frontend can't connect to backend:**
- Verify backend is running on port 8083
- Check CORS configuration
- Verify API URL in `apiConfig.ts`

**Database errors:**
- Check MySQL version compatibility
- Verify database exists
- Check user permissions

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Contributors

- **Development Team** - Initial work and ongoing development

---

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

## 🗺 Roadmap

### Upcoming Features
- [ ] Real-time chat between users and experts
- [ ] Payment integration
- [ ] Mobile application (React Native)
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Social media integration
- [ ] Review and rating system enhancement
- [ ] AI-powered car recommendations

---

<div align="center">

**Built with ❤️ by the CarLinker Team**

⭐ Star this repository if you find it helpful!

</div>
