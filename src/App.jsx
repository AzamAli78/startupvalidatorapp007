import React, { useState, useEffect } from 'react';
import ApiKeyModal from './components/ApiKeyModal';
import InputPanel from './components/InputPanel';
import ReportView from './components/ReportView';
import { validateStartupIdea } from './utils/gemini';
import ErrorBoundary from './components/ErrorBoundary';
import { 
  Sparkles, 
  Key, 
  RefreshCw, 
  AlertCircle, 
  HelpCircle,
  FileCheck,
  Check
} from 'lucide-react';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [inputs, setInputs] = useState({
    name: '',
    idea: '',
    industry: '',
    customIndustry: '',
    targetAudience: '',
    region: ''
  });
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [selectedModel, setSelectedModel] = useState('gemini-3.5-flash');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const loadingSteps = [
    "Analyzing core venture concept...",
    "Validating customer problem pain & alternatives...",
    "Estimating addressable market sizing (TAM, SAM, SOM)...",
    "Auditing competitive landscape & moats...",
    "Analyzing business model & operational requirements...",
    "Assessing technical complexity & AI opportunities...",
    "Modeling financial viability & MVP cost drivers...",
    "Evaluating risk metrics & mitigation strategies...",
    "Structuring full Business Model Canvas...",
    "Formulating Go-To-Market roadmap...",
    "Synthesizing final VC readiness verdict..."
  ];

  // Load API Key on startup
  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
      setApiKey(savedKey);
    } else {
      // Prompt modal if no API key exists
      setIsApiModalOpen(true);
    }
  }, []);

  // Cycle loading steps during validation
  useEffect(() => {
    let interval;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep(prev => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 3500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleSaveApiKey = (key) => {
    localStorage.setItem('gemini_api_key', key);
    setApiKey(key);
    showToast("API Key saved successfully!");
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleValidateIdea = async () => {
    setLoading(true);
    setErrorMsg('');
    setReport(null);

    const activeIndustry = inputs.industry === 'Other' ? inputs.customIndustry : inputs.industry;
    const finalInputs = {
      ...inputs,
      industry: activeIndustry
    };

    try {
      const generatedReport = await validateStartupIdea(apiKey, finalInputs, selectedModel);
      setReport(generatedReport);
      showToast("Validation report generated!");
    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || "Failed to validate startup idea. Please verify your API key and network connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="toast-msg">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Check size={16} />
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* Header section */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-logo">
            <Sparkles size={22} style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.5))' }} />
          </div>
          <div>
            <h1 className="brand-title gradient-text">Startup Validator AI</h1>
            <p className="brand-subtitle">Expert-level venture analysis, SWOT & investor readiness score</p>
          </div>
        </div>

        {/* API key management status */}
        <button 
          className={`api-key-badge ${apiKey ? 'active' : ''}`}
          onClick={() => setIsApiModalOpen(true)}
        >
          <Key size={14} />
          {apiKey ? 'API Key Configured' : 'Configure API Key'}
        </button>
      </header>

      {/* Main panel layout */}
      <main className="dashboard-grid">
        {/* Left column: Inputs */}
        <InputPanel 
          inputs={inputs}
          setInputs={setInputs}
          onSubmit={handleValidateIdea}
          loading={loading}
          hasApiKey={!!apiKey}
          onOpenApiKeyModal={() => setIsApiModalOpen(true)}
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
        />

        {/* Right column: Report or loader */}
        <div>
          {loading ? (
            <div className="glass-card loading-panel">
              <div className="loader-spinner">
                <div className="spinner-outer"></div>
                <div className="spinner-inner"></div>
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Analyzing Venture Pitch</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Evaluating details using strategic venture analysis models...
                </p>
              </div>

              {/* Progress steps visualizer */}
              <div className="loading-steps">
                {loadingSteps.map((step, idx) => {
                  let stepClass = 'loading-step';
                  if (idx === loadingStep) stepClass += ' active';
                  else if (idx < loadingStep) stepClass += ' completed';
                  
                  return (
                    <div key={idx} className={stepClass}>
                      <span style={{ minWidth: '20px' }}>
                        {idx < loadingStep ? '✓' : idx === loadingStep ? '●' : '○'}
                      </span>
                      <span>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : errorMsg ? (
            <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-rose)', padding: '2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <AlertCircle size={24} style={{ color: 'var(--accent-rose)', flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Validation Failed</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  {errorMsg}
                </p>
                <button className="btn-secondary" onClick={handleValidateIdea}>
                  Retry Validation
                </button>
              </div>
            </div>
          ) : report ? (
            <ErrorBoundary>
              <ReportView report={report} />
            </ErrorBoundary>
          ) : (
            <div className="report-placeholder">
              <div className="placeholder-icon">
                <HelpCircle size={48} />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>Awaiting Validation Inputs</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto' }}>
                Fill out the venture details in the analyzer form or load one of the samples, then click "Validate Startup Idea" to begin your analysis.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* API Configuration Modal */}
      <ApiKeyModal 
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        onSave={handleSaveApiKey}
        currentKey={apiKey}
      />
    </div>
  );
}

export default App;
