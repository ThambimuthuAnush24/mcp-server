import pdf from 'pdf-parse';
import type { PDFData } from 'pdf-parse';

// Store the parsed resume content
let resumeContent: string | null = null;

// Initialize pdf-parse with error handling
let pdfParser: typeof pdf;
try {
  pdfParser = pdf;
} catch (initError) {
  console.error('Error initializing pdf-parse module:', initError);
  // Create a fallback function if pdf-parse fails to initialize
  pdfParser = async () => {
    throw new Error('PDF parsing is unavailable. The pdf-parse module could not be initialized.');
  };
}

/**
 * Parse a resume from text or PDF content
 * 
 * @param content - The resume content (text or base64 encoded PDF)
 * @returns The parsed resume data
 */
export async function parseResume(content: string): Promise<{ text: string, numPages?: number }> {
  try {
    // Check if content might be base64 encoded PDF
    if (content.startsWith('data:application/pdf;base64,') || 
        content.match(/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)?$/)) {
      // Extract base64 content if it's a data URL
      const base64Content = content.startsWith('data:application/pdf;base64,') 
        ? content.replace('data:application/pdf;base64,', '') 
        : content;
      
      try {
        // Convert base64 to buffer
        const buffer = Buffer.from(base64Content, 'base64');
        
        // Parse PDF using the wrapped function
        const data = await pdfParser(buffer);
        
        // Store the parsed content
        resumeContent = data.text;
        
        return {
          text: data.text,
          numPages: data.numpages
        };
      } catch (pdfError) {
        console.error('PDF parsing error:', pdfError);
        // Fallback to treating it as plain text if PDF parsing fails
        resumeContent = "PDF parsing failed. Treating as plain text: " + base64Content.substring(0, 100) + "...";
        return {
          text: resumeContent
        };
      }
    } else {
      // Assume it's plain text
      resumeContent = content;
      
      return {
        text: content
      };
    }
  } catch (error) {
    console.error('Error parsing resume:', error);
    throw new Error('Failed to parse resume. Please check the format and try again.');
  }
}

/**
 * Get the stored resume content
 * 
 * @returns The current resume content or null if none has been parsed
 */
export function getResumeContent(): string | null {
  return resumeContent;
}

/**
 * Query the resume content with a specific question
 * 
 * @param question - The question to ask about the resume
 * @param resumeContent - The parsed resume content
 * @returns The answer to the question based on the resume content
 */
export async function queryResume(question: string, resumeContent: string): Promise<string> {
  // This is a simple implementation that would normally use an LLM
  // For a real implementation, you would call an API or use the MCP sampling feature
  
  // Very basic keyword matching for demo purposes
  const questionLower = question.toLowerCase();
  const contentLower = resumeContent.toLowerCase();
  
  // Try to extract some common information based on the question
  if (questionLower.includes('name') || questionLower.includes('who')) {
    // Find name (very simplistic approach)
    const nameMatch = contentLower.match(/name:?\s*([a-z ]+)/i);
    if (nameMatch && nameMatch[1]) {
      return `The name on the resume appears to be: ${nameMatch[1].trim()}`;
    }
  }
  
  if (questionLower.includes('experience') || questionLower.includes('work')) {
    // Find experience sections
    const experienceSection = extractSection(resumeContent, ['experience', 'work experience', 'employment']);
    if (experienceSection) {
      return `Here's information about work experience:\n\n${experienceSection}`;
    }
  }
  
  if (questionLower.includes('education') || questionLower.includes('degree') || questionLower.includes('university')) {
    // Find education sections
    const educationSection = extractSection(resumeContent, ['education', 'academic', 'university', 'college']);
    if (educationSection) {
      return `Here's information about education:\n\n${educationSection}`;
    }
  }
  
  if (questionLower.includes('skill') || questionLower.includes('technology') || questionLower.includes('tech stack')) {
    // Find skills sections
    const skillsSection = extractSection(resumeContent, ['skills', 'technologies', 'tech stack', 'technical skills']);
    if (skillsSection) {
      return `Here's information about skills:\n\n${skillsSection}`;
    }
  }
  
  if (questionLower.includes('last position') || questionLower.includes('current position') || questionLower.includes('role')) {
    // Try to find the most recent position
    const experienceSection = extractSection(resumeContent, ['experience', 'work experience', 'employment']);
    if (experienceSection) {
      const lines = experienceSection.split('\n').filter(line => line.trim().length > 0);
      if (lines.length > 0) {
        return `The most recent position appears to be:\n\n${lines[0]}`;
      }
    }
  }
  
  // If no specific match, return a general response
  return `I couldn't find a specific answer to "${question}" in the resume. Consider uploading a more detailed resume or refining your question.`;
}

/**
 * Helper function to extract sections from resume content
 * 
 * @param content - The resume content
 * @param sectionKeywords - Keywords that might indicate the start of a section
 * @returns The extracted section content or null if not found
 */
function extractSection(content: string, sectionKeywords: string[]): string | null {
  const lines = content.split('\n');
  
  // Find the line number where the section starts
  let sectionStartLine = -1;
  let sectionEndLine = lines.length;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    if (sectionStartLine === -1) {
      // Check if this line contains any of the section keywords
      if (sectionKeywords.some(keyword => line.includes(keyword.toLowerCase()))) {
        sectionStartLine = i;
      }
    } else {
      // Check if this line might be the start of another section
      // (simplistic approach: uppercase line or line ending with colon)
      if (line === line.toUpperCase() && line.length > 5 || line.endsWith(':')) {
        sectionEndLine = i;
        break;
      }
    }
  }
  
  if (sectionStartLine !== -1) {
    return lines.slice(sectionStartLine, sectionEndLine).join('\n');
  }
  
  return null;
}
