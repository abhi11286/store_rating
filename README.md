# Store Rating System

A full-stack application for rating and reviewing stores, built with React, Node.js, Express, and PostgreSQL.

## Features

- User authentication (Register, Login, Logout)
- Store management (Add, View, Update, Delete stores)
- Rating and review system
- User roles (Admin, Store Owner, Regular User)
- Responsive design with Tailwind CSS

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/abhi11286/store_rating.git
cd store_rating
```

### 2. Set up the Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file (copy from .env.example)
cp .env.example .env

# Update the .env file with your database credentials
# DB_USER=your_db_username
# DB_PASSWORD=your_db_password
# DB_NAME=store_rating_dev
# DB_HOST=localhost
# DB_PORT=5432
# JWT_SECRET=your_jwt_secret

# Set up the database
npm run db:setup

# Start the backend server
npm run dev
```

### 3. Set up the Frontend

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Environment Variables

### Backend (.env)

```
# Server Configuration
PORT=3001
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

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:3001/api
```

## Available Scripts

### Backend

- `npm run dev` - Start the development server
- `npm run db:setup` - Set up the database (create, migrate, and seed)
- `npm run db:reset` - Reset the database (drop, create, migrate, and seed)
- `npm test` - Run tests

### Frontend

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build

## Project Structure

```
store-rating-system/
├── backend/               # Backend (Node.js/Express)
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── seeders/          # Database seeders
│   ├── utils/            # Utility functions
│   ├── .env.example      # Example environment variables
│   └── index.js          # Application entry point
│
├── frontend/             # Frontend (React)
│   ├── public/           # Static files
│   └── src/              # Source files
│       ├── api/          # API services
│       ├── assets/       # Static assets
│       ├── components/   # Reusable components
│       ├── contexts/     # React contexts
│       ├── pages/        # Page components
│       ├── styles/       # Global styles
│       └── utils/        # Utility functions
│
├── .gitignore            # Git ignore file
└── README.md             # Project documentation
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Create React App](https://create-react-app.dev/)
- [Express](https://expressjs.com/)
- [Sequelize](https://sequelize.org/)
- [Tailwind CSS](https://tailwindcss.com/)
