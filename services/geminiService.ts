import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ResumeAnalysis, CareerPlan } from "../types";

// NOTE: In a real production app, never expose your API Key on the client side.
// This is for demonstration purposes within the requested environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeResumeWithGemini = async (resumeText: string): Promise<ResumeAnalysis> => {
  const model = "gemini-2.5-flash";

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: { type: Type.INTEGER, description: "A score from 0-100 based on Indian ATS compatibility and content quality." },
      summary: { type: Type.STRING, description: "A brief professional summary of the current resume." },
      strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of strong points." },
      weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of areas needing improvement." },
      suggestionsToAdd: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Keywords, skills, or sections to add." },
      suggestionsToRemove: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Fluff, irrelevant info, or formatting errors to remove." },
      recommendedRoles: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Job titles the candidate is suited for in India." },
      enhancedSummary: { type: Type.STRING, description: "A rewritten, high-impact professional summary suitable for Indian recruiters." },
      refinedExperience: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING }, 
        description: "A list of 3-5 rewritten, high-impact experience bullet points using the STAR method." 
      },
      skillGaps: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            skill: { type: Type.STRING, description: "The name of the missing skill." },
            recommendation: { type: Type.STRING, description: "Actionable advice or a specific type of course/project to acquire this skill." }
          },
          required: ["skill", "recommendation"]
        },
        description: "List of 3-5 critical missing skills for the recommended roles and how to acquire them."
      }
    },
    required: ["score", "summary", "strengths", "weaknesses", "suggestionsToAdd", "suggestionsToRemove", "recommendedRoles", "enhancedSummary", "refinedExperience", "skillGaps"],
  };

  const prompt = `
    You are an expert ATS (Applicant Tracking System) and Career Coach strictly for the **INDIAN JOB MARKET**. 
    Analyze the following resume text. 
    
    CONTEXT:
    - Follow Indian resume standards (concise, metric-driven, professional).
    - Consider widely used technology and terminologies in India.
    - Be strict about grammar and formatting common in Indian recruitment.
    
    CRITICAL TASKS:
    1. Identify the candidate's core skills and suggest 3-5 job roles they are best suited for in India (e.g., 'SDE-1', 'Senior React Developer', 'Business Analyst').
    2. Rewrite the professional summary to be 'Pro Level' and attractive to Indian HRs.
    3. Identify 3-5 weak bullet points in their experience and REWRITE them to be result-oriented (using the STAR method: Situation, Task, Action, Result) with metrics.
    4. Identify critical SKILL GAPS. For each gap, provide a brief recommendation on how to learn it (e.g., "Learn via Udemy course", "Build a project").
    
    Resume Text:
    "${resumeText}"
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.2, // Low temperature for consistent analysis
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as ResumeAnalysis;
  } catch (error) {
    console.error("Resume analysis failed:", error);
    throw error;
  }
};

export const generateCareerRoadmap = async (resumeText: string, goal: string): Promise<CareerPlan> => {
  const model = "gemini-2.5-flash"; 

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      goal: { type: Type.STRING },
      feasibilityScore: { type: Type.INTEGER, description: "0-100 likelihood of achieving this based on current skills." },
      roadmap: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Phase title (e.g., 'Skill Acquisition')" },
            duration: { type: Type.STRING, description: "Estimated time (e.g., 'Month 1-3')" },
            description: { type: Type.STRING, description: "What to do in this phase." },
            skillsToAcquire: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["title", "duration", "description", "skillsToAcquire"],
        },
      },
      recommendedCourses: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            platform: { type: Type.STRING, description: "e.g., Coursera, Udemy, IIT NPTEL, UpGrad, Scaler" },
            courseName: { type: Type.STRING },
            relevance: { type: Type.STRING, description: "Why this course helps." },
          },
          required: ["platform", "courseName", "relevance"],
        },
      },
      strategyGuide: { type: Type.STRING, description: "A comprehensive textual guide on how to navigate this career path in India." },
    },
    required: ["goal", "feasibilityScore", "roadmap", "recommendedCourses", "strategyGuide"],
  };

  const prompt = `
    The user has a specific career goal: "${goal}".
    
    Current Resume Context:
    "${resumeText}"
    
    Create a detailed, step-by-step roadmap to achieve this goal STRICTLY for the **INDIAN JOB MARKET**.
    
    REQUIREMENTS:
    1. Suggest specific online courses OR University degrees/certifications popular in India (e.g., NPTEL, IIT Certifications, UpGrad, Scaler, Udemy, Coursera).
    2. Provide a step-by-step timeline.
    3. Give a strategic guide on how to get promoted or hired in India (mention networking, LinkedIn optimization for Indian recruiters, referral strategies).
    4. If salary is mentioned, assume INR (LPA).
    5. Be realistic about the timeline in the context of Indian service and product-based companies.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.4,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as CareerPlan;
  } catch (error) {
    console.error("Career planning failed:", error);
    throw error;
  }
};