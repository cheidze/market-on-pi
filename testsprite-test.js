// Simple test script for TestSprite to verify the application is running
async function testApplication() {
  try {
    // Check if the main page loads
    const response = await fetch('http://localhost:5173');
    if (!response.ok) {
      throw new Error(`Failed to load main page: ${response.status} ${response.statusText}`);
    }
    
    console.log('✅ Application is running successfully');
    console.log('✅ Main page loaded correctly');
    
    // Check if essential elements are present
    // This would be expanded by TestSprite with actual browser testing
    
    return {
      success: true,
      message: 'Application is running and accessible'
    };
  } catch (error) {
    console.error('❌ Application test failed:', error.message);
    return {
      success: false,
      message: `Application test failed: ${error.message}`
    };
  }
}

// Run the test
testApplication().then(result => {
  console.log(result);
});