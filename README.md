# Pi Image Marketplace

A decentralized image marketplace built on the Pi Network where users can buy and sell images using Pi cryptocurrency.

## Features
- Browse images for sale
- Upload your own images to sell
- Purchase images with Pi cryptocurrency
- User dashboard to manage your sales
- Pi Network authentication and payments
- Wallet management and connection
- User profile creation and customization
- Avatar upload support
- Transaction history tracking

## Setup Instructions

### Prerequisites
1. Node.js (version 14 or higher)
2. A Pi Network developer account (for production deployment)

### Local Development Setup

1. Clone the repository:
   ```
   git clone https://github.com/cheidze/marketon.pi.git
   cd marketon.pi
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

### Environment Variables
This application can work in two modes:

1. **With Supabase** (for production with backend):
   Create a `.env` file in the project root with:
   ```
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

2. **Without Supabase** (for simple Netlify deployment):
   No environment variables needed. The application will use localStorage for data storage.

### Project Structure
- `src/App.tsx` - Main application component
- `src/contexts/PiContext.tsx` - Pi Network integration
- `src/lib/supabase.ts` - Data storage implementation (can work with Supabase or localStorage)
- `src/pages/` - Application pages (Marketplace, Upload, Dashboard, etc.)

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Pi Network Integration
The application uses Pi Network for:
- User authentication
- Payment processing
- Wallet integration

For development, the app simulates Pi Network functions when the Pi object is not available.
For production, the app requires proper Pi Network SDK initialization and a registered app.

## Data Storage
This application supports two data storage modes:

1. **Supabase Backend** (recommended for production):
   - User management
   - Image storage metadata
   - Order processing
   - File storage (avatars and images)

2. **LocalStorage** (for simple deployments):
   - All data stored in the browser's localStorage
   - No backend required
   - Suitable for demos and simple deployments

## Deployment Options

### Netlify Deployment (without Supabase)
1. Build the application:
   ```
   npm run build
   ```
2. Deploy the `dist` folder to Netlify
3. No environment variables needed
4. Data will be stored in localStorage

### Netlify Deployment (with Supabase)
1. Build the application:
   ```
   npm run build
   ```
2. Deploy the `dist` folder to Netlify
3. Set the environment variables in Netlify:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Ensure your hosting domain matches the one registered with Pi Network

## New Features

### Wallet Management
- Dedicated wallet page for managing Pi Network connections
- Wallet balance display
- Transaction history tracking
- Quick actions for buying and selling art

### User Profiles
- Enhanced profile creation and editing
- Avatar upload support
- Detailed user information (bio, location, website)
- Profile statistics (images count, sales count, earnings)