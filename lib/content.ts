export const site = {
  name: "Abhijit Kadalli",
  role: "R&D engineer — real-time BCI systems",
  location: "Bangalore, India",
  email: "abhijitkadalli14@gmail.com",
  github: "https://github.com/Abhijit-Kadalli",
  linkedin: "https://linkedin.com/in/abhijitkadalli",
  url: "https://abhijit-kadalli.github.io/cv/",
  summary:
    "R&D engineer with 3 years building real-time BCI systems: live EEG acquisition, signal processing and artifact correction, multimodal sensor synchronization, and machine learning on noisy neural time-series. Previously researched spiking neural networks for low-power biosignal classification at Fraunhofer.",
  availability:
    "Open to Neuro AI / BCI consulting and contract work, remote full-time Neuro AI and EEG engineering roles, and global BCI / ML roles, including relocation.",
} as const;

export const experience = [
  {
    title: "Researcher, Data and Computational Neuroscience",
    org: "Dognosis Private Limited",
    dates: "Jul. 2024 – Present",
    location: "Bangalore, India",
    bullets: [
      "Designed and deployed real-time signal processing pipelines for live canine EEG: bandpass filtering, artifact rejection, and temporal feature extraction (Hjorth parameters, sample entropy).",
      "Built a real-time artifact correction pipeline removing transient sensor artifacts using spatiotemporal embeddings from raw EEG sensors.",
      "Developed a real-time EEG cleaning procedure similar to GEDAI (Generalized Eigenvalue De-Artifacting Instrument) for our canine EEG data.",
      "Trained attention models for behavior-change detection with 90% recall; deployed for a Singapore HatchX grant (USD 75k) and a Singapore Government contract.",
      "Trained a JEPA model inspired by the FERAL video-to-behavior framework on a respiration dataset, reaching 0.85 AUC on the internal dataset.",
      "Set up MLflow and GitLab CI so every training run executed through GitLab runners, with every model, metric, and code change tracked.",
      "Engineered NTP-based synchronization across multimodal streams (EEG, sniff triggers, olfactory stimulus events, vision), improving temporal alignment and fusion of behavioral and physiological data.",
      "Designed a report-generation pipeline fusing canine sensor signals (IR, vision, EEG, respiration) with patient electronic health records in a Bayesian framework to produce risk scores, with QC steps for data validation.",
      "Built a desktop EEG acquisition and live-visualization tool with modular experimental paradigms, streaming architecture, and backend storage APIs.",
    ],
    tags: ["EEG", "Artifact correction", "NTP sync", "Attention models", "JEPA", "MLflow"],
  },
  {
    title: "Spiking Neural Networks Research",
    org: "Fraunhofer-Gesellschaft",
    dates: "Sep. 2023 – Apr. 2024",
    location: "Germany",
    bullets: [
      "Researched and implemented spiking neural networks as a low-power alternative to traditional neural networks for ECG classification on custom hardware.",
    ],
    tags: ["SNN", "ECG", "Low-power hardware"],
  },
] as const;

export const earlierExperience = [
  {
    title: "Freelance deep-learning consultant",
    dates: "Aug. 2023 – May 2024",
    detail:
      "Homography, image registration, image quality assessment, and anomaly detection methods for various clients.",
  },
  {
    title: "Data Scientist Intern, Reliance Jio Infocomm",
    dates: "Dec. 2022 – Feb. 2023",
    detail: "Video analytics with YOLO for object detection and classification.",
  },
] as const;

export const projects = [
  {
    name: "Alethia",
    href: "https://github.com/Abhijit-Kadalli/Alethia",
    language: "Swift",
    description:
      "Fully local macOS ambient conversation capture and speak-to-type dictation with speaker diarization and an on-device knowledge base.",
  },
  {
    name: "fastchat",
    href: "https://github.com/Abhijit-Kadalli/fastchat",
    language: "Rust",
    description:
      "Keyboard-centric native Rust terminal UI for local AI backends (Ollama, LM Studio, TabbyAPI).",
  },
  {
    name: "ntfy2lsl",
    href: "https://github.com/Abhijit-Kadalli/ntfy2lsl",
    language: "Rust",
    description:
      "Lab Streaming Layer integration tool that subscribes to an ntfy.sh channel and forwards notifications as an LSL stream.",
  },
  {
    name: "Neuromorphic Classification for ECG",
    href: "https://github.com/Abhijit-Kadalli/Neuromorphic-Classification-For-ECG",
    language: "Python",
    description:
      "Notebooks for CNN and spiking neural network experiments on ECG classification.",
  },
  {
    name: "snn-grokking",
    href: "https://github.com/Abhijit-Kadalli/snn-grokking",
    language: "Python",
    description:
      "Spiking neural network experiments comparing an MLP and an SNN on modular-addition grokking.",
  },
] as const;

export const skills = [
  {
    label: "Signal Processing",
    items: [
      "EEG processing",
      "Artifact correction",
      "Multimodal synchronization",
      "Real-time systems",
      "Feature engineering",
      "Time-series modeling",
    ],
  },
  {
    label: "Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "snnTorch",
      "Attention models",
      "Bayesian methods",
      "MLflow",
    ],
  },
  {
    label: "Languages",
    items: ["Python", "C/C++", "JavaScript/TypeScript"],
  },
  {
    label: "Tools",
    items: [
      "Git/GitHub",
      "GitLab CI",
      "Docker",
      "FastAPI",
      "Django",
      "MongoDB",
      "NumPy",
      "Matplotlib",
      "React-TSX",
    ],
  },
] as const;

export const education = {
  school: "National Institute of Technology, Goa",
  credential: "B.Tech. in Electrical and Electronics",
  dates: "Jun. 2020 – May 2024",
  detail: "CGPA 8.21",
  location: "Cuncolim, Goa",
} as const;

export const recognition = {
  title: "Runner-up, Goa Police Hackathon",
  year: "2022",
  detail:
    "Facial-recognition web app with Django/FastAPI/MongoDB backend.",
} as const;

export const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
] as const;
