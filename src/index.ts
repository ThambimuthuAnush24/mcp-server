import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import dotenv from "dotenv";
import { sendEmail } from "./services/emailService.js";
import { parseResume, queryResume, getResumeContent } from "./services/resumeService.js";

// Load environment variables
dotenv.config();

// Create an MCP server
const server = new McpServer({
  name: "resume-email-server",
  version: "1.0.0"
});

// Register the resume parsing tool
server.registerTool(
  "parseResume",
  {
    title: "Parse Resume",
    description: "Parse a resume file to extract information",
    inputSchema: {
      resumeText: z.string().describe("The text content of the resume or a base64 encoded PDF")
    }
  },
  async ({ resumeText }: { resumeText: string }) => {
    try {
      const result = await parseResume(resumeText);
      return {
        content: [{ 
          type: "text", 
          text: `Resume parsed successfully. ${result.numPages ? 'Pages: ' + result.numPages : ''}\n\nParsed content:\n${result.text}`
        }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error parsing resume: ${error instanceof Error ? error.message : 'Unknown error'}` }],
        isError: true
      };
    }
  }
);

// Register the email sending tool
server.registerTool(
  "sendEmail",
  {
    title: "Send Email",
    description: "Send an email notification with customizable recipient, subject, and body",
    inputSchema: {
      to: z.string().email().describe("Recipient email address"),
      subject: z.string().describe("Email subject"),
      body: z.string().describe("Email body content")
    }
  },
  async ({ to, subject, body }: { to: string, subject: string, body: string }) => {
    try {
      await sendEmail(to, subject, body);
      return {
        content: [{ type: "text", text: `Email sent successfully to ${to}` }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error sending email: ${error instanceof Error ? error.message : 'Unknown error'}` }],
        isError: true
      };
    }
  }
);

// Register a tool to query the resume content
server.registerTool(
  "queryResume",
  {
    title: "Query Resume",
    description: "Ask a question about the resume content",
    inputSchema: {
      question: z.string().describe("The question to ask about the resume"),
    }
  },
  async ({ question }: { question: string }) => {
    try {
      const resumeContent = getResumeContent();
      if (!resumeContent) {
        return {
          content: [{ type: "text", text: "No resume has been parsed yet. Please use the parseResume tool first." }],
          isError: true
        };
      }

      const answer = await queryResume(question, resumeContent);
      return {
        content: [{ type: "text", text: answer }]
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error querying resume: ${error instanceof Error ? error.message : 'Unknown error'}` }],
        isError: true
      };
    }
  }
);

// Start the server with stdio transport
async function main() {
  try {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("MCP server started. Listening for messages...");
  } catch (error) {
    console.error("Failed to start MCP server:", error);
    process.exit(1);
  }
}

main();
