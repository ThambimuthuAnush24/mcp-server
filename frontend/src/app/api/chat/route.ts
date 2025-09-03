import { NextRequest, NextResponse } from 'next/server';

// Handle chat requests through the MCP server
export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();
    
    // Validate inputs
    if (!message) {
      return NextResponse.json(
        { error: 'Missing required field: message' },
        { status: 400 }
      );
    }

    // For now, return a mock response
    // In a real implementation, this would call the MCP server
    const mockResponse = await generateMockResponse(message);

    return NextResponse.json({ response: mockResponse });
  } catch (error) {
    console.error('Error processing chat request:', error);
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process chat request' },
      { status: 500 }
    );
  }
}

async function generateMockResponse(question: string): Promise<string> {
  const questionLower = question.toLowerCase();
  
  if (questionLower.includes('name')) {
    return "Based on your resume, I can help you identify your name. Please make sure your resume is uploaded first.";
  }
  
  if (questionLower.includes('experience') || questionLower.includes('work')) {
    return "I can help you analyze your work experience. Make sure to upload your resume in the Resume Parser tab first, then I can answer specific questions about your professional background.";
  }
  
  if (questionLower.includes('skills') || questionLower.includes('technology')) {
    return "I can help identify your technical skills from your resume. Please upload your resume first, then ask about specific technologies or skills.";
  }
  
  if (questionLower.includes('education')) {
    return "I can help you with information about your educational background. Please upload your resume first using the Resume Parser tab.";
  }
  
  return `I understand you're asking about: "${question}". Please make sure you've uploaded your resume in the Resume Parser tab first, then I can provide specific information based on your resume content.`;
}
