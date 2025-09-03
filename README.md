# MCP Resume & Email Server

This is a Model Context Protocol (MCP) server that provides the following features:

1. **Resume Parsing**: Parse and extract information from your resume to answer questions about your professional experience.
2. **Email Notifications**: Send email notifications with customizable recipient, subject, and body.
3. **Next.js Frontend (Optional)**: A simple Next.js frontend for interacting with the MCP server.

## Project Structure

```
mcp-server/
├── src/
│   ├── index.ts           # Main MCP server implementation
│   ├── localClient.ts     # Test client for local development
│   ├── services/
│   │   ├── emailService.ts # Email service implementation
│   │   └── resumeService.ts # Resume parsing service
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── app/           # Next.js app directory
│   │   │   ├── api/       # API routes
│   │   │   ├── layout.tsx # Main layout
│   │   │   └── page.tsx   # Main page
│   │   ├── components/    # React components
│   │   └── utils/         # Utility functions
├── .vscode/
│   └── mcp.json           # VS Code MCP integration
├── .env                   # Environment variables (not committed)
├── package.json           # Project dependencies
└── tsconfig.json          # TypeScript configuration
```

## Prerequisites

- Node.js v18 or higher
- npm or yarn

## Setup Instructions

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with the following content:

   ```
   # Email configuration
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password

   # Server configuration
   PORT=3000
   ```

   Note: For Gmail, you'll need to use an "App Password" rather than your regular password.
   Follow these steps to create one:

   - Go to your Google Account > Security
   - Enable 2-Step Verification if not already enabled
   - Go to "App passwords" and create a new app password
   - Use this password in the EMAIL_PASS field

4. Build the project:

   ```bash
   npm run build
   ```

5. Start the server:
   ```bash
   npm start
   ```

## Usage

The server exposes MCP tools that can be used by any MCP client, such as VS Code with GitHub Copilot or Claude Desktop.

### Using with Claude Desktop

1. Open Claude Desktop
2. Open settings and navigate to "MCP Servers"
3. Add a new server with the following configuration:
   - Name: Resume & Email Server
   - Type: stdio
   - Command: node
   - Arguments: [absolute path to your dist/index.js]

### Using with VS Code

1. Create a `.vscode/mcp.json` file with the following content:

   ```json
   {
     "servers": {
       "resume-email-server": {
         "type": "stdio",
         "command": "node",
         "args": ["${workspaceFolder}/dist/index.js"]
       }
     }
   }
   ```

2. Use GitHub Copilot in VS Code to interact with the server

## Tools Provided

### MCP Tools

1. **parseResume**

   - Parses a resume from text or PDF
   - Parameters:
     - `text` (optional): Plain text resume content
     - `fileContent` (optional): Base64-encoded PDF content
     - `fileName` (optional): Name of the PDF file

2. **queryResume**

   - Queries parsed resume data
   - Parameters:
     - `query`: The question to ask about the resume
     - `context` (optional): Previous conversation history

3. **sendEmail**
   - Sends an email
   - Parameters:
     - `to`: Recipient email address
     - `subject`: Email subject
     - `body`: Email content

## Frontend (Optional)

To start the Next.js frontend:

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

### Frontend Features

1. **Resume Parser Interface**

   - Upload PDF files or paste text
   - View parsed resume data

2. **Email Sender**

   - Send emails with recipient, subject, and body
   - Status feedback

3. **Chat Interface**
   - Chat about resume content
   - Query parsed resume information

### HTTP API (Frontend)

1. **POST /api/parseResume**

   - Uploads and parses a resume
   - Request: FormData with 'file' (PDF) or 'text' field

2. **POST /api/sendEmail**

   - Sends an email
   - Request: JSON with 'to', 'subject', and 'body' fields

3. **POST /api/chat**
   - Queries the resume
   - Request: JSON with 'message' and optional 'history' fields

## Development

### Local Testing

The backend includes a local client for testing MCP tools:

```bash
npm run test:local
```

### Debugging

For debugging the MCP server:

1. Run in development mode:

   ```bash
   npm run dev
   ```

2. Check the console logs for any errors.

3. For frontend debugging, use the browser's developer tools.

## Environment Variables

### Backend

- `EMAIL_SERVICE`: Email service provider (e.g., 'gmail')
- `EMAIL_USER`: Email username or address
- `EMAIL_PASS`: Email password or app password
- `PORT`: Server port (default: 3000)

### Frontend

- `NEXT_PUBLIC_API_URL`: Base URL for API requests (defaults to relative paths)

## License

MIT

```bash
npm run dev
```

4. Open your browser to http://localhost:3000

## License

MIT
