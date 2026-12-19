/**
 * Portfolio content. Edit project descriptions and URLs here.
 * Only publish material you are comfortable sharing publicly.
 * Links without URLs are hidden; add each project repo/demo link when ready.
 */
const PORTFOLIO = {
  name: "Samuel Zhao",
  initials: "SZ",
  role: "Computer Science Graduate Student",
  university: "M.S. Computer Science · City College of New York",
  introduction: "I build software across AI, backend systems, algorithms, and computer vision — from early prototypes to working applications.",
  aboutOne: "I'm pursuing a master's degree in Computer Science at the City College of New York. I enjoy turning practical problems into working software and understanding how systems behave behind the scenes.",
  aboutTwo: "My recent work includes a voice assistant, an LLM-routing gateway backed by MySQL, and algorithm visualizations. I also explore computer vision, language processing, and automation.",
  email: "zhaosam0209@gmail.com",
  github: "https://github.com/SamZ0209",
  linkedin: "https://www.linkedin.com/in/samzhao2893/",
  // Add a public, privacy-reviewed PDF to this folder before enabling this link.
  resume: "Samuel_Zhao_Resume.pdf",

  skills: [
    { heading: "Languages", items: ["Python", "Java", "C", "JavaScript", "SQL", "MATLAB", "HTML & CSS"] },
    { heading: "AI & development", items: ["React", "LiveKit", "LLM APIs", "MCP", "Computer Vision", "Selenium"] },
    { heading: "Tools & systems", items: ["Git & GitHub", "MySQL", "Xlib", "VS Code", "IntelliJ", "Testing"] }
  ],

  // The first three projects appear immediately. Other projects are in "More projects".
  projects: [
    {
      title: "VEDA — Voice AI Assistant",
      category: "ai", categoryLabel: "AI / APPLICATIONS", number: "01",
      featured: true, hero: true, art: "ai", status: "Ongoing project",
      summary: "A Python and React assistant that connects live voice conversations with LLMs, MCP tools, screen context, and memory.",
      details: [
        "Built voice and text interactions with LiveKit, Gemini, and OpenAI.",
        "Integrated an MCP server for external tools and Groq-hosted vision for screen analysis.",
        "Added speech recognition, speech synthesis, chat history, and persistent conversation memory."
      ],
      tech: ["Python", "React", "LiveKit", "Gemini", "OpenAI", "Groq", "MCP"],
      source: "https://github.com/SamZ0209/VEDA-Voice-AI-Assistant.git", demo: ""
    },
    {
      title: "Multi-LLM API Gateway",
      category: "ai", categoryLabel: "BACKEND / DATABASE", number: "02",
      featured: true, hero: false, art: "gateway", status: "Course project",
      summary: "A Python and MySQL gateway that routes LLM requests using cost, latency, and reliability metrics, with an interactive analytics dashboard.",
      details: [
        "Designed relational tables for prompt requests, model pricing, token usage, latency, and status codes.",
        "Implemented model ranking and routing based on performance and operational cost.",
        "Built a dashboard for prompt submission and request-metric visualizations; tested routing in demo mode."
      ],
      tech: ["Python", "MySQL", "LLM APIs", "Analytics"],
      source: "https://github.com/SamZ0209/Multi-LLM-API-Gateway.git", demo: ""
    },
    {
      title: "Bottleneck Shortest Path Visualizer",
      category: "algorithms", categoryLabel: "ALGORITHMS / DESKTOP", number: "03",
      featured: true, hero: false, art: "graph", status: "Course project",
      summary: "An interactive C/Xlib program that displays geometric points and finds a minimum-bottleneck path between selected endpoints.",
      details: [
        "Reads point coordinates from a text file and displays them in an X11 window.",
        "Lets users select the source and destination with mouse clicks.",
        "Computes and visualizes a minimum-bottleneck path in a weighted graph."
      ],
      tech: ["C", "Xlib", "Graph Algorithms"],
      source: "https://github.com/SamZ0209/Bottleneck-Path-Visualizer.git", demo: ""
    },
    {
      title: "Screen Change Detection",
      category: "ai", categoryLabel: "COMPUTER VISION", number: "04",
      featured: true, hero: false, art: "vision", status: "Computer vision experiment",
      summary: "A computer vision prototype for detecting differences between screen captures, developed as an experiment supporting VEDA.",
      details: [
        "Compared screenshots using frame differencing and thresholding.",
        "Evaluated detection results using precision, recall, and F1 score.",
        "Explored identifying meaningful visual changes on screen."
      ],
      tech: ["Computer Vision", "Frame Differencing", "Thresholding", "F1 Score"],
      source: "https://github.com/SamZ0209/Computer-Vision-Screen-Change-Detection.git", demo: ""
    },
    {
      title: "AssetOpsBench — Multi-Agent AI",
      category: "ai", categoryLabel: "MULTI-AGENT AI", number: "05",
      featured: false, hero: false, art: "agents", status: "Collaborative project",
      summary: "A collaborative Python multi-agent project involving simulator and critique agents, with scenario-based tests.",
      details: [
        "Worked with a team on a multi-agent system using simulator and critique agents.",
        "Implemented scenario tests and contributed to the system's development.",
        "Approximately one-quarter of the development was my contribution, as described in my résumé."
      ],
      tech: ["Python", "Multi-Agent Systems", "Scenario Testing"],
      source: "", demo: ""
    },
    {
      title: "Auto-Login Bot",
      category: "automation", categoryLabel: "BROWSER AUTOMATION", number: "06",
      featured: false, hero: false, art: "terminal", status: "Personal project",
      summary: "A Python browser automation script that uses Selenium to interact with login forms and handle timing reliably.",
      details: [
        "Automated browser login forms using Selenium WebDriver.",
        "Used site-specific selectors to identify form elements.",
        "Used explicit waits to synchronize interactions with page loading."
      ],
      tech: ["Python", "Selenium WebDriver", "Automation"],
      source: "https://github.com/SamZ0209/auto_login_bot.git", demo: ""
    },
    {
      title: "AWK to Java Translator",
      category: "systems", categoryLabel: "LANGUAGE PROCESSING", number: "07",
      featured: false, hero: false, art: "compiler", status: "Course project",
      summary: "A Java implementation of language-processing components for AWK-style programs, including a lexer, parser, interpreter, and tests.",
      details: [
        "Built a lexer to tokenize AWK-style source programs.",
        "Implemented parsing and interpretation in Java.",
        "Added unit tests to validate behavior."
      ],
      tech: ["Java", "Lexer", "Parser", "Unit Tests"],
      source: "", demo: ""
    },
    {
      title: "CPU Simulator",
      category: "systems", categoryLabel: "COMPUTER ARCHITECTURE", number: "08",
      featured: false, hero: false, art: "cpu", status: "Course project",
      summary: "A Java CPU simulator modeling a 32-bit ALU, memory, and instruction parsing, supported by unit tests.",
      details: [
        "Implemented a simulated 32-bit arithmetic logic unit.",
        "Modeled memory and instruction parsing.",
        "Developed unit tests for core functionality."
      ],
      tech: ["Java", "CPU Architecture", "ALU", "Unit Tests"],
      source: "", demo: ""
    },
    {
      title: "Weather Web App",
      category: "web", categoryLabel: "WEB DEVELOPMENT", number: "09",
      featured: false, hero: false, art: "weather", status: "Earlier project",
      summary: "A frontend weather application included in my original portfolio, focused on an interactive interface and JavaScript functionality.",
      details: [
        "Developed a web user interface with HTML, CSS, and JavaScript.",
        "Separated page structure and client-side interactions.",
        "Retained from the original portfolio; this project is not listed on the latest résumé."
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      source: "https://github.com/SamZ0209/Weather-App.git", demo: ""
    }
  ]
};
