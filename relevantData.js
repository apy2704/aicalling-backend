export function extractRelevantData(userMessage, portfolioData) {
  const msg = userMessage.toLowerCase();

  // ==============================
  // HIGH PRIORITY: PROJECT SETUP
  // ==============================
  if (
    msg.includes("how can i make") ||
    msg.includes("for myself") ||
    msg.includes("same project") ||
    msg.includes("use this project") ||
    msg.includes("run locally") ||
    msg.includes("clone") ||
    msg.includes("setup") ||
    msg.includes("install") ||
    msg.includes("start project") ||
    msg.includes("make this")
  ) {
    return {
      setup: {
        title: "How to run this project for yourself",
        steps: [
          "Step 1: Open the sidebar and follow my GitHub profile.",
          "Step 2: Clone both repositories: ai-calling-frontend and ai-calling-backend.",
          "Step 3: Open each folder in VS Code and run `npm install` to install dependencies.",
          "Step 4: Edit `portfolio.json` and replace my portfolio data with your own.",
          "Step 5: Start backend using `npm start` and frontend using `npm run dev`."
        ],
        note: "After completing these steps, your own AI portfolio system will be running locally."
      }
    };
  }

  // ==============================
  // NORMAL PORTFOLIO EXTRACTION
  // ==============================

  const relevant = {};
  const addedSections = new Set();

  const keywordToSectionMap = {
    // Projects (plural only to avoid collision)
    projects: "projects",
    apps: "projects",
    applications: "projects",

    // Skills
    skills: "skills",
    tech: "skills",
    frontend: "skills",
    backend: "skills",
    database: "skills",
    stack: "skills",

    // Experience
    experience: "experience",
    internship: "experience",
    intern: "experience",
    company: "experience",

    // Education
    education: "education",
    college: "education",
    school: "education",
    degree: "education",

    // Achievements
    achievements: "achievements",
    marks: "achievements",
    score: "achievements",
    board: "achievements",

    // Interests
    interests: "interests",
    hobbies: "interests",
    passion: "interests",

    // Contact
    contact: "contact",
    email: "contact",
    phone: "contact",
    linkedin: "contact",
    github: "contact",

    // Bio
    bio: "bio",
    about: "bio",
    introduce: "bio",
    summary: "bio",
    who: "bio",
    name: "bio",
    role: "bio",
    age: "bio"
  };

  for (const keyword in keywordToSectionMap) {
    if (msg.includes(keyword)) {
      const section = keywordToSectionMap[keyword];

      if (!addedSections.has(section)) {
        addedSections.add(section);

        switch (section) {
          case "bio":
            relevant.bio = portfolioData?.bio;
            break;

          case "skills":
            relevant.skills = portfolioData?.skills;
            break;

          case "projects":
            relevant.projects = portfolioData?.projects;
            break;

          case "experience":
            relevant.experience = portfolioData?.experience;
            break;

          case "education":
            relevant.education = portfolioData?.education;
            break;

          case "achievements":
            relevant.achievements = portfolioData?.achievements;
            break;

          case "interests":
            relevant.interests = portfolioData?.interests;
            break;

          case "contact":
            relevant.contact = portfolioData?.contact;
            break;
        }
      }
    }
  }

  // ==============================
  // DEFAULT FALLBACK
  // ==============================

  if (Object.keys(relevant).length === 0) {
    relevant.bio = {
      name: portfolioData?.bio?.name,
      role: portfolioData?.bio?.role
    };
  }

  return relevant;
}
