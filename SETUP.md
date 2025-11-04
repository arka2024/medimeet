# MediMeet Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- Clerk account for authentication
- Vonage Video API account

## Environment Variables Setup

This project requires the following environment variables to be set in `.env.local`:

### 1. Database Configuration
```
DATABASE_URL="postgresql://user:password@localhost:5432/medimeet?schema=public"
```
- Replace with your actual PostgreSQL connection string
- Database name: `medimeet`

### 2. Clerk Authentication
Sign up at [clerk.com](https://clerk.com) and create an application:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
```

Clerk URLs (already configured):
```
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/onboarding"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/onboarding"
```

### 3. Vonage Video API
Sign up at [vonage.com](https://www.vonage.com/communications-apis/video/) and create an application:
```
NEXT_PUBLIC_VONAGE_APPLICATION_ID="your_application_id"
VONAGE_PRIVATE_KEY="your_private_key"
```

## Installation Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Setup Database**
```bash
# Create PostgreSQL database
createdb medimeet

# Run Prisma migrations
npx prisma migrate dev

# Generate Prisma client (done automatically during npm install)
npx prisma generate
```

3. **Configure Environment Variables**
- Copy `.env.local` file
- Fill in all the required values

4. **Run Development Server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Database Schema

The application uses Prisma ORM with PostgreSQL. Main models:
- **User**: Stores users (patients, doctors, admins)
- **Appointment**: Stores appointments with video session info
- **Availability**: Doctor's available time slots
- **CreditTransaction**: Credit purchases and usage
- **Payout**: Doctor payout requests

## Features

- **Patient**: Book appointments, manage credits
- **Doctor**: Set availability, manage appointments, request payouts
- **Admin**: Verify doctors, process payouts
- **Video Calls**: Integrated video calling using Vonage Video API

## Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

1. **Prisma Client Error**: Run `npx prisma generate`
2. **Database Connection Error**: Check your DATABASE_URL
3. **Authentication Error**: Verify Clerk API keys
4. **Video Call Error**: Check Vonage API credentials
