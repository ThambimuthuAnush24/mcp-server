import { NextRequest, NextResponse } from 'next/server';
import { mockEmailSender } from '@/utils/mockData';

// Environment detection to handle GitHub Pages deployment
const isStaticExport = process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true' || 
                       typeof window !== 'undefined';

// Handle email sending through the MCP server
export async function POST(request: NextRequest) {
  try {
    const { to, subject, body } = await request.json();
    
    // Validate inputs
    if (!to || !subject || !body) {
      return NextResponse.json(
        { error: 'Missing required fields: to, subject, body' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(to)) {
      return NextResponse.json(
        { error: 'Invalid email address format' },
        { status: 400 }
      );
    }

    // Use mock data for GitHub Pages deployment
    const result = mockEmailSender(to, subject, body);
    console.log(`Mock email sent to: ${to}, subject: ${subject}`);

    return NextResponse.json({ 
      message: `Email sent successfully to ${to}!`,
      success: true,
      result: {
        ...result,
        to,
        subject,
        body: body.substring(0, 100) + (body.length > 100 ? '...' : '')
      }
    });
  } catch (error) {
    console.error('Error sending email:', error);
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to send email' },
      { status: 500 }
    );
  }
}
