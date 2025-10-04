# Pi Image Marketplace - TestSprite Setup Guide

## Project Overview
This is a Pi Network image marketplace where users can buy and sell images using Pi cryptocurrency. The application is built with React, TypeScript, and Vite, with Supabase as the backend.

## Prerequisites for Testing

### Environment Variables
Create a `.env` file with:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
TESTSPRITE_API_KEY=your_testsprite_api_key
```

### Supabase Setup
1. Create a Supabase project
2. Run the database migration from `supabase/migrations/`
3. Create an "images" storage bucket
4. Set up storage policies

## Running the Application

### Development Server
```bash
npm run dev
```
The application will be available at http://localhost:5173

### Build for Production
```bash
npm run build
```

## Key Components to Test

### 1. Authentication
- Pi Network login flow
- Demo user fallback
- Session management

### 2. Image Upload
- File selection and preview
- Metadata form
- Supabase Storage upload
- Database insertion

### 3. Marketplace
- Image browsing
- Search functionality
- Image details view

### 4. Dashboard
- User's images display
- Sales tracking
- Earnings calculation

### 5. Payment System
- Pi Network payment flow
- Order processing
- Transaction status

## Test Data

### User Accounts
- Pi Network authenticated user
- Demo user (automatically created)

### Image Files
- JPG images
- PNG images
- Various sizes and resolutions

## Common Test Scenarios

### Successful Flows
1. User logs in → Uploads image → Views in marketplace
2. User browses marketplace → Purchases image → Views in collection
3. User views dashboard → Sees uploaded images and sales

### Error Cases
1. Upload without authentication
2. Invalid file type upload
3. Network failure during upload
4. Payment failure

## Supabase Integration Points

### Database Tables
- `users` - User profiles
- `images` - Image metadata
- `orders` - Transaction records

### Storage
- `images` bucket - Actual image files

## Pi Network Integration
The application uses Pi Network for:
- User authentication
- Payment processing
- Wallet integration

In development mode, these are simulated when Pi Network is not available.

## Testing URLs
- Main application: http://localhost:5173
- Supabase Dashboard: https://app.supabase.com

## TestSprite Integration
The TESTSPRITE_API_KEY in your `.env` file enables full TestSprite functionality including:
- Automated test generation
- Cloud execution environment
- Detailed reporting
- Automatic bug fixing suggestions