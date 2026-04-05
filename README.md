# Finance Dashboard API

A comprehensive REST API for managing personal or business finance records with role-based access control, built using Node.js, Express, and SQLite.

## 🚀 Features

- **User Authentication**: JWT-based authentication system
- **Role-Based Access Control**: Three user roles (Viewer, Analyst, Admin) with different permissions
- **Financial Records Management**: Create, read, update, and soft delete income/expense records
- **Dashboard Analytics**: Financial summaries, category breakdowns, recent activity, and monthly trends
- **API Documentation**: Interactive Swagger UI documentation
- **Rate Limiting**: Protection against API abuse
- **Soft Delete**: Records are marked as deleted instead of being permanently removed
- **CORS Support**: Cross-origin resource sharing enabled

## 🛠 Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: SQLite with better-sqlite3
- **Authentication**: JSON Web Tokens (JWT)
- **API Documentation**: Swagger/OpenAPI 3.0
- **Security**: Rate limiting, CORS, input validation
- **Development**: Nodemon for hot reloading

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd path/to/finance-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npx nodemon src/server.js
   ```

4. **Access the application**:
   - API Base URL: `http://localhost:3000`
   - API Documentation: `http://localhost:3000/api-docs`

## 📖 Usage

### Authentication

The API uses JWT (JSON Web Token) authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### Default Admin User

A default admin user is automatically created on first run:
- **Email**: `admin@finance.com`
- **Role**: Admin

### API Endpoints

#### Authentication
- `POST /api/login` - Login and get JWT token

#### Dashboard (Requires Viewer/Analyst/Admin role)
- `GET /api/dashboard/summary` - Get financial summary, category breakdown, recent activity, and trends

#### Records Management
- `GET /api/records` - Get paginated list of records (Requires Analyst/Admin role)
  - Query parameters: `page`, `limit`, `type`, `category`, `search`
- `POST /api/records` - Create new record (Requires Admin role)
- `PUT /api/records/:id` - Update existing record (Requires Admin role)
- `DELETE /api/records/:id` - Soft delete record (Requires Admin role)

#### User Management (Requires Admin role)
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user

### Example API Usage

#### Login
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@finance.com"}'
```

#### Get Dashboard Summary
```bash
curl -X GET http://localhost:3000/api/dashboard/summary \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Create a Record
```bash
curl -X POST http://localhost:3000/api/records \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 1500,
    "type": "income",
    "category": "Salary",
    "date": "2024-01-15",
    "notes": "Monthly salary"
  }'
```

## 🗄 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT CHECK(role IN ('Viewer', 'Analyst', 'Admin')) NOT NULL,
  status TEXT CHECK(status IN ('active', 'inactive')) DEFAULT 'active'
);
```

### Records Table
```sql
CREATE TABLE records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  type TEXT CHECK(type IN ('income', 'expense')) NOT NULL,
  category TEXT NOT NULL,
  date TEXT NOT NULL,
  notes TEXT,
  created_by INTEGER,
  deleted_at TEXT DEFAULT NULL,
  FOREIGN KEY(created_by) REFERENCES users(id)
);
```

## 🔐 Authentication & Authorization

### User Roles
1. **Viewer**: Can view dashboard summaries
2. **Analyst**: Can view dashboard and records
3. **Admin**: Full access including user management and record CRUD operations

### JWT Token
- Tokens expire after 24 hours
- Include token in Authorization header as `Bearer <token>`
- Tokens contain user ID and role information

## 🧪 Testing

The project includes a Postman collection (`Finance_Dashboard.postman_collection.json`) for testing the API endpoints.

### Import Collection
1. Open Postman
2. Click "Import"
3. Select "File"
4. Choose `Finance_Dashboard.postman_collection.json`

### Environment Variables
Set up a Postman environment with:
- `base_url`: `http://localhost:3000`
- `token`: (set after login)

## 📚 API Documentation

Interactive API documentation is available via Swagger UI at `http://localhost:3000/api-docs`.

The documentation includes:
- Detailed endpoint descriptions
- Request/response schemas
- Authentication requirements
- Example requests

## 🏗 Implementation Details

### Project Structure
```
src/
├── controllers/          # Route handlers
│   ├── authController.js
│   ├── dashboardController.js
│   ├── recordController.js
│   └── userController.js
├── middlewares/          # Express middlewares
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── db.js                 # Database configuration
├── routes.js             # API routes
├── server.js             # Express app setup
└── swagger.yaml          # API documentation
```

### Key Components

#### Database Layer (`db.js`)
- SQLite database initialization
- Schema creation and seeding
- WAL mode for better performance

#### Authentication Middleware (`authMiddleware.js`)
- JWT token verification
- User role validation
- Request user attachment

#### Controllers
- **authController**: Handles login and token generation
- **dashboardController**: Provides financial analytics and summaries
- **recordController**: CRUD operations for financial records
- **userController**: User management operations

#### Routes (`routes.js`)
- Public routes (login)
- Protected routes with role-based access
- Route organization by feature

### Security Features
- **Rate Limiting**: 100 requests per 15-minute window per IP
- **JWT Authentication**: Stateless token-based auth
- **Role-Based Access**: Granular permissions
- **Input Validation**: Basic validation in controllers
- **CORS**: Configured for cross-origin requests

### Data Management
- **Soft Delete**: Records marked with `deleted_at` timestamp
- **Pagination**: Records endpoint supports pagination
- **Filtering**: Records can be filtered by type, category, and search terms
- **Audit Trail**: Records linked to creating user

## 🚀 Deployment

### Environment Variables
Create a `.env` file for production:
```
PORT=3000
JWT_SECRET=your_super_secret_key_here
NODE_ENV=production
```

### Production Considerations
1. Use a production-grade database (PostgreSQL, MySQL)
2. Implement proper logging
3. Add request validation middleware
4. Set up monitoring and alerts
5. Configure HTTPS
6. Implement backup strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Add tests for new features
- Update documentation
- Use meaningful commit messages

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support or questions:
- Check the API documentation at `/api-docs`
- Review the Postman collection for examples
- Check server logs for error details

## 🔄 Future Enhancements

- [ ] User registration and password management
- [ ] Email notifications
- [ ] Data export functionality
- [ ] Advanced analytics and reporting
- [ ] Multi-currency support
- [ ] Budget planning features
- [ ] Integration with external financial APIs</content>
<parameter name="filePath">d:\Full-stack-project\Test (2)\Test\README.md