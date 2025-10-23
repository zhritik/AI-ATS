export default function ExpertModePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Expert Mode - SETT Framework</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Use the SETT (Student-Environment-Tasks-Tools) framework for comprehensive 
        assistive technology analysis and recommendations.
      </p>
      
      <div className="card">
        <form className="space-y-8">
          {/* Student Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Student</h2>
            <textarea
              rows={4}
              className="input-field"
              placeholder="Describe the student's strengths, challenges, interests, and learning style..."
            />
          </div>
          
          {/* Environment Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Environment</h2>
            <textarea
              rows={4}
              className="input-field"
              placeholder="Describe the learning environment, including physical space, resources, and support available..."
            />
          </div>
          
          {/* Tasks Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Tasks</h2>
            <textarea
              rows={4}
              className="input-field"
              placeholder="Describe the specific tasks and activities the student needs to accomplish..."
            />
          </div>
          
          {/* Tools Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Tools</h2>
            <textarea
              rows={4}
              className="input-field"
              placeholder="Describe any tools or strategies currently being used, and what has or hasn't worked..."
            />
          </div>
          
          <button type="submit" className="btn-primary w-full">
            Generate Expert Analysis
          </button>
        </form>
      </div>
    </div>
  );
}
