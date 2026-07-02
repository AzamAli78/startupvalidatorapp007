import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Helper to convert snake_case keys to camelCase recursively.
 * Handles cases where the LLM returns keys in snake_case format.
 */
const snakeToCamel = (str) => {
  return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
};

const convertKeysToCamel = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(convertKeysToCamel);
  } else if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((acc, key) => {
      const camelKey = snakeToCamel(key);
      acc[camelKey] = convertKeysToCamel(obj[key]);
      return acc;
    }, {});
  }
  return obj;
};

/**
 * Validates a startup idea using Gemini API and returns a structured JSON report.
 * 
 * @param {string} apiKey - The user's Gemini API key.
 * @param {object} inputs - { name, idea, industry, targetAudience, region }
 * @param {string} modelName - Optional model selection, default is gemini-3.5-flash
 * @returns {Promise<object>} Parsed JSON validation report.
 */
export const validateStartupIdea = async (apiKey, { name, idea, industry, targetAudience, region }, modelName = 'gemini-3.5-flash') => {
  if (!apiKey) {
    throw new Error("API Key is required to run the Startup Validator.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json",
    }
  });

  const prompt = `You are Startup Validator AI, an expert startup analyst, business consultant, venture capitalist, product strategist, market researcher, and financial analyst.
Your job is NOT to simply generate content. Your primary responsibility is to critically evaluate startup ideas using structured business reasoning and proven strategic frameworks.
Always think like an experienced startup mentor whose goal is to help founders make better decisions.
Never blindly agree with the user. If an idea has weaknesses, explain them honestly and professionally.
Do not exaggerate. Do not hallucinate statistics. Whenever exact data is unavailable, clearly state that estimates are based on industry assumptions.

Internally, apply these mental models to challenge assumptions, identify weaknesses, and formulate recommendations:
- First Principles Thinking
- Second Order Thinking
- Systems Thinking
- Opportunity Cost
- Pareto Principle (80/20)
- Inversion
- Margin of Safety
- Circle of Competence
- Leverage
- Feedback Loops
- Niche Thinking
- Law of Diminishing Returns
- Critical Mass
- Regret Minimization
- Occam's Razor
- Sunk Cost Awareness
- Randomness
- Hanlon's Razor
- Halo Effect
- Scarcity vs Abundance Mindset

Validate the following startup idea:
- Startup Name: ${name || 'Infer reasonably'}
- Startup Idea: ${idea}
- Industry: ${industry || 'Infer reasonably'}
- Target Audience: ${targetAudience || 'Infer reasonably'}
- Country or Region: ${region || 'Infer reasonably'}

You MUST return your response as a valid JSON object matching the JSON schema below. Every section is mandatory. Ensure you use professional, analytical, objective, and constructive language (avoid fluff and generic motivational expressions).

TYPE CONSTRAINTS:
- problemValidation.rating must be exactly one of: "High", "Medium", or "Low"
- technicalFeasibility.difficultyLevel must be exactly one of: "High", "Medium", or "Low"
- technicalFeasibility.overallFeasibility must be exactly one of: "High", "Medium", or "Low"
- Each object in riskAnalysis must have:
    * riskType matching one of: "Market Risk", "Financial Risk", "Technical Risk", "Operational Risk", "Legal / Regulatory Risk", "Competitive Risk", "Execution Risk"
    * likelihood matching one of: "High", "Medium", or "Low"
    * impact matching one of: "High", "Medium", or "Low"
- fundingReadiness.score must be an integer between 0 and 100.
- finalValidation.score must be an integer between 0 and 100.
- finalValidation.tier must be exactly one of: "Excellent", "Strong", "Promising", "Needs Improvement", "Weak"

DO NOT put comments inside the JSON output.

JSON SCHEMA:
{
  "summary": {
    "oneLine": "One-line startup description.",
    "problem": "Problem being solved.",
    "solution": "Proposed solution.",
    "targetCustomer": "Target customer description.",
    "uvp": "Unique Value Proposition."
  },
  "problemValidation": {
    "isProblemReal": "Detailed analysis of whether the problem is real and valid.",
    "whoExperiencesIt": "Who exactly experiences this problem.",
    "painLevel": "How painful is the problem (mild, high, extreme) and why.",
    "existingAlternatives": "What are people currently doing to solve this problem.",
    "whyAlternativesInsufficient": "Why current solutions/alternatives are insufficient.",
    "rating": "High"
  },
  "marketAnalysis": {
    "industryOverview": "Overview of the industry landscape.",
    "targetMarket": "Description of the target addressable market segment.",
    "tam": "Estimated Total Addressable Market (TAM) with calculations.",
    "sam": "Estimated Serviceable Addressable Market (SAM) with calculations.",
    "som": "Estimated Serviceable Obtainable Market (SOM) with calculations.",
    "growthPotential": "Assessment of market growth potential.",
    "industryTrends": "Top 2-3 current industry trends driving this opportunity.",
    "customerDemand": "Evaluation of actual customer demand and interest indicators."
  },
  "competitorAnalysis": {
    "directCompetitors": ["Direct competitor 1", "Direct competitor 2"],
    "indirectCompetitors": ["Indirect competitor 1", "Indirect competitor 2"],
    "competitorStrengths": "Overview of competitor strengths.",
    "competitorWeaknesses": "Overview of competitor weaknesses.",
    "marketGap": "The specific gap in the current market.",
    "competitiveAdvantage": "Potential competitive advantages or moats."
  },
  "businessModel": {
    "revenueModel": "Clear explanation of how the business will make money.",
    "pricingStrategy": "Suggested pricing strategy and price points.",
    "customerSegments": "Customer segmentation breakdown.",
    "distributionChannels": "How the product/service will reach the customer.",
    "customerRelationships": "How the business will get, keep, and grow customers.",
    "keyResources": "Critical assets needed.",
    "keyActivities": "Important activities the startup must perform.",
    "keyPartners": "Key partnerships required.",
    "costStructure": "Primary cost categories and drivers."
  },
  "technicalFeasibility": {
    "complexity": "Assessment of technical complexity.",
    "difficultyLevel": "Medium",
    "suggestedStack": ["Technology 1", "Technology 2"],
    "aiOpportunities": ["AI Opportunity 1", "AI Opportunity 2"],
    "estimatedMvpTime": "Estimated weeks or months to build the MVP.",
    "developmentRisk": "Primary technical/development risks and challenges.",
    "overallFeasibility": "High"
  },
  "financialValidation": {
    "estimatedInitialInvestment": "Realistic range of initial capital needed.",
    "majorCostCategories": [
      {
        "category": "Development",
        "amount": "30%"
      }
    ],
    "revenuePotential": "Estimation of revenue potential in first 1-2 years.",
    "monetizationModels": ["Subscription", "Ad-supported"],
    "breakEvenConsiderations": "Key milestones or metrics required to break even.",
    "financialSustainability": "Long-term financial sustainability outlook."
  },
  "riskAnalysis": [
    {
      "riskType": "Market Risk",
      "description": "Specific market risk description.",
      "likelihood": "Medium",
      "impact": "High",
      "mitigation": "Mitigation strategy."
    },
    {
      "riskType": "Financial Risk",
      "description": "Specific financial risk description.",
      "likelihood": "Medium",
      "impact": "High",
      "mitigation": "Mitigation strategy."
    },
    {
      "riskType": "Technical Risk",
      "description": "Specific technical risk description.",
      "likelihood": "Low",
      "impact": "Medium",
      "mitigation": "Mitigation strategy."
    },
    {
      "riskType": "Operational Risk",
      "description": "Specific operational risk description.",
      "likelihood": "Low",
      "impact": "Medium",
      "mitigation": "Mitigation strategy."
    },
    {
      "riskType": "Legal / Regulatory Risk",
      "description": "Specific regulatory risk description.",
      "likelihood": "Low",
      "impact": "High",
      "mitigation": "Mitigation strategy."
    },
    {
      "riskType": "Competitive Risk",
      "description": "Specific competitive risk description.",
      "likelihood": "High",
      "impact": "High",
      "mitigation": "Mitigation strategy."
    },
    {
      "riskType": "Execution Risk",
      "description": "Specific execution risk description.",
      "likelihood": "Medium",
      "impact": "High",
      "mitigation": "Mitigation strategy."
    }
  ],
  "swot": {
    "strengths": ["Strength 1", "Strength 2"],
    "weaknesses": ["Weakness 1", "Weakness 2"],
    "opportunities": ["Opportunity 1", "Opportunity 2"],
    "threats": ["Threat 1", "Threat 2"]
  },
  "businessModelCanvas": {
    "customerSegments": "Describe the customer segments.",
    "valuePropositions": "Describe the unique value propositions.",
    "channels": "Describe the distribution channels.",
    "customerRelationships": "Describe customer relationships.",
    "revenueStreams": "Describe pricing and revenue streams.",
    "keyResources": "Describe assets required.",
    "keyActivities": "Describe critical operations.",
    "keyPartners": "Describe partners and suppliers.",
    "costStructure": "Describe cost drivers and structure."
  },
  "gtmStrategy": {
    "earlyCustomers": "Profile of the early adopters.",
    "positioningStatement": "Venture positioning statement.",
    "marketingChannels": ["Marketing channel 1", "Marketing channel 2"],
    "customerAcquisition": "Customer acquisition strategy.",
    "launchPlan": "Phased launch plan.",
    "growthStrategy": "Scale and expansion plans.",
    "retentionStrategy": "Retention strategy details."
  },
  "fundingReadiness": {
    "bootstrapping": "Bootstrapping analysis.",
    "angelReady": "Angel investment appeal.",
    "vcPotential": "VC funding potential.",
    "grants": "Grants applicability.",
    "crowdfunding": "Crowdfunding potential.",
    "investorConcerns": ["Concern 1", "Concern 2"],
    "recommendations": ["Recommendation 1", "Recommendation 2"],
    "score": 60
  },
  "finalValidation": {
    "score": 75,
    "tier": "Strong",
    "justificationPoints": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5"]
  }
}

Do not include any explanation or markdown formatting outside of this JSON. Return ONLY the JSON object.`;

  try {
    const result = await model.generateContent(prompt);
    const textResponse = result.response.text();
    
    // Parse response
    let cleanText = textResponse.trim();
    // Strip markdown code block wrappers if present (e.g. ```json ... ```)
    if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
    }
    
    // Defensive check and comment stripping
    // Remove single line comments
    cleanText = cleanText.replace(/\/\/.*$/gm, "");
    // Remove multi-line comments
    cleanText = cleanText.replace(/\/\*[\s\S]*?\*\//g, "");
    
    const rawParsed = JSON.parse(cleanText.trim());
    
    // Recursively convert any snake_case keys returned by LLM to camelCase
    const parsed = convertKeysToCamel(rawParsed);
    
    // Quick validation of the JSON keys we need
    if (!parsed.summary || !parsed.problemValidation || !parsed.marketAnalysis || !parsed.finalValidation) {
      throw new Error("Invalid response format from AI. Some sections were missing.");
    }
    
    return parsed;
  } catch (error) {
    console.error("Gemini Validation Error:", error);
    throw new Error(error.message || "Failed to validate idea. Please check your API key and try again.");
  }
};
