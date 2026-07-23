import React, { useState } from 'react';
import { sampleIdeas } from '../utils/samples';
import { 
  Briefcase, 
  Lightbulb, 
  Tag, 
  Users, 
  Globe, 
  Sparkles, 
  Cpu,
  RefreshCw 
} from 'lucide-react';

const InputPanel = ({ 
  inputs, 
  setInputs, 
  onSubmit, 
  loading, 
  hasApiKey, 
  onOpenApiKeyModal,
  selectedModel,
  setSelectedModel
}) => {
  const industries = [
    'B2B SaaS', 'HealthTech', 'FinTech', 'ClimateTech / CleanTech', 
    'E-commerce / D2C', 'EdTech', 'AI / Machine Learning', 
    'PropTech', 'Logistics / Supply Chain', 'Creator Economy',
    'HealthTech / IoT', 'ClimateTech / B2B SaaS', 'FoodTech / D2C E-commerce',
    'Other'
  ];

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const loadSample = (sample) => {
    const isStandard = industries.includes(sample.industry);
    setInputs({
      name: sample.name,
      idea: sample.idea,
      industry: isStandard ? sample.industry : 'Other',
      customIndustry: isStandard ? '' : sample.industry,
      targetAudience: sample.targetAudience,
      region: sample.region
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputs.idea.trim()) return;

    if (!hasApiKey) {
      onOpenApiKeyModal();
      return;
    }

    onSubmit();
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={20} style={{ color: 'var(--primary-light)' }} />
          Startup Analyzer
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Enter your venture details below or select a sample idea to run a full validation audit.
        </p>
      </div>

      {/* Preloaded Samples */}
      <div className="samples-container">
        <h4 className="samples-title">Try a Sample Idea</h4>
        <div className="samples-grid">
          {sampleIdeas.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="sample-btn"
              onClick={() => loadSample(sample)}
              disabled={loading}
            >
              <strong>{sample.name}</strong> – {sample.industry}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Startup Name */}
        <div className="form-group">
          <label className="form-label">
            <Briefcase size={15} style={{ color: 'var(--primary-light)' }} />
            Startup Name <span style={{ color: 'var(--text-muted)', fontWeight: 'normal', fontSize: '0.75rem' }}>(Optional)</span>
          </label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., MediGuard"
            value={inputs.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            disabled={loading}
          />
        </div>

        {/* Startup Idea */}
        <div className="form-group">
          <label className="form-label">
            <Lightbulb size={15} style={{ color: 'var(--primary-light)' }} />
            Startup Idea / Pitch *
          </label>
          <textarea 
            className="form-input" 
            placeholder="Describe the problem, solution, and core offering in detail..."
            value={inputs.idea}
            onChange={(e) => handleInputChange('idea', e.target.value)}
            disabled={loading}
            required
          />
        </div>

        {/* Industry */}
        <div className="form-group">
          <label className="form-label">
            <Tag size={15} style={{ color: 'var(--primary-light)' }} />
            Industry
          </label>
          <select 
            className="form-input"
            value={inputs.industry}
            onChange={(e) => handleInputChange('industry', e.target.value)}
            disabled={loading}
          >
            <option value="">Select industry or write below</option>
            {industries.map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
          {inputs.industry === 'Other' && (
            <input 
              type="text" 
              className="form-input" 
              style={{ marginTop: '0.5rem' }}
              placeholder="Enter custom industry..."
              value={inputs.customIndustry || ''}
              onChange={(e) => handleInputChange('customIndustry', e.target.value)}
              disabled={loading}
            />
          )}
        </div>

        {/* Target Audience */}
        <div className="form-group">
          <label className="form-label">
            <Users size={15} style={{ color: 'var(--primary-light)' }} />
            Target Audience
          </label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., Small business owners, busy parents"
            value={inputs.targetAudience}
            onChange={(e) => handleInputChange('targetAudience', e.target.value)}
            disabled={loading}
          />
        </div>

        {/* Region */}
        <div className="form-group">
          <label className="form-label">
            <Globe size={15} style={{ color: 'var(--primary-light)' }} />
            Country or Region
          </label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g., North America, Global, India"
            value={inputs.region}
            onChange={(e) => handleInputChange('region', e.target.value)}
            disabled={loading}
          />
        </div>

        {/* Model Selection */}
        <div className="form-group">
          <label className="form-label">
            <Cpu size={15} style={{ color: 'var(--primary-light)' }} />
            Gemini Model
          </label>
          <select 
            className="form-input"
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            disabled={loading}
          >
            <option value="gemini-3.5-flash">Gemini 3.5 Flash (Frontier & Fast)</option>
            <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Strategic Analysis)</option>
            <option value="gemini-2.5-flash">Gemini 2.5 Flash (Stable General Purpose)</option>
          </select>
        </div>

        <button 
          type="submit" 
          className="btn-primary" 
          disabled={loading || !inputs.idea.trim()}
          style={{ marginTop: '0.5rem' }}
        >
          {loading ? (
            <>
              <RefreshCw size={16} className="animate-pulse-slow" style={{ animation: 'spin 2s linear infinite' }} />
              Running Analysis...
            </>
          ) : !hasApiKey ? (
            "Set API Key & Validate"
          ) : (
            <>
              <Sparkles size={16} />
              Validate Startup Idea
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputPanel;
