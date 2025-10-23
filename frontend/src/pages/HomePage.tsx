import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Settings, FileText } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          AI Assistive Technology Specialist
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Get intelligent, personalized recommendations for assistive technology tools 
          to support students with diverse learning needs.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/quick"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Brain className="w-5 h-5" />
            Quick Recommendations
          </Link>
          <Link
            to="/expert"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Settings className="w-5 h-5" />
            Expert Analysis
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 py-12">
        <div className="card text-center">
          <Brain className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">AI-Powered Analysis</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Our advanced AI analyzes student needs and provides personalized 
            assistive technology recommendations.
          </p>
        </div>
        
        <div className="card text-center">
          <Settings className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">SETT Framework</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Use the proven SETT (Student-Environment-Tasks-Tools) framework 
            for comprehensive analysis.
          </p>
        </div>
        
        <div className="card text-center">
          <FileText className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-3">Professional Reports</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Generate detailed reports with implementation plans and 
            follow-up recommendations.
          </p>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-600 font-bold">1</span>
            </div>
            <h3 className="font-semibold mb-2">Describe Needs</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Share information about the student's challenges and goals.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-600 font-bold">2</span>
            </div>
            <h3 className="font-semibold mb-2">AI Analysis</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Our AI analyzes the information and references our knowledge base.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-600 font-bold">3</span>
            </div>
            <h3 className="font-semibold mb-2">Get Recommendations</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Receive categorized recommendations with detailed rationales.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-600 font-bold">4</span>
            </div>
            <h3 className="font-semibold mb-2">Implement & Follow Up</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Use the implementation plan and track progress over time.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Choose your preferred mode and begin getting personalized AT recommendations.
        </p>
        <Link
          to="/quick"
          className="btn-primary inline-flex items-center gap-2"
        >
          Start Now
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
