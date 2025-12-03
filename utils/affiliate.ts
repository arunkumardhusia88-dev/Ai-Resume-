
// ==========================================
// AFFILIATE CONFIGURATION
// ==========================================

export interface AffiliateConfig {
  udemy: string;
  coursera: string;
  edx: string;
}

// 1. DEFAULT PLATFORM IDs (Fallbacks)
export const DEFAULT_IDS: AffiliateConfig = {
  udemy: 'YOUR_UDEMY_ID',          // Default fallback
  coursera: 'YOUR_COURSERA_ID',    // Default fallback
  edx: 'webtechmarketers',         // Default fallback
};

const STORAGE_KEY = 'career_ascend_affiliate_config';

/**
 * Retrieves the current affiliate configuration from LocalStorage,
 * falling back to defaults if not set.
 */
export const getAffiliateConfig = (): AffiliateConfig => {
  if (typeof window === 'undefined') return DEFAULT_IDS;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_IDS, ...JSON.parse(stored) };
    }
  } catch (e) {
    console.warn('Failed to load affiliate config', e);
  }
  return DEFAULT_IDS;
};

/**
 * Saves the user's affiliate configuration to LocalStorage.
 */
export const saveAffiliateConfig = (config: AffiliateConfig) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
};

// 2. SPECIFIC TOP SELLING LINKS (High Priority)
// If the AI suggests a skill that matches a keyword here, 
// the user will be sent to THIS exact link instead of a generic search.
// Use this for your high-commission courses.
export const TOP_RECOMMENDED_LINKS: Record<string, string> = {
  // KEYWORD (Lower case)   :   YOUR SPECIFIC AFFILIATE LINK
  'python':                 'https://www.udemy.com/course/complete-python-bootcamp/?referralCode=YOUR_CODE',
  'react':                  'https://www.udemy.com/course/react-the-complete-guide-incl-redux/?referralCode=YOUR_CODE',
  'data science':           'https://www.coursera.org/specializations/jhu-data-science?utm_campaign=YOUR_ID',
  'digital marketing':      'https://www.udemy.com/course/learn-digital-marketing-course/?referralCode=YOUR_CODE',
  'project management':     'https://www.coursera.org/professional-certificates/google-project-management?utm_campaign=YOUR_ID',
  // Add as many as you want below...
};

/**
 * Generates a monetized link for a course or skill.
 * @param courseName - The name of the course or skill.
 * @param platform - The platform name (e.g., 'Udemy', 'Coursera').
 */
export const getAffiliateLink = (courseName: string, platform: string): string => {
  const query = encodeURIComponent(courseName);
  const lowerName = courseName.toLowerCase();
  const lowerPlat = platform.toLowerCase();
  
  // Get dynamic IDs
  const ids = getAffiliateConfig();

  // ---------------------------------------------------------
  // CHECK 1: Do we have a specific high-value link for this?
  // ---------------------------------------------------------
  for (const [keyword, url] of Object.entries(TOP_RECOMMENDED_LINKS)) {
    if (lowerName.includes(keyword)) {
      return url;
    }
  }

  // ---------------------------------------------------------
  // CHECK 2: Platform Specific Search Links
  // ---------------------------------------------------------
  
  // UDEMY
  if (lowerPlat.includes('udemy')) {
    return `https://www.udemy.com/courses/search/?q=${query}&src=sac&kw=${query}&partner=${ids.udemy}`;
  }
  
  // COURSERA
  if (lowerPlat.includes('coursera')) {
    return `https://www.coursera.org/search?query=${query}&utm_source=affiliate&utm_medium=sc&utm_campaign=${ids.coursera}`;
  }

  // EDX
  if (lowerPlat.includes('edx')) {
    return `https://www.edx.org/search?q=${query}&utm_source=affiliate&utm_content=${ids.edx}`;
  }

  // ---------------------------------------------------------
  // CHECK 3: Smart Fallback (Monetize Generic Terms)
  // ---------------------------------------------------------
  // If the AI suggests a generic "Online Course", send them to Udemy search
  const genericTerms = ['course', 'online', 'certification', 'resource', 'mooc', 'bootcamp'];
  if (genericTerms.some(term => lowerPlat.includes(term))) {
     return `https://www.udemy.com/courses/search/?q=${query}&src=sac&kw=${query}&partner=${ids.udemy}`;
  }

  // ---------------------------------------------------------
  // CHECK 4: Default Google Search
  // ---------------------------------------------------------
  return `https://www.google.com/search?q=${query}+${encodeURIComponent(platform)}+course`;
};

/**
 * Generates a PDF of the specific element (Dashboard).
 */
export const generatePDF = (elementId: string, filename: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // @ts-ignore
  const opt = {
    margin:       [10, 10, 10, 10], 
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // @ts-ignore
  if (window.html2pdf) {
    // @ts-ignore
    window.html2pdf().set(opt).from(element).save();
  } else {
    alert("PDF generator is initializing. Please try again in a few seconds.");
  }
};

/**
 * Helpers for downloading text files (Resume Assets)
 */
export const downloadTextFile = (filename: string, content: string) => {
  const element = document.createElement('a');
  const file = new Blob([content], {type: 'text/plain'});
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element); // Required for this to work in FireFox
  element.click();
  document.body.removeChild(element);
};
