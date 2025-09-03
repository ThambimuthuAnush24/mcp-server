# MCP Server Frontend

This is a Next.js frontend for interacting with the MCP (Model Context Protocol) server. It provides a user interface for:

1. **Resume Parsing** - Upload and parse resumes (PDF or text)
2. **Email Sending** - Send emails through the MCP server
3. **Chat Interface** - Ask questions about the parsed resume

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MCP server running (backend)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file with the following content:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

3. Start the development server:

```bash
npm run dev
```

## Features

### Resume Parser

- Upload PDF resumes or input text directly
- Parses resume content via the MCP server
- Displays parsed resume data

### Email Sender

- Send emails with recipient, subject, and body
- Uses the MCP server's email functionality
- Provides feedback on email sending status

### Chat Interface

- Ask questions about your parsed resume
- Chat with the MCP server to get information
- Full conversation history is maintained

## Architecture

- **Frontend**: Next.js with React and TypeScript
- **Styling**: TailwindCSS for responsive design
- **API Routes**: Next.js API routes for communicating with the MCP server
- **State Management**: React hooks for local state management

## API Routes

- `/api/parseResume` - For uploading and parsing resumes
- `/api/sendEmail` - For sending emails
- `/api/chat` - For chatting about the resume

## Development

### Folder Structure

```
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/
│   │   │   ├── parseResume/
│   │   │   └── sendEmail/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ChatInterface.tsx
│   │   ├── EmailSender.tsx
│   │   └── ResumeParser.tsx
│   └── styles/
└── package.json
```

### Adding New Features

To add new features:

1. Create any new components in the `src/components` directory
2. Add API routes in the `src/app/api` directory if needed
3. Update the main page in `src/app/page.tsx` to include the new components

## License

MIT
