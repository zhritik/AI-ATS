export default function ResultsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Recommendations</h1>
      
      <div className="space-y-6">
        {/* Summary Section */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Summary</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Based on the information provided, we've identified several assistive 
            technology tools that may help support the student's learning needs.
          </p>
        </div>
        
        {/* Recommendations Section */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recommendations</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-primary-500 pl-4">
              <h3 className="font-semibold">Reading Support</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Low-tech: Colored overlays, Reading rulers
              </p>
            </div>
            
            <div className="border-l-4 border-primary-500 pl-4">
              <h3 className="font-semibold">Writing Support</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Mid-tech: Google Voice Typing, Co:Writer
              </p>
            </div>
          </div>
        </div>
        
        {/* Implementation Plan */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Implementation Plan</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300">
            <li>Start with low-tech solutions to build confidence</li>
            <li>Introduce mid-tech tools gradually</li>
            <li>Monitor progress and adjust as needed</li>
            <li>Provide training for teachers and support staff</li>
          </ol>
        </div>
        
        {/* Export Button */}
        <div className="text-center">
          <button className="btn-secondary">
            Export Report (PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
