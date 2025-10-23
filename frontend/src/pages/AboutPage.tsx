export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">About AI-ATS</h1>
      
      <div className="space-y-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">What is AI-ATS?</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            AI-ATS (AI Assistive Technology Specialist) is an intelligent web application 
            designed to help teachers, parents, and assistive technology specialists 
            identify and recommend suitable assistive technology tools for students 
            with diverse learning needs.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Our system uses advanced AI technology combined with a comprehensive 
            knowledge base of verified assistive technology tools to provide 
            personalized recommendations grounded in educational best practices.
          </p>
        </div>
        
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">How It Works</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">AI-Powered Analysis</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our system uses OpenAI's advanced language models to analyze 
                student information and generate personalized recommendations.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Knowledge Base Integration</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Recommendations are grounded in our comprehensive database of 
                verified assistive technology tools, categorized by functional 
                area and technology level.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">SETT Framework Support</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Expert mode uses the proven SETT (Student-Environment-Tasks-Tools) 
                framework for comprehensive analysis and recommendations.
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Important Disclaimers</h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>
              <strong>Educational Use Only:</strong> This tool provides informational 
              guidance only and should not replace professional assessment or medical advice.
            </p>
            <p>
              <strong>No Medical Claims:</strong> AI-ATS does not provide medical 
              diagnoses or treatment recommendations.
            </p>
            <p>
              <strong>Professional Consultation:</strong> Always consult with qualified 
              professionals for formal assessments and implementation planning.
            </p>
            <p>
              <strong>Privacy:</strong> We do not store personal information or student data.
            </p>
          </div>
        </div>
        
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="font-semibold mb-2">Frontend</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>React 18 with TypeScript</li>
                <li>Tailwind CSS for styling</li>
                <li>React Router for navigation</li>
                <li>React Query for data fetching</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Backend</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Node.js with Express</li>
                <li>TypeScript for type safety</li>
                <li>OpenAI API integration</li>
                <li>JSON knowledge base</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
