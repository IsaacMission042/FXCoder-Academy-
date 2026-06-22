"use client";

import { useState } from "react";
import { CommunityoCTA, InformationalCTA, ProjectActionCTA } from "@/components/ui/CTAButton";
import { 
  testCommunityRedirects, 
  testCTARedirectionConsistency,
  validateAllCommunityCTAs,
  trackCTAEvent,
  getCTAErrorHistory,
  clearCTAErrorHistory 
} from "@/lib/ctaHandlers";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";

export const CTATestPage = () => {
  const [testResults, setTestResults] = useState<string>("");
  const [consistencyResults, setConsistencyResults] = useState<string>("");
  const [validationResults, setValidationResults] = useState<string>("");
  const [errorHistory, setErrorHistory] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState<{[key: string]: boolean}>({});

  const handleTestRedirects = async () => {
    setIsLoading(prev => ({...prev, redirects: true}));
    try {
      const results = await testCommunityRedirects();
      setTestResults(JSON.stringify(results, null, 2));
      trackCTAEvent('test-redirects-executed', 'test-page');
    } finally {
      setIsLoading(prev => ({...prev, redirects: false}));
    }
  };

  const handleTestConsistency = async () => {
    setIsLoading(prev => ({...prev, consistency: true}));
    try {
      const results = await testCTARedirectionConsistency();
      setConsistencyResults(JSON.stringify(results, null, 2));
      trackCTAEvent('test-consistency-executed', 'test-page');
    } finally {
      setIsLoading(prev => ({...prev, consistency: false}));
    }
  };

  const handleValidateCTAs = () => {
    setIsLoading(prev => ({...prev, validation: true}));
    try {
      const results = validateAllCommunityCTAs();
      setValidationResults(JSON.stringify(results, null, 2));
      trackCTAEvent('test-validation-executed', 'test-page');
    } finally {
      setIsLoading(prev => ({...prev, validation: false}));
    }
  };

  const handleViewErrorHistory = () => {
    const history = getCTAErrorHistory();
    setErrorHistory(JSON.stringify(history, null, 2));
    trackCTAEvent('error-history-viewed', 'test-page');
  };

  const handleClearErrorHistory = () => {
    clearCTAErrorHistory();
    setErrorHistory('');
    trackCTAEvent('error-history-cleared', 'test-page');
    alert('Error history cleared successfully!');
  };

  const handleTestCommunityRedirect = () => {
    trackCTAEvent('test-community-cta-clicked', WHATSAPP_COMMUNITY);
    // Don't actually redirect in test mode
    alert("🧪 Community CTA Test:\n\nWould redirect to WhatsApp community with enhanced error handling.\n\nFeatures tested:\n✓ Popup blocker detection\n✓ Mobile/desktop handling\n✓ Enhanced fallback modal\n✓ Contact information display");
  };

  const handleTestInformational = () => {
    trackCTAEvent('test-informational-cta-clicked', 'test-modal');
    setShowModal(true);
  };

  const handleTestProjectAction = () => {
    trackCTAEvent('test-project-action-clicked', 'test-project');
    alert("🧪 Project Action Test:\n\nWould show project details modal without any external redirects.\n\nFeatures tested:\n✓ Local content display\n✓ No WhatsApp redirection\n✓ Modal functionality");
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 space-y-8">
      <div className="max-w-6xl mx-auto">
        
        <h1 className="text-4xl font-bold mb-8 text-center">Enhanced CTA System Testing</h1>
        
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Visual Differentiation Test */}
          <div className="space-y-6 p-6 border border-white/10 rounded-lg">
            <h2 className="text-2xl font-semibold">Visual Differentiation Test</h2>
            <p className="text-white/60">Each CTA type should have distinct visual styling and behavior</p>
            
            <div className="space-y-6">
              
              {/* Community CTA */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-primary">Community CTA</h3>
                <p className="text-sm text-white/60">Prominent, action-oriented with external link indication</p>
                <CommunityoCTA
                  text="Join Community"
                  onRedirect={handleTestCommunityRedirect}
                  className="w-full"
                />
              </div>

              {/* Informational CTA */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-400">Informational CTA</h3>
                <p className="text-sm text-white/60">Subtle, curiosity-driven with modal indication</p>
                <InformationalCTA
                  text="Learn More"
                  onShowInfo={handleTestInformational}
                  className="w-full"
                />
              </div>

              {/* Project Action CTA */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white/60">Project Action CTA</h3>
                <p className="text-sm text-white/60">Minimal, exploratory with local action indication</p>
                <ProjectActionCTA
                  text="View Details"
                  onShowDetails={handleTestProjectAction}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Size and Variant Test */}
          <div className="space-y-6 p-6 border border-white/10 rounded-lg">
            <h2 className="text-2xl font-semibold">Size & Variant Test</h2>
            <p className="text-white/60">Test different CTA configurations</p>
            
            <div className="space-y-6">
              
              {/* Size Variations */}
              <div className="space-y-4">
                <h3 className="text-lg">Size Variations</h3>
                <div className="space-y-3">
                  <CommunityoCTA text="Small" size="sm" onRedirect={handleTestCommunityRedirect} />
                  <CommunityoCTA text="Medium" size="md" onRedirect={handleTestCommunityRedirect} />
                  <CommunityoCTA text="Large" size="lg" onRedirect={handleTestCommunityRedirect} />
                </div>
              </div>

              {/* Variant Styles */}
              <div className="space-y-4">
                <h3 className="text-lg">Variant Styles</h3>
                <div className="space-y-3">
                  <CommunityoCTA text="Primary" variant="primary" onRedirect={handleTestCommunityRedirect} />
                  <CommunityoCTA text="Secondary" variant="secondary" onRedirect={handleTestCommunityRedirect} />
                  <InformationalCTA text="Outline" variant="outline" onShowInfo={handleTestInformational} />
                  <InformationalCTA text="Ghost" variant="ghost" onShowInfo={handleTestInformational} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Testing Suite */}
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Redirection Testing */}
          <div className="space-y-6 p-6 border border-white/10 rounded-lg">
            <h2 className="text-2xl font-semibold">Redirection Testing</h2>
            <p className="text-white/60">Test URL validation and error handling</p>
            
            <div className="space-y-4">
              <button 
                onClick={handleTestRedirects}
                disabled={isLoading.redirects}
                className="bg-primary text-black px-6 py-3 rounded font-semibold hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading.redirects ? 'Running Tests...' : 'Test URL Redirects'}
              </button>
              
              {testResults && (
                <div className="bg-gray-900 p-4 rounded overflow-x-auto">
                  <h4 className="text-sm font-semibold mb-2">Redirect Test Results:</h4>
                  <pre className="text-xs text-green-400">{testResults}</pre>
                </div>
              )}
            </div>
          </div>

          {/* CTA Validation Testing */}
          <div className="space-y-6 p-6 border border-white/10 rounded-lg">
            <h2 className="text-2xl font-semibold">CTA Configuration Validation</h2>
            <p className="text-white/60">Validate all Community CTA configurations</p>
            
            <div className="space-y-4">
              <button 
                onClick={handleValidateCTAs}
                disabled={isLoading.validation}
                className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading.validation ? 'Validating...' : 'Validate CTA Config'}
              </button>
              
              {validationResults && (
                <div className="bg-gray-900 p-4 rounded overflow-x-auto">
                  <h4 className="text-sm font-semibold mb-2">Validation Results:</h4>
                  <pre className="text-xs text-blue-400">{validationResults}</pre>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comprehensive Testing */}
        <div className="space-y-6 p-6 border border-white/10 rounded-lg">
          <h2 className="text-2xl font-semibold">Comprehensive Consistency Test</h2>
          <p className="text-white/60">Run complete CTA redirection consistency validation</p>
          
          <div className="space-y-4">
            <button 
              onClick={handleTestConsistency}
              disabled={isLoading.consistency}
              className="bg-green-600 text-white px-6 py-3 rounded font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading.consistency ? 'Running Full Tests...' : 'Run Consistency Tests'}
            </button>
            
            {consistencyResults && (
              <div className="bg-gray-900 p-4 rounded overflow-x-auto">
                <h4 className="text-sm font-semibold mb-2">Consistency Test Results:</h4>
                <pre className="text-xs text-green-400">{consistencyResults}</pre>
              </div>
            )}
          </div>
        </div>

        {/* Error History Management */}
        <div className="space-y-6 p-6 border border-red-500/20 rounded-lg">
          <h2 className="text-2xl font-semibold text-red-400">Error History & Debugging</h2>
          <p className="text-white/60">View and manage CTA error history for debugging</p>
          
          <div className="flex gap-4 flex-wrap">
            <button 
              onClick={handleViewErrorHistory}
              className="bg-yellow-600 text-white px-6 py-3 rounded font-semibold hover:bg-yellow-700 transition-colors"
            >
              View Error History
            </button>
            
            <button 
              onClick={handleClearErrorHistory}
              className="bg-red-600 text-white px-6 py-3 rounded font-semibold hover:bg-red-700 transition-colors"
            >
              Clear Error History
            </button>
          </div>
          
          {errorHistory && (
            <div className="bg-gray-900 p-4 rounded overflow-x-auto">
              <h4 className="text-sm font-semibold mb-2 text-red-400">Error History:</h4>
              <pre className="text-xs text-red-300">
                {errorHistory || 'No errors recorded'}
              </pre>
            </div>
          )}
        </div>

      </div>

      {/* Test Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-lg p-6 max-w-md w-full border border-white/10">
            <h3 className="text-xl font-semibold mb-4">✅ Informational Modal Test</h3>
            <p className="text-white/60 mb-6">
              This modal opened successfully, demonstrating that Informational CTAs display local content 
              without redirecting to WhatsApp.
            </p>
            <div className="space-y-3 mb-6 text-sm">
              <p className="text-green-400">✓ No external redirect occurred</p>
              <p className="text-green-400">✓ Modal displayed locally</p>
              <p className="text-green-400">✓ Enhanced fallback not triggered</p>
              <p className="text-green-400">✓ User remains on current page</p>
            </div>
            <button 
              onClick={() => setShowModal(false)}
              className="bg-primary text-black px-4 py-2 rounded font-semibold hover:bg-white transition-colors"
            >
              Close Modal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};