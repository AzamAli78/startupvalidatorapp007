import React, { useRef, useState, useEffect } from 'react';
import { 
  FileText, 
  HelpCircle, 
  PieChart, 
  ShieldAlert, 
  Award, 
  TrendingUp, 
  Activity, 
  Briefcase, 
  DollarSign, 
  Grid, 
  MapPin, 
  Copy, 
  Printer, 
  CheckCircle,
  AlertTriangle,
  Cpu,
  Layers,
  ArrowRight,
  Sparkles,
  Users,
  Download
} from 'lucide-react';

const ReportView = ({ report }) => {
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState('score');
  const observer = useRef(null);

  const sections = [
    { id: 'score', label: 'Score & Verdict', icon: <Award size={14} /> },
    { id: 'summary', label: 'Idea Summary', icon: <FileText size={14} /> },
    { id: 'problem', label: 'Problem Validation', icon: <HelpCircle size={14} /> },
    { id: 'market', label: 'Market Analysis', icon: <PieChart size={14} /> },
    { id: 'competition', label: 'Competitors', icon: <ShieldAlert size={14} /> },
    { id: 'model', label: 'Business Model', icon: <TrendingUp size={14} /> },
    { id: 'feasibility', label: 'Technical Feasibility', icon: <Cpu size={14} /> },
    { id: 'financials', label: 'Financial Validation', icon: <DollarSign size={14} /> },
    { id: 'risks', label: 'Risk Matrix', icon: <AlertTriangle size={14} /> },
    { id: 'swot', label: 'SWOT Analysis', icon: <Activity size={14} /> },
    { id: 'canvas', label: 'Model Canvas', icon: <Grid size={14} /> },
    { id: 'gtm', label: 'Go-To-Market', icon: <MapPin size={14} /> }
  ];

  // Helper to ensure we always have an array to prevent React crashes
  const safeArray = (arr) => {
    if (Array.isArray(arr)) return arr;
    if (typeof arr === 'string' && arr.trim() !== '') {
      return arr.split(',').map(s => s.trim()).filter(Boolean);
    }
    return [];
  };

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0.1
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    observer.current = new IntersectionObserver(handleIntersect, options);
    
    sections.forEach(sec => {
      const el = document.getElementById(sec.id);
      if (el) observer.current.observe(el);
    });

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [report]);

  const handleCopyReport = () => {
    navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const parseNumericScore = (val) => {
    if (typeof val === 'number') return val;
    if (!val) return 0;
    const match = String(val).match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };

  // Helper to draw circular gauges
  const ScoreGauge = ({ score = 0, size = 120, strokeWidth = 8, label = 'Score' }) => {
    const parsedScore = parseNumericScore(score);
    const normalizedScore = isNaN(parsedScore) ? 0 : Math.min(100, Math.max(0, parsedScore));
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (normalizedScore / 100) * circumference;

    let color = 'var(--accent-rose)';
    if (normalizedScore >= 40 && normalizedScore < 60) color = 'var(--accent-rose)';
    if (normalizedScore >= 60 && normalizedScore < 75) color = 'var(--accent-amber)';
    if (normalizedScore >= 75 && normalizedScore < 90) color = 'var(--primary)';
    if (normalizedScore >= 90) color = 'var(--accent-emerald)';

    return (
      <div className="score-gauge-container" style={{ width: size, height: size }}>
        <svg className="score-gauge-svg" width={size} height={size}>
          <circle
            className="score-gauge-bg"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <circle
            className="score-gauge-fill"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="score-text-overlay">
          <span className="score-num" style={{ color }}>{normalizedScore}</span>
          <span className="score-lbl">{label}</span>
        </div>
      </div>
    );
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const getTierColor = (tier) => {
    switch (String(tier || '').toLowerCase()) {
      case 'excellent': return 'var(--accent-emerald)';
      case 'strong': return 'var(--primary-light)';
      case 'promising': return 'var(--accent-amber)';
      default: return 'var(--accent-rose)';
    }
  };

  return (
    <div className="report-layout">
      {/* Floating TOC Bar */}
      <div className="toc-bar">
        {sections.map((sec) => (
          <button
            key={sec.id}
            className={`toc-link ${activeSection === sec.id ? 'active' : ''}`}
            onClick={() => scrollToSection(sec.id)}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {sec.icon} {sec.label}
            </span>
          </button>
        ))}
      </div>

      <div className="glass-card" style={{ padding: '2rem 2.5rem' }}>
        {/* Report Header */}
        <div className="report-header">
          <div className="report-header-left">
            <h1 className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              Startup Validation Audit
            </h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Assessed on {new Date().toLocaleDateString()} using advanced predictive frameworks.
            </p>
          </div>
          <div className="report-actions">
            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }} onClick={handleCopyReport}>
              <Copy size={14} />
              {copied ? 'Copied JSON!' : 'Copy JSON'}
            </button>
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', width: 'auto', marginTop: 0, padding: '0.6rem 1.1rem', fontSize: '0.88rem' }} onClick={handlePrint}>
              <Download size={14} />
              Download PDF
            </button>
          </div>
        </div>

        {/* Section 13: Scores & Verdict */}
        <div id="score" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <Award size={20} style={{ color: 'var(--primary-light)' }} />
            Investment Verdict & Score
          </h2>
          
          <div className="scores-grid">
            {/* Overall Score */}
            <div className="score-card glass-card" style={{ borderRadius: 'var(--radius-md)' }}>
              <ScoreGauge score={report.finalValidation?.score} size={140} strokeWidth={10} label="Final Score" />
              <div className="score-tier" style={{ color: getTierColor(report.finalValidation?.tier) }}>
                {report.finalValidation?.tier || 'N/A'}
              </div>
              <div className="score-desc">
                Overall validation tier based on market size, feasibility, GTM viability, and risk metrics.
              </div>
            </div>

            {/* Funding Readiness */}
            <div className="score-card glass-card" style={{ borderRadius: 'var(--radius-md)' }}>
              <ScoreGauge score={report.fundingReadiness?.score} size={140} strokeWidth={10} label="Funding" />
              <div className="score-tier" style={{ color: 'var(--secondary)' }}>
                Readiness Score: {report.fundingReadiness?.score || 0}/100
              </div>
              <div className="score-desc">
                Attractiveness to outside investment (Angels/VCs) and applicability for non-dilutive bootstrapping.
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.75rem', fontWeight: 600 }}>
              Strategic Evaluation Points
            </h4>
            <ul className="check-list">
              {safeArray(report.finalValidation?.justificationPoints || report.finalValidation?.justificationPoint).map((point, index) => (
                <li key={index}>{point}</li>
              ))}
              {safeArray(report.finalValidation?.justificationPoints || report.finalValidation?.justificationPoint).length === 0 && (
                <li>No justification points provided.</li>
              )}
            </ul>
          </div>
        </div>

        {/* Section 1: Idea Summary */}
        <div id="summary" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <FileText size={20} style={{ color: 'var(--primary-light)' }} />
            Idea Summary
          </h2>

          <div className="validation-card" style={{ gridTemplateColumns: '1fr', padding: '1.25rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--primary-light)', fontWeight: 600 }}>Unique Value Proposition (UVP)</h4>
            <p style={{ fontSize: '0.98rem', fontStyle: 'italic', color: 'var(--text-primary)' }}>
              "{report.summary?.uvp || 'N/A'}"
            </p>
          </div>

          <div className="fin-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div className="fin-card">
              <div className="fin-title">One-Line Concept</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{report.summary?.oneLine || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Core Problem Solved</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{report.summary?.problem || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Proposed Solution Offering</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{report.summary?.solution || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Target Customer Segment</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{report.summary?.targetCustomer || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* Section 2: Problem Validation */}
        <div id="problem" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <HelpCircle size={20} style={{ color: 'var(--primary-light)' }} />
            Problem Validation
          </h2>

          <div className="validation-card">
            <div className="rating-display">
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Problem Pain Level</div>
              <div className={`rating-badge ${String(report.problemValidation?.rating || 'Low').toLowerCase()}`}>
                {report.problemValidation?.rating || 'Low'}
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div>
                <strong>Is this a real problem?</strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{report.problemValidation?.isProblemReal || 'N/A'}</p>
              </div>
              <div>
                <strong>Who feels this pain most?</strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{report.problemValidation?.whoExperiencesIt || 'N/A'}</p>
              </div>
              <div>
                <strong>Pain Severity context:</strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{report.problemValidation?.painLevel || 'N/A'}</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Existing Customer Workarounds</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.problemValidation?.existingAlternatives || 'N/A'}</p>
            </div>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Why Alternatives Fail</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.problemValidation?.whyAlternativesInsufficient || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Section 3: Market Analysis */}
        <div id="market" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <PieChart size={20} style={{ color: 'var(--primary-light)' }} />
            Market Analysis
          </h2>

          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {report.marketAnalysis?.industryOverview || 'N/A'}
          </p>

          <div className="market-visual">
            <div className="market-ring tam">
              <div className="market-ring-info">
                <span className="market-ring-title">Total Addressable Market (TAM)</span>
                <span className="market-ring-val">{report.marketAnalysis?.tam || 'N/A'}</span>
              </div>
              <span className="market-ring-calc">Global potential if 100% market share is captured.</span>
            </div>

            <div className="market-ring sam">
              <div className="market-ring-info">
                <span className="market-ring-title">Serviceable Addressable Market (SAM)</span>
                <span className="market-ring-val">{report.marketAnalysis?.sam || 'N/A'}</span>
              </div>
              <span className="market-ring-calc">Target segment reachable within geographical/channel limits.</span>
            </div>

            <div className="market-ring som">
              <div className="market-ring-info">
                <span className="market-ring-title">Serviceable Obtainable Market (SOM)</span>
                <span className="market-ring-val">{report.marketAnalysis?.som || 'N/A'}</span>
              </div>
              <span className="market-ring-calc">Short-to-medium term realistic market capture target.</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Target Market Focus</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.marketAnalysis?.targetMarket || 'N/A'}</p>
            </div>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Growth & Expansion Potential</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.marketAnalysis?.growthPotential || 'N/A'}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginTop: '1.25rem' }}>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Key Industry Trends</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.marketAnalysis?.industryTrends || 'N/A'}</p>
            </div>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Customer Demand Indicators</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.marketAnalysis?.customerDemand || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Section 4: Competitor Analysis */}
        <div id="competition" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <ShieldAlert size={20} style={{ color: 'var(--primary-light)' }} />
            Competitor Analysis
          </h2>

          <div className="competitor-matrix">
            <div className="comp-card">
              <div className="comp-title">Direct Competitors</div>
              <div className="comp-list">
                {safeArray(report.competitorAnalysis?.directCompetitors || report.competitorAnalysis?.directCompetitor).map((comp, i) => (
                  <span key={i} className="comp-pill">{comp}</span>
                ))}
                {safeArray(report.competitorAnalysis?.directCompetitors || report.competitorAnalysis?.directCompetitor).length === 0 && (
                  <span className="comp-pill">None identified</span>
                )}
              </div>
            </div>

            <div className="comp-card">
              <div className="comp-title">Indirect Competitors / Alternatives</div>
              <div className="comp-list">
                {safeArray(report.competitorAnalysis?.indirectCompetitors || report.competitorAnalysis?.indirectCompetitor).map((comp, i) => (
                  <span key={i} className="comp-pill">{comp}</span>
                ))}
                {safeArray(report.competitorAnalysis?.indirectCompetitors || report.competitorAnalysis?.indirectCompetitor).length === 0 && (
                  <span className="comp-pill">None identified</span>
                )}
              </div>
            </div>
          </div>

          <div className="fin-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div className="fin-card">
              <div className="fin-title">Competitor Strengths</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{report.competitorAnalysis?.competitorStrengths || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Competitor Weaknesses</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{report.competitorAnalysis?.competitorWeaknesses || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Identified Market Gap</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{report.competitorAnalysis?.marketGap || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Proposed Competitive Moat</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{report.competitorAnalysis?.competitiveAdvantage || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* Section 5: Business Model */}
        <div id="model" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <TrendingUp size={20} style={{ color: 'var(--primary-light)' }} />
            Business Model Breakdown
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
            <div className="comp-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <strong>Revenue Strategy:</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.businessModel?.revenueModel || 'N/A'}</p>
              </div>
              <div>
                <strong>Pricing Model:</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.businessModel?.pricingStrategy || 'N/A'}</p>
              </div>
              <div>
                <strong>Key Channels & Partners:</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Channels: {report.businessModel?.distributionChannels || 'N/A'} <br />
                  Partners: {report.businessModel?.keyPartners || 'N/A'}
                </p>
              </div>
            </div>

            <div className="comp-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <strong>Operations Structure:</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <strong>Key Activities:</strong> {report.businessModel?.keyActivities || 'N/A'}
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  <strong>Key Resources:</strong> {report.businessModel?.keyResources || 'N/A'}
                </p>
              </div>
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                <strong>Cost Architecture:</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.businessModel?.costStructure || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 6: Technical Feasibility */}
        <div id="feasibility" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <Cpu size={20} style={{ color: 'var(--primary-light)' }} />
            Technical Feasibility & MVP Scope
          </h2>

          <div className="tech-container">
            <div className="comp-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <strong>Technical Architecture Overview:</strong>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{report.technicalFeasibility?.complexity || 'N/A'}</p>
              </div>

              <div>
                <strong>Suggested Tech Stack:</strong>
                <div className="tech-badges-list">
                  {safeArray(report.technicalFeasibility?.suggestedStack).map((tech, i) => (
                    <span key={i} className="tech-pill">{tech}</span>
                  ))}
                  {safeArray(report.technicalFeasibility?.suggestedStack).length === 0 && (
                    <span className="tech-pill">None suggested</span>
                  )}
                </div>
              </div>

              <div>
                <strong>AI Integration Opportunities:</strong>
                <div className="tech-badges-list">
                  {safeArray(report.technicalFeasibility?.aiOpportunities || report.technicalFeasibility?.aiOpportunity).map((opp, i) => (
                    <span key={i} className="tech-pill" style={{ background: 'var(--secondary-glow)', borderColor: 'rgba(14, 165, 233, 0.3)', color: 'var(--secondary)' }}>
                      <Sparkles size={11} style={{ marginRight: '0.25rem', display: 'inline' }} />
                      {opp}
                    </span>
                  ))}
                  {safeArray(report.technicalFeasibility?.aiOpportunities || report.technicalFeasibility?.aiOpportunity).length === 0 && (
                    <span className="tech-pill">None identified</span>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="rating-display" style={{ height: '50%', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Development Difficulty</span>
                <span className={`rating-badge ${String(report.technicalFeasibility?.difficultyLevel || 'Medium').toLowerCase()}`}>
                  {report.technicalFeasibility?.difficultyLevel || 'Medium'}
                </span>
              </div>
              <div className="rating-display" style={{ height: '50%', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Estimated Build Time</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '0.5rem', fontFamily: 'var(--font-display)', color: 'var(--primary-light)' }}>
                  {report.technicalFeasibility?.estimatedMvpTime || 'N/A'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="comp-card" style={{ marginTop: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Development & Implementation Risks</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.technicalFeasibility?.developmentRisk || 'N/A'}</p>
          </div>
        </div>

        {/* Section 7: Financial Validation */}
        <div id="financials" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <DollarSign size={20} style={{ color: 'var(--primary-light)' }} />
            Financial Validation
          </h2>

          <div className="fin-grid">
            <div className="fin-card">
              <div className="fin-title">Estimated Initial Investment</div>
              <div className="fin-val">{report.financialValidation?.estimatedInitialInvestment || 'N/A'}</div>
              <div className="fin-desc">Capital required to design, develop, and market initial MVP.</div>
            </div>

            <div className="fin-card">
              <div className="fin-title">Initial Budget Allocation</div>
              <table className="cost-table">
                <tbody>
                  {safeArray(report.financialValidation?.majorCostCategories).map((item, i) => {
                    const isObject = item && typeof item === 'object';
                    const category = isObject ? (item.category || item.name || 'N/A') : String(item);
                    const amount = isObject ? (item.amount || item.percentage || '') : '';
                    return (
                      <tr key={i}>
                        <td>{category}</td>
                        <td style={{ textAlign: 'right', fontWeight: 600, color: 'var(--text-primary)' }}>{amount}</td>
                      </tr>
                    );
                  })}
                  {safeArray(report.financialValidation?.majorCostCategories).length === 0 && (
                    <tr>
                      <td colSpan="2">No breakdowns provided.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="fin-card">
              <div className="fin-title">Revenue & Sustainability Outlook</div>
              <div className="fin-val" style={{ fontSize: '1.05rem', fontWeight: 500, lineHeight: 1.4 }}>
                {report.financialValidation?.revenuePotential || 'N/A'}
              </div>
              <div className="fin-desc" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Models: {safeArray(report.financialValidation?.monetizationModels || report.financialValidation?.monetizationModel).join(', ') || 'N/A'}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.25rem' }}>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Break-even Thresholds</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.financialValidation?.breakEvenConsiderations || 'N/A'}</p>
            </div>
            <div className="comp-card">
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Long-term Viability</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.financialValidation?.financialSustainability || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Section 8: Risk Analysis */}
        <div id="risks" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <AlertTriangle size={20} style={{ color: 'var(--primary-light)' }} />
            Risk & Mitigation Matrix
          </h2>

          <div className="risk-table-container">
            <table className="risk-table">
              <thead>
                <tr>
                  <th style={{ width: '180px' }}>Risk Category</th>
                  <th>Description</th>
                  <th style={{ width: '110px' }}>Likelihood</th>
                  <th style={{ width: '110px' }}>Impact</th>
                  <th>Mitigation Strategy</th>
                </tr>
              </thead>
              <tbody>
                 {safeArray(report.riskAnalysis).map((risk, index) => {
                   const isObject = risk && typeof risk === 'object';
                   const riskType = isObject ? (risk.riskType || risk.category || 'N/A') : 'General Risk';
                   const description = isObject ? (risk.description || risk.details || String(risk)) : String(risk);
                   const likelihood = isObject ? (risk.likelihood || 'Medium') : 'Medium';
                   const impact = isObject ? (risk.impact || 'Medium') : 'Medium';
                   const mitigation = isObject ? (risk.mitigation || risk.mitigationStrategy || 'N/A') : 'N/A';
                   return (
                     <tr key={index}>
                       <td className="risk-type">{riskType}</td>
                       <td>{description}</td>
                       <td>
                         <span className={`risk-badge ${String(likelihood).toLowerCase()}`}>
                           {likelihood}
                         </span>
                       </td>
                       <td>
                         <span className={`risk-badge ${String(impact).toLowerCase()}`}>
                           {impact}
                         </span>
                       </td>
                       <td style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{mitigation}</td>
                     </tr>
                   );
                 })}
                {safeArray(report.riskAnalysis).length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>No risks identified.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 9: SWOT Analysis */}
        <div id="swot" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <Activity size={20} style={{ color: 'var(--primary-light)' }} />
            SWOT Analysis
          </h2>

          <div className="swot-grid">
            {/* Strengths */}
            <div className="swot-box strengths">
              <div className="swot-title">
                <span>Strengths</span>
              </div>
              <ul className="swot-list">
                {safeArray(report.swot?.strengths || report.swot?.strength).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
                {safeArray(report.swot?.strengths || report.swot?.strength).length === 0 && <li>None listed</li>}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="swot-box weaknesses">
              <div className="swot-title">
                <span>Weaknesses</span>
              </div>
              <ul className="swot-list">
                {safeArray(report.swot?.weaknesses || report.swot?.weakness).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
                {safeArray(report.swot?.weaknesses || report.swot?.weakness).length === 0 && <li>None listed</li>}
              </ul>
            </div>

            {/* Opportunities */}
            <div className="swot-box opportunities">
              <div className="swot-title">
                <span>Opportunities</span>
              </div>
              <ul className="swot-list">
                {safeArray(report.swot?.opportunities || report.swot?.opportunity).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
                {safeArray(report.swot?.opportunities || report.swot?.opportunity).length === 0 && <li>None listed</li>}
              </ul>
            </div>

            {/* Threats */}
            <div className="swot-box threats">
              <div className="swot-title">
                <span>Threats</span>
              </div>
              <ul className="swot-list">
                {safeArray(report.swot?.threats || report.swot?.threat).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
                {safeArray(report.swot?.threats || report.swot?.threat).length === 0 && <li>None listed</li>}
              </ul>
            </div>
          </div>
        </div>

        {/* Section 10: Business Model Canvas */}
        <div id="canvas" className="report-section" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2.5rem' }}>
          <h2 className="section-title">
            <Grid size={20} style={{ color: 'var(--primary-light)' }} />
            Business Model Canvas
          </h2>

          <div className="bmc-grid">
            {/* Key Partners */}
            <div className="bmc-cell bmc-kp">
              <div className="bmc-cell-title">
                <Briefcase size={12} /> Key Partners
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.keyPartners || 'N/A'}</div>
            </div>

            {/* Key Activities */}
            <div className="bmc-cell bmc-ka">
              <div className="bmc-cell-title">
                <CheckCircle size={12} /> Key Activities
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.keyActivities || 'N/A'}</div>
            </div>

            {/* Key Resources */}
            <div className="bmc-cell bmc-kr">
              <div className="bmc-cell-title">
                <Layers size={12} /> Key Resources
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.keyResources || 'N/A'}</div>
            </div>

            {/* Value Propositions */}
            <div className="bmc-cell bmc-vp" style={{ background: 'var(--primary-glow)', borderColor: 'rgba(99, 102, 241, 0.25)' }}>
              <div className="bmc-cell-title" style={{ color: 'var(--primary-light)' }}>
                <Sparkles size={12} /> Value Propositions
              </div>
              <div className="bmc-cell-content" style={{ fontWeight: 500 }}>{report.businessModelCanvas?.valuePropositions || report.businessModelCanvas?.valueProposition || 'N/A'}</div>
            </div>

            {/* Customer Relationships */}
            <div className="bmc-cell bmc-cr">
              <div className="bmc-cell-title">
                <Activity size={12} /> Customer Relationships
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.customerRelationships || 'N/A'}</div>
            </div>

            {/* Channels */}
            <div className="bmc-cell bmc-ch">
              <div className="bmc-cell-title">
                <MapPin size={12} /> Channels
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.channels || 'N/A'}</div>
            </div>

            {/* Customer Segments */}
            <div className="bmc-cell bmc-cs">
              <div className="bmc-cell-title">
                <Users size={12} /> Customer Segments
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.customerSegments || 'N/A'}</div>
            </div>

            {/* Cost Structure */}
            <div className="bmc-cell bmc-cost">
              <div className="bmc-cell-title">
                <DollarSign size={12} /> Cost Structure
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.costStructure || 'N/A'}</div>
            </div>

            {/* Revenue Streams */}
            <div className="bmc-cell bmc-rev">
              <div className="bmc-cell-title">
                <TrendingUp size={12} /> Revenue Streams
              </div>
              <div className="bmc-cell-content">{report.businessModelCanvas?.revenueStreams || 'N/A'}</div>
            </div>
          </div>
        </div>

        {/* Section 11: Go-To-Market Strategy */}
        <div id="gtm" className="report-section">
          <h2 className="section-title">
            <MapPin size={20} style={{ color: 'var(--primary-light)' }} />
            Go-To-Market & Growth Strategy
          </h2>

          <div className="validation-card" style={{ gridTemplateColumns: '1fr', padding: '1.25rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--secondary)' }}>
            <h4 style={{ fontSize: '1rem', color: 'var(--secondary)', fontWeight: 600 }}>Brand Positioning Statement</h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontStyle: 'italic' }}>
              "{report.gtmStrategy?.positioningStatement || 'N/A'}"
            </p>
          </div>

          <div className="gtm-grid">
            <div className="gtm-card">
              <span className="gtm-step-num">Early Access</span>
              <span className="gtm-card-title">Ideal Early Adopters</span>
              <span className="gtm-card-text">{report.gtmStrategy?.earlyCustomers || 'N/A'}</span>
            </div>

            <div className="gtm-card">
              <span className="gtm-step-num">Acquisition</span>
              <span className="gtm-card-title">Launch & Acquisition</span>
              <span className="gtm-card-text">
                <strong>Marketing Channels:</strong> {safeArray(report.gtmStrategy?.marketingChannels || report.gtmStrategy?.marketingChannel).join(', ') || 'N/A'}
                <br /><br />
                <strong>Acquisition Path:</strong> {report.gtmStrategy?.customerAcquisition || 'N/A'}
              </span>
            </div>

            <div className="gtm-card">
              <span className="gtm-step-num">Expansion</span>
              <span className="gtm-card-title">Scale & Retention</span>
              <span className="gtm-card-text">
                <strong>Growth Strategy:</strong> {report.gtmStrategy?.growthStrategy || 'N/A'}
                <br /><br />
                <strong>Retention Strategy:</strong> {report.gtmStrategy?.retentionStrategy || 'N/A'}
              </span>
            </div>
          </div>

          <div className="comp-card" style={{ marginTop: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Phased Launch Plan</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{report.gtmStrategy?.launchPlan || 'N/A'}</p>
          </div>
        </div>

        {/* Section 12: Funding Readiness */}
        <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '2.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} style={{ color: 'var(--primary-light)' }} />
            Venture Capitalist / Investor Recommendations
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div className="swot-box threats" style={{ border: '1px solid rgba(245, 158, 11, 0.15)', background: 'rgba(245, 158, 11, 0.02)' }}>
              <h4 style={{ color: 'var(--accent-amber)', fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.75rem' }}>
                <AlertTriangle size={15} /> Primary Investor Concerns
              </h4>
              <ul className="bullet-list">
                {safeArray(report.fundingReadiness?.investorConcerns || report.fundingReadiness?.investorConcern).map((concern, idx) => (
                  <li key={idx}>{concern}</li>
                ))}
                {safeArray(report.fundingReadiness?.investorConcerns || report.fundingReadiness?.investorConcern).length === 0 && <li>None listed</li>}
              </ul>
            </div>

            <div className="swot-box opportunities" style={{ border: '1px solid rgba(14, 165, 233, 0.15)', background: 'rgba(14, 165, 233, 0.02)' }}>
              <h4 style={{ color: 'var(--secondary)', fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.75rem' }}>
                <CheckCircle size={15} /> Actionable Milestones Before Raising
              </h4>
              <ul className="bullet-list">
                {safeArray(report.fundingReadiness?.recommendations || report.fundingReadiness?.recommendation).map((rec, idx) => (
                  <li key={idx} style={{ color: 'var(--text-primary)' }}>{rec}</li>
                ))}
                {safeArray(report.fundingReadiness?.recommendations || report.fundingReadiness?.recommendation).length === 0 && <li>None listed</li>}
              </ul>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
            <div className="fin-card">
              <div className="fin-title">Bootstrapping Viability</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)' }}>{report.fundingReadiness?.bootstrapping || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Angel Appeal</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)' }}>{report.fundingReadiness?.angelReady || 'N/A'}</div>
            </div>
            <div className="fin-card">
              <div className="fin-title">Venture Capital Potential</div>
              <div className="fin-desc" style={{ color: 'var(--text-primary)' }}>{report.fundingReadiness?.vcPotential || 'N/A'}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReportView;
