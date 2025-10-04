// TestSprite Configuration File
// This file helps TestSprite understand how to test your application

module.exports = {
  // Project information
  name: "Pi Image Marketplace",
  description: "A decentralized image marketplace built on the Pi Network",
  
  // Testing configuration
  testEnvironment: {
    baseUrl: "http://localhost:5178",
    viewportSizes: [
      { width: 375, height: 667 }, // Mobile
      { width: 768, height: 1024 }, // Tablet
      { width: 1280, height: 800 }  // Desktop
    ]
  },
  
  // API configuration
  apiKeys: {
    testsprite: process.env.TESTSPRITE_API_KEY
  },
  
  // Test categories to focus on
  testCategories: [
    "functional",
    "ui/ux",
    "performance",
    "security",
    "errorHandling"
  ],
  
  // Supabase integration details
  supabase: {
    url: process.env.VITE_SUPABASE_URL,
    anonKey: process.env.VITE_SUPABASE_ANON_KEY
  },
  
  // Key features to test
  features: [
    "authentication",
    "imageUpload",
    "marketplace",
    "dashboard",
    "paymentProcessing"
  ],
  
  // Ignore patterns for files/folders
  ignore: [
    "node_modules",
    ".git",
    "dist",
    "build"
  ]
};