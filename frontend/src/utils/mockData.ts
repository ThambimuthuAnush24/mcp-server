// This file provides mock data for GitHub Pages deployment
// where we can't run a real backend server

export const mockResumeParser = (resumeText: string) => {
  return {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "123-456-7890",
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        institution: "Example University",
        year: "2018-2022"
      }
    ],
    experience: [
      {
        role: "Software Developer",
        company: "Tech Solutions Inc.",
        duration: "2022-Present",
        responsibilities: [
          "Developed web applications using React and Node.js",
          "Collaborated with cross-functional teams to deliver high-quality products"
        ]
      }
    ],
    skills: ["JavaScript", "React", "Node.js", "TypeScript", "HTML/CSS"]
  };
};

export const mockEmailSender = (to: string, subject: string, message: string) => {
  return {
    success: true,
    messageId: "mock-" + Math.random().toString(36).substring(2, 15),
    sentTo: to
  };
};

export const mockChatCompletion = (message: string) => {
  const responses = [
    "I'd be happy to help you with your resume. What specific areas would you like to improve?",
    "Your resume looks great! I might suggest highlighting your technical skills more prominently.",
    "For your work experience, consider using more action verbs to describe your achievements.",
    "Make sure your most relevant experience is at the top of your resume for maximum impact.",
    "Including a brief summary or objective statement could help frame your professional goals.",
  ];
  
  return {
    response: responses[Math.floor(Math.random() * responses.length)],
    timestamp: new Date().toISOString()
  };
};
