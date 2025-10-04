# Pi Image Marketplace - Product Requirements Document

## Project Overview
Pi Image Marketplace is a decentralized image marketplace built on the Pi Network where users can buy and sell images using Pi cryptocurrency. The platform allows photographers and digital artists to monetize their work while providing an easy-to-use platform for buyers to discover and purchase high-quality images.

## Technology Stack
- Frontend: React with TypeScript
- Build Tool: Vite
- Backend: Supabase (Database, Authentication, Storage)
- Cryptocurrency Integration: Pi Network
- UI Framework: Tailwind CSS
- Icons: Lucide React

## Core Features

### 1. User Authentication
- Pi Network authentication
- User profile creation and management
- Wallet integration for Pi payments

### 2. Image Marketplace
- Browse images available for purchase
- Search and filter functionality
- Image details view with pricing information
- Responsive grid layout for image display

### 3. Image Upload
- Image file selection and preview
- Metadata entry (title, description, price, tags)
- Image upload to Supabase Storage
- Metadata storage in Supabase Database

### 4. User Dashboard
- View uploaded images
- Track sales and earnings
- Manage image listings
- View transaction history

### 5. Payment System
- Pi Network payment integration
- Transaction processing
- Order management

## Technical Requirements

### Environment Variables
- VITE_SUPABASE_URL: Supabase project URL
- VITE_SUPABASE_ANON_KEY: Supabase anonymous key

### Database Schema
- Users table with Pi Network username and wallet address
- Images table with metadata and Supabase Storage URL
- Orders table for tracking purchases

### Storage
- Supabase Storage bucket named "images" for uploaded files
- Public access policies for stored images

## User Flows

### Authentication Flow
1. User opens the application
2. User clicks "Sign In with Pi"
3. Pi Network authentication popup appears
4. User authenticates with Pi Network
5. User profile is created/updated in database
6. User is redirected to marketplace

### Image Upload Flow
1. Authenticated user navigates to Upload page
2. User selects an image file
3. Preview of image is displayed
4. User fills in metadata (title, description, price, tags)
5. User clicks "Publish Image"
6. Image is uploaded to Supabase Storage
7. Metadata is saved to database
8. User is redirected to dashboard

### Image Purchase Flow
1. User browses marketplace
2. User clicks on an image to view details
3. User clicks "Purchase" button
4. Pi Network payment popup appears
5. User confirms payment
6. Transaction is processed
7. Order is created in database
8. User gains access to purchased image

## Success Metrics
- Successful image uploads to Supabase Storage
- Proper display of images in marketplace
- Successful Pi Network payments
- Correct user authentication and profile management
- Responsive UI on different screen sizes
- Fast loading times for image assets

## Edge Cases to Consider
- User attempts to upload without authentication
- User tries to upload invalid file types
- Network errors during image upload
- Failed Pi Network payments
- Database connection issues
- Large image file uploads
- Concurrent user actions