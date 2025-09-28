# Store Rating System - Frontend

A modern, responsive React.js application for rating and reviewing stores. Built with React, React Router, React Hook Form, and Tailwind CSS.

## Features

- Browse and search stores
- View store details including ratings, reviews, and photos
- User authentication (login/register)
- Submit and read reviews
- Responsive design for all device sizes

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher) or yarn
- Backend API server (see backend README for setup)

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd store-rating-system/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update the variables in `.env` with your configuration

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint

## Environment Variables

- `VITE_API_URL` - Base URL for the backend API
- `VITE_GOOGLE_MAPS_API_KEY` - Google Maps API key (for maps integration)

## Project Structure

```
src/
  ├── components/     # Reusable UI components
  ├── hooks/         # Custom React hooks
  ├── pages/         # Page components
  ├── App.jsx        # Main App component
  ├── main.jsx       # Entry point
  └── index.css      # Global styles
```

## Technologies Used

- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [React Router](https://reactrouter.com/) - Client-side routing
- [React Hook Form](https://react-hook-form.com/) - Form handling
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Heroicons](https://heroicons.com/) - Icons
- [Axios](https://axios-http.com/) - HTTP client
- [Vite](https://vitejs.dev/) - Build tool and development server

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
