export type Status = "live" | "in-development" | "upcoming";

export const site = {
  name: "Thrinath Polanki",
  role: "AI & ML Student, Founder of Trimitha",
  tagline: "Building Intelligence. Creating Impact.",
  availability:
    "Open to internships, AI/ML opportunities, collaborative projects, and meaningful connections that turn innovative ideas into real-world impact.",
  email: "polankithrinath@gmail.com",
  phone: "9100722312",
  replyTime: "Thrinath answers within two days.",
  intro:
    "I'm an AI & Machine Learning enthusiast and technology creator passionate about building intelligent solutions that solve real-world problems, and the Founder of Trimitha.",
  bio: [
    "I'm a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at Vasireddy Venkatadri Institute of Technology (VVIT), passionate about transforming ideas into meaningful solutions.",
    "My interests span AI, Machine Learning, Generative AI, full-stack development and emerging technologies. I enjoy building practical applications that address real-world challenges.",
    "As the Founder of Trimitha, I believe in bringing people and ideas together through Trust, Thought and Technology.",
  ],
  quote: "I don't just build projects; I build solutions with purpose.",
  education: [
    { title: "B.Tech, Computer Science and Engineering (AI & ML)", place: "Vasireddy Venkatadri Institute of Technology", when: "2024 - Present", score: "CGPA 8.23" },
    { title: "Intermediate", place: "Deepthi Junior College", when: "2022 - 2024", score: "954/1000" },
    { title: "Secondary School", place: "Sri Chakra High School", when: "2021 - 2022", score: "534/600" },
  ],
  interests: ["AI/ML research", "Emerging technologies", "Music", "Entrepreneurship"],
  todo: [
    { text: "Launch the Trimitha platform (8 Jan 2026)", done: true },
    { text: "Finish three internships (May-Jul 2026)", done: true },
    { text: "Move the internship projects to the cloud", done: false },
    { text: "Build and launch MediVox", done: false },
    { text: "Add new products to Trimitha", done: false },
    { text: "Get an AI/ML internship", done: false },
  ],
  links: {
    linkedin: "https://linkedin.com/in/thrinathpolanki",
    github: "https://github.com/thrinathpolanki",
    instagram: "https://instagram.com/thrinath.polanki",
    x: "https://x.com/thrinathpolanki",
    blog: "https://trimitha.co.in/founder/blog.html",
    kaggle: "https://www.kaggle.com/polankithrinath",
    leetcode: "https://leetcode.com/u/thrinathpolanki/",
    hackerrank: "https://www.hackerrank.com/profile/polankithrinath",
  },
  projects: [
    { id: "network", title: "Network Congestion Prediction", builtAt: "Personal project", category: "Machine learning", summary: "Predicts mobile network congestion 30 minutes ahead and raises risk-based alerts.", stats: ["92.7% congestion recall", "~75 min median lead time", "Simulated telecom data"], repo: "https://github.com/thrinathpolanki/ml-network-congestion-prediction" },
    { id: "defect", title: "Visual Defect Detection", builtAt: "InternsForge", category: "Computer vision", summary: "Manufacturing quality inspection with MobileNetV2, Grad-CAM and an anomaly safety net.", stats: ["Two-phase transfer learning", "Grad-CAM explainability", "FastAPI + Streamlit"], repo: "https://github.com/thrinathpolanki/defect-detection" },
    { id: "resume", title: "Resume Screening AI", builtAt: "InternsForge", category: "NLP", summary: "Ranks resumes against job descriptions with semantic similarity and explainable scores.", stats: ["Sentence-Transformers", "Cosine-similarity ranking", "Explainable scoring"], repo: "https://github.com/thrinathpolanki/resume_screening_ai" },
    { id: "chatbot", title: "Hybrid Support Chatbot", builtAt: "InternsForge", category: "NLP + GenAI", summary: "Intent classifier with a FLAN-T5 generative fallback for unseen questions.", stats: ["Logistic Regression intents", "FLAN-T5 fallback", "FastAPI + Streamlit"], repo: "https://github.com/thrinathpolanki/customer_support_chatbot" },
    { id: "rxplain", title: "Rxplain", builtAt: "Trimitha", category: "Health tech", summary: "Turns prescriptions and medical reports into plain-language explanations.", stats: ["Live", "Multilingual", "Accessibility support"], repo: "https://github.com/thrinathpolanki/Rxplain", live: "https://rxplain.vercel.app/" },
    { id: "fraud", title: "AP Welfare Fraud Detection", builtAt: "APSSDC", category: "Machine learning", summary: "Random Forest model and Flask dashboard for flagging potentially fraudulent welfare claims.", stats: ["Random Forest", "Flask dashboard", "EDA + evaluation"] },
  ] as { id: string; title: string; builtAt: string; category: string; summary: string; stats: string[]; repo?: string; live?: string }[],
  alsoBuilt: [
    { title: "MediVox", note: "Android medicine-recognition app, in development" },
    { title: "NavaCareer GPT", note: "GPT-powered career guidance web app" },
  ],
  trimitha: {
    tagline: "Trust, Thought and Technology",
    site: "https://trimitha.co.in",
    mission: "To build meaningful, accessible and trustworthy technology solutions that solve real-world problems through thoughtful innovation.",
    vision: "A technology-driven ecosystem that makes intelligent solutions accessible, useful and impactful for individuals and communities.",
    quote: "Trust in Every Step. Thought in Every Idea. Technology in Every Creation.",
    products: [
      { name: "Rxplain", note: "Prescription and report simplification", status: "live", url: "https://rxplain.vercel.app/" },
      { name: "MediVox", note: "Medicine identification and reminders", status: "in-development" },
      { name: "NavaCareer GPT", note: "Career guidance" },
      { name: "Costique", note: "Outfit matching" },
    ] as { name: string; note: string; status?: Status; url?: string }[],
    milestones: [
      { date: "26 Jun 2025", title: "Trimitha ideology established" },
      { date: "8 Jan 2026", title: "Platform officially launched" },
      { date: "17 Jan 2026", title: "Domain trimitha.co.in acquired" },
      { date: "", title: "TRIMITHA Anthem lyric video" },
    ],
    socials: {
      Website: "https://trimitha.co.in",
      Instagram: "https://www.instagram.com/trimitha.co/",
      LinkedIn: "https://www.linkedin.com/company/trimitha",
      YouTube: "https://www.youtube.com/@trimithathecompany",
    } as Record<string, string>,
  },
};
