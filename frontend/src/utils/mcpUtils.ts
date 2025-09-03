import { spawn, type ChildProcess } from 'child_process';
import { join } from 'path';

// Helper function to communicate with the MCP server
export async function callMcpServer(data: any): Promise<any> {
  return new Promise((resolve, reject) => {
    // Path to the MCP server script - adjust based on your setup
    const mcpScriptPath = join(process.cwd(), '..', 'src', 'localClient.js');
    
    // Spawn a child process to run the MCP client
    const mcpProcess: ChildProcess = spawn('node', [mcpScriptPath], {
      stdio: ['pipe', 'pipe', 'pipe']
    });
    
    let outputData = '';
    let errorData = '';

    // Collect stdout data
    mcpProcess.stdout?.on('data', (chunk: Buffer) => {
      outputData += chunk.toString();
    });

    // Collect stderr data
    mcpProcess.stderr?.on('data', (chunk: Buffer) => {
      errorData += chunk.toString();
    });

    // Handle process completion
    mcpProcess.on('close', (code: number) => {
      if (code !== 0) {
        reject(new Error(`MCP server error: ${errorData || 'Unknown error'}`));
      } else {
        try {
          // Try to parse the output as JSON
          const jsonResponse = JSON.parse(outputData);
          resolve(jsonResponse);
        } catch (e) {
          // If parsing fails, return the raw output
          resolve({ rawOutput: outputData });
        }
      }
    });

    // Send the request to the MCP server
    if (mcpProcess.stdin) {
      mcpProcess.stdin.write(JSON.stringify(data) + '\n');
      mcpProcess.stdin.end();
    } else {
      reject(new Error("Cannot write to stdin: stdin is null"));
    }
  });
}
