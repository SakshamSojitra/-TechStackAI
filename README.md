# TechStack AI

The Future of Intelligent Conversations.

TechStack AI is a monorepo AI chatbot platform with a premium dark UI, authenticated chat sessions, subscription flows, Google OAuth support, Razorpay billing hooks, Gemini integration, and a Microsoft SQL Server schema.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Framer Motion, React Icons
- Backend: Node.js, Express.js, JWT auth, Passport Google OAuth, REST APIs
- Database: Microsoft SQL Server
- AI: Google Gemini API with a provider layer ready for OpenAI
- Payments: Razorpay

## Project Structure

- `client/` React frontend
- `server/` Express API
- `database/schema.sql` SQL Server schema and seed data

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in real credentials.
3. Create the SQL Server database using `database/schema.sql`.
4. Start the app:
   ```bash
   npm run dev
   ```

## Environment Variables

Required values are documented in `.env.example`.

## Available Scripts

- `npm run dev` starts the client and server together.
- `npm run build` builds the server and client workspaces.
- `npm run start` starts the API server.

## Deployment Notes

### Frontend

- Build the Vite app and deploy `client/dist` to your hosting provider.
- Set `VITE_API_URL` to your production API base URL.

### Backend

- Deploy the Express API behind HTTPS.
- Configure `CLIENT_URL`, `JWT_SECRET`, `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and Razorpay credentials.
- Use a managed Microsoft SQL Server instance with the schema applied.

### Database

- Run the schema script once for a clean database.
- Back up the database before applying future migrations.

## Security Features

- JWT authentication
- Google OAuth support
- Parameterized SQL queries
- Helmet, compression, and rate limiting
- Password hashing with bcrypt
- Protected routes for user and admin APIs

## Notes

The repo is scaffolded to be production-ready in structure and integration points. Some workflows, such as payment webhooks, streaming transport, and full admin moderation UIs, are ready for extension without changing the core layout.
