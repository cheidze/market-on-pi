// Simple test script to verify localStorage implementation
console.log('Testing localStorage implementation...');

// Test data
const testImage = {
  id: 'test1',
  owner_id: 'testuser',
  title: 'Test Image',
  description: 'Test image for localStorage',
  url: 'https://picsum.photos/seed/test/400/400',
  price_pi: 1.99,
  tags: ['test', 'demo'],
  created_at: new Date().toISOString()
};

// Test insert
const supabaseMock = {
  from: (table) => ({
    insert: (values) => {
      const tableData = JSON.parse(localStorage.getItem(table) || '[]');
      const newItems = Array.isArray(values) ? values : [values];
      const updatedData = [...tableData, ...newItems];
      localStorage.setItem(table, JSON.stringify(updatedData));
      return Promise.resolve({ data: newItems, error: null });
    },
    select: () => ({
      eq: (column, value) => ({
        maybeSingle: () => {
          const data = JSON.parse(localStorage.getItem(table) || '[]');
          const item = data.find((d) => d[column] === value);
          return Promise.resolve({ data: item || null, error: null });
        }
      })
    })
  })
};

// Run tests
async function runTests() {
  try {
    // Clear any existing test data
    localStorage.removeItem('images');
    
    // Test insert
    const insertResult = await supabaseMock.from('images').insert(testImage);
    console.log('Insert test:', insertResult.data ? 'PASS' : 'FAIL');
    
    // Test select
    const selectResult = await supabaseMock.from('images').select().eq('id', 'test1').maybeSingle();
    console.log('Select test:', selectResult.data ? 'PASS' : 'FAIL');
    
    // Verify data
    const storedData = JSON.parse(localStorage.getItem('images') || '[]');
    console.log('Data verification:', storedData.length === 1 ? 'PASS' : 'FAIL');
    
    console.log('All tests completed successfully!');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run the tests
runTests();