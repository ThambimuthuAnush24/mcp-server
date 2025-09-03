import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { createInterface } from "readline";
import { exec } from "child_process";
import dotenv from "dotenv";

dotenv.config();

// Define a simple interface for the response
interface ToolResponse {
  content: Array<{
    type: string;
    text: string;
  }>;
  isError?: boolean;
}

async function main() {
  // Start the server in a separate process
  const serverProcess = exec("node dist/index.js");
  
  serverProcess.stderr?.on("data", (data: Buffer | string) => {
    console.log(`Server log: ${data}`);
  });

  // Setup MCP client
  const transport = new StdioClientTransport({
    command: "node",
    args: ["dist/index.js"]
  });

  const client = new Client({
    name: "test-client",
    version: "1.0.0"
  });

  try {
    await client.connect(transport);
    console.log("Connected to MCP server successfully.");

    // List available tools
    const toolsList = await client.listTools();
    console.log("Available tools:");
    toolsList.tools.forEach(tool => {
      console.log(`- ${tool.name}: ${tool.description}`);
    });

    // Setup readline for user input
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout
    });

    // Create a function to prompt for user input
    const question = (prompt: string): Promise<string> => {
      return new Promise((resolve) => {
        rl.question(prompt, resolve);
      });
    };

    // Main interaction loop
    while (true) {
      console.log("\nWhat would you like to do?");
      console.log("1. Parse a resume");
      console.log("2. Send an email");
      console.log("3. Query the resume");
      console.log("4. Exit");

      const choice = await question("Enter your choice (1-4): ");

      switch (choice) {
        case "1": {
          const resumeText = await question("Enter the resume text or path to a PDF file: ");
          let content = resumeText;

          // Check if it's a file path to a PDF
          if (resumeText.endsWith(".pdf")) {
            try {
              const fs = await import("fs");
              content = fs.readFileSync(resumeText, { encoding: "base64" });
            } catch (error) {
              console.log(`Error reading file: ${error instanceof Error ? error.message : "Unknown error"}`);
              continue;
            }
          }

          console.log("Parsing resume...");
          const result = await client.callTool({
            name: "parseResume",
            arguments: { resumeText: content }
          }) as ToolResponse;

          console.log(result.content[0].text);
          break;
        }

        case "2": {
          const to = await question("Enter recipient email: ");
          const subject = await question("Enter email subject: ");
          const body = await question("Enter email body: ");

          console.log("Sending email...");
          const result = await client.callTool({
            name: "sendEmail",
            arguments: { to, subject, body }
          }) as ToolResponse;

          console.log(result.content[0].text);
          break;
        }

        case "3": {
          const userQuestion = await question("What would you like to know about the resume? ");

          console.log("Querying resume...");
          const result = await client.callTool({
            name: "queryResume",
            arguments: { question: userQuestion }
          }) as ToolResponse;

          console.log(result.content[0].text);
          break;
        }

        case "4":
          console.log("Exiting...");
          rl.close();
          serverProcess.kill();
          process.exit(0);
          break;

        default:
          console.log("Invalid choice. Please try again.");
      }
    }
  } catch (error) {
    console.error("Error:", error);
    serverProcess.kill();
    process.exit(1);
  }
}

main();
