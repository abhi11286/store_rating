# Store Rating System - Backend

A RESTful API for a store rating system with role-based authentication. This backend is built with Node.js, Express, and PostgreSQL using Sequelize ORM.

## Features

- **User Authentication** with JWT
- **Role-Based Access Control** (Admin, Store Owner, User)
- **Store Management** for admins and store owners
- **Rating System** for users to rate stores
- **Search & Filtering** for stores and ratings
- **Data Validation** with express-validator
- **Environment Configuration** with dotenv
- **Database Migrations & Seeding**
- **API Documentation** (Postman collection available)

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd store-rating-system/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=store_rating_dev
DB_HOST=localhost
DB_PORT=5432

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h
```

### 4. Set up the database

#### Option A: Automatic Setup (Recommended)

```bash
npm run db:setup
```

This will:
1. Create the database if it doesn't exist
2. Run all migrations
3. Seed the database with sample data

#### Option B: Manual Setup

1. Create a PostgreSQL database:
   ```bash
   createdb store_rating_dev -U postgres
   ```

2. Run migrations:
   ```bash
   npx sequelize-cli db:migrate
   ```

3. Seed the database:
   ```bash
   node src/seeders/initial-seed.js
   ```

### 5. Start the development server

```bash
npm run dev
```

The server will start at `http://localhost:5000`

## API Documentation

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/updatedetails` - Update user details
- `PUT /api/auth/updatepassword` - Update password

### Users (Admin Only)

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user (Admin only)
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/me/stores` - Get current user's stores (Store Owner only)

### Stores

- `GET /api/stores` - Get all stores
- `GET /api/stores/:id` - Get store by ID
- `POST /api/stores` - Create a new store (Admin only)
- `PUT /api/stores/:id` - Update store (Admin or Store Owner)
- `DELETE /api/stores/:id` - Delete store (Admin only)

### Ratings

- `POST /api/ratings` - Submit or update a rating
- `GET /api/ratings/store/:storeId` - Get ratings for a store
- `GET /api/ratings/user/:userId` - Get ratings by a user
- `DELETE /api/ratings/:id` - Delete a rating

## Sample Users

After seeding, you can use these sample accounts:

- **Admin**:
  - Email: admin@example.com
  - Password: Admin@123

- **Store Owner**:
  - Email: john@example.com
  - Password: Store@123

- **Regular User**:
  - Email: user1@example.com
  - Password: User@123

## Testing

Run tests with:

```bash
npm test
```

## Linting

```bash
# Check for linting errors
npm run lint

# Fix linting errors
npm run lint:fix
```

## Database Management

- Create database: `npm run db:create`
- Drop database: `npm run db:drop`
- Run migrations: `npm run db:migrate`
- Undo last migration: `npm run db:migrate:undo`
- Seed database: `npm run db:seed`
- Reset database (drop, create, migrate, seed): `npm run db:reset`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |
| DB_USER | Database username | postgres |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | store_rating_dev |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| JWT_SECRET | JWT secret key | - |
| JWT_EXPIRES_IN | JWT expiration time | 24h |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:3000 |

## License

This project is licensed under the MIT License.
