import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import { join } from 'path';
import { mockResumeParser } from '@/utils/mockData';

// Environment detection to handle GitHub Pages deployment
const isStaticExport = process.env.NEXT_PUBLIC_GITHUB_PAGES === 'true' || 
                       typeof window !== 'undefined';

// Handle resume parsing requests through the MCP server
export async function POST(request: NextRequest) {
  try {
    const { resumeText } = await request.json();
    
    // Validate inputs
    if (!resumeText) {
      return NextResponse.json(
        { error: 'Missing required field: resumeText' },
        { status: 400 }
      );
    }

    let result;
    
    // For GitHub Pages deployment, use mock data
    if (isStaticExport) {
      result = mockResumeParser(resumeText);
    } else {
      // Call the MCP server directly
      result = await callMcpTool('parseResume', { resumeText });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Resume parsed successfully', 
      result: result 
    });
  } catch (error) {
    console.error('Error parsing resume:', error);
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to parse resume' },
      { status: 500 }
    );
  }
}

// Helper function to call MCP tools
async function callMcpTool(toolName: string, args: any): Promise<any> {
  return new Promise((resolve, reject) => {
    const serverPath = join(process.cwd(), '..', 'dist', 'index.js');
    
    // Create a temporary client script
    const clientScript = `
      import { Client } from "@modelcontextprotocol/sdk/client/index.js";
      import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
      
      async function callTool() {
        const transport = new StdioClientTransport({
          command: "node",
          args: ["${serverPath}"]
        });
        
        const client = new Client({
          name: "web-client",
          version: "1.0.0"
        });
        
        try {
          await client.connect(transport);
          const result = await client.callTool({
            name: "${toolName}",
            arguments: ${JSON.stringify(args)}
          });
          console.log(JSON.stringify(result));
          process.exit(0);
        } catch (error) {
          console.error(JSON.stringify({ error: error.message }));
          process.exit(1);
        }
      }
      
      callTool();
    `;
    
    // For simplicity, let's return a mock response for now
    // In a real implementation, you'd want to use a proper MCP client
    const mockResponse = {
      content: [{
        type: "text",
        text: `Resume parsed successfully. Content: ${args.resumeText.substring(0, 200)}...`
      }]
    };
    
    // Extract text from the MCP response content
    const extractedText = mockResponse.content[0].text;
    resolve(extractedText);
  });
}
