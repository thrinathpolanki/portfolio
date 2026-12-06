export const cats = [
  { id: "ml", label: "AI & ML", color: "#8f5bff", note: "Prediction, vision and anomaly detection" },
  { id: "nlp", label: "NLP & GenAI", color: "#ff6a2b", note: "Embeddings, chatbots and GPT apps" },
  { id: "health", label: "Health tech", color: "#ff4f9a", note: "Making medicine information clear" },
];
export const projectCat: Record<string, string> = { network: "ml", defect: "ml", fraud: "ml", resume: "nlp", chatbot: "nlp", rxplain: "health" };
export const cardColors = ["#8f5bff", "#ff6a2b", "#ff4f9a", "#ffd23f", "#8f5bff", "#ff6a2b"];

export const pills = [
  { t: "Python", l: "Strong", c: "#1a8cf0" }, { t: "Prompt Engineering", l: "Strong", c: "#1a8cf0" },
  { t: "HTML & CSS", l: "Strong", c: "#1a8cf0" }, { t: "React", l: "Comfortable", c: "#ff6a2b" },
  { t: "scikit-learn", l: "Comfortable", c: "#ff6a2b" }, { t: "Node.js", l: "Comfortable", c: "#ff6a2b" },
  { t: "PyTorch", l: "Learning", c: "#8f5bff" }, { t: "RAG", l: "Learning", c: "#8f5bff" },
];
export const tools = [
  { s: "Py", n: "Python", c: "#3776ab" }, { s: "JS", n: "JavaScript", c: "#d4a017" }, { s: "Re", n: "React", c: "#0e7490" },
  { s: "Tw", n: "Tailwind CSS", c: "#0ea5b7" }, { s: "Fb", n: "Firebase", c: "#e8730c" }, { s: "Fl", n: "Flask", c: "#444" },
  { s: "Fa", n: "FastAPI", c: "#059669" }, { s: "Gi", n: "Git", c: "#d9480f" },
];

export const services = [
  { t: "Machine learning", d: "Python, scikit-learn and XGBoost models, evaluated honestly.", c: "#ff4f9a", ink: false },
  { t: "Generative AI & LLMs", d: "Prompt engineering and apps on Gemini and OpenAI APIs; exploring RAG and agents.", c: "#ffffff", ink: true },
  { t: "Computer vision", d: "CNNs, transfer learning and explainable predictions with Grad-CAM.", c: "#ffd23f", ink: true },
  { t: "Full-stack web", d: "React, Tailwind, Node, Flask, FastAPI and Firebase.", c: "#8f5bff", ink: false },
  { t: "Automation", d: "Google Apps Script and API integrations that remove manual work.", c: "#ffffff", ink: true },
  { t: "Product & ideation", d: "Shaping products under Trimitha, from idea to launch.", c: "#ff6a2b", ink: false },
];

export type JIcon = "idea" | "launch" | "globe" | "work" | "lead" | "music";
export const journey: { n: string; title: string; date: string; text: string; icon: JIcon }[] = [
  { n: "1. idea", title: "The idea", date: "26 Jun 2025", text: "Trimitha's ideology is established: Trust, Thought and Technology.", icon: "idea" },
  { n: "2. launch", title: "Launch", date: "8 Jan 2026", text: "The Trimitha platform launches officially.", icon: "launch" },
  { n: "3. domain", title: "A home", date: "17 Jan 2026", text: "trimitha.co.in becomes its address.", icon: "globe" },
  { n: "4. intern", title: "Internships", date: "May-Jul 2026", text: "Three remote internships: AI, machine learning and web development.", icon: "work" },
  { n: "5. lead", title: "Community", date: "Oct 2026", text: "Becomes an Active Tribe Ambassador at Student Tribe.", icon: "lead" },
  { n: "6. anthem", title: "The anthem", date: "", text: "A TRIMITHA anthem lyric video in Sanskrit, Telugu and English.", icon: "music" },
];

export const awards: { name: string; role: string; text: string; links?: [string, string][] }[] = [
  { name: "InternsForge", role: "AI Intern, May-Jul 2026", text: "Certificate of Appreciation for exceptional performance during the AI internship.",
    links: [["verify", "https://script.google.com/macros/s/AKfycbweS1i3ZzqILuAyA74gm-4gcpk4EllVmpR7f72tMax_VlcU0CDaGn9OAQC7-61MOBYh/exec?cid=IF-AC-0497&v=1786781381340"]] },
  { name: "Amit Solution Hub", role: "Web Developer, May-Jun 2026", text: "Appreciation certificate and internship completion for the web development internship.",
    links: [["verify", "https://www.amitsolutionhub.com/verify/QR-RW5B9VLY"]] },
  { name: "VVITU contests", role: "HackerRank Campus Crew and PromptWars, 2026", text: "Top 10 in PromptWars, Top 1 in the HackerRank orientation quiz, and appointed Vice-Captain of the HackerRank Campus Crew as Best Performer." },
  { name: "Courses", role: "Columbia and Microsoft", text: "Prompt Engineering & Programming with OpenAI (Columbia University) and Foundations of Coding Full-Stack (Microsoft, on Coursera).",
    links: [["Columbia badge", "https://badges.plus.columbia.edu/442acd70-d201-431a-bad9-7f0bf1aff95d"], ["Coursera", "https://www.coursera.org/account/accomplishments/verify/F3U3D8XOLP75"]] },
];

export const eduNotes = [
  "CGPA 8.23. Coursework includes Data Structures & Algorithms, Databases, Operating Systems, Machine Learning, Deep Learning and NLP.",
  "Scored 954/1000 in Class XII (95.4%).",
  "Scored 534/600 in Class X (89%).",
];
