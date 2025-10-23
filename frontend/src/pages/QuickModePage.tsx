export default function QuickModePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Quick Mode</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Describe the student's main challenges or goals in a few sentences, 
        and we'll provide quick AT recommendations.
      </p>
      
      <div className="card">
        <form className="space-y-6">
          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Student Description
            </label>
            <textarea
              id="description"
              rows={6}
              className="input-field"
              placeholder="Describe the student's challenges, strengths, and goals..."
            />
          </div>
          
          <button type="submit" className="btn-primary w-full">
            Get Recommendations
          </button>
        </form>
      </div>
    </div>
  );
}
