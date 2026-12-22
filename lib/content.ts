export const site = {
  name: "Abhijit Kadalli",
  role: "Research and development engineer, real-time BCI systems",
  title: "Abhijit Kadalli, Neuro AI / BCI engineer",
  location: "Bangalore, India",
  email: "abhijitkadalli14@gmail.com",
  github: "https://github.com/Abhijit-Kadalli",
  linkedin: "https://linkedin.com/in/abhijitkadalli",
  url: "https://abhijit-kadalli.github.io/cv/",
  summary:
    "I am a research and development engineer. I have spent 3 years building real-time BCI systems: live EEG acquisition, signal processing and artifact correction, multimodal sensor synchronization, and machine learning on noisy neural time series. At Fraunhofer I researched spiking neural networks for low-power biosignal classification.",
  availability:
    "I am open to Neuro AI and BCI consulting and contract work, remote full-time Neuro AI and EEG engineering roles, and global BCI and machine learning roles. I can relocate.",
} as const;

export const experience = [
  {
    title: "Researcher, Data and Computational Neuroscience",
    org: "Dognosis Private Limited",
    dates: "Jul. 2024 to Present",
    location: "Bangalore, India",
    bullets: [
      "I designed and deployed real-time signal processing pipelines for live canine EEG. The pipelines run bandpass filtering, artifact rejection, and temporal feature extraction of Hjorth parameters and sample entropy.",
      "I built a real-time artifact correction pipeline that removes transient sensor artifacts. The pipeline uses spatiotemporal embeddings from raw EEG sensors.",
      "I developed a real-time EEG cleaning procedure for our canine EEG data. The procedure is similar to GEDAI, the Generalized Eigenvalue De-Artifacting Instrument.",
      "I trained attention models for behavior-change detection. The models reached 90% recall. The models were deployed for a Singapore HatchX grant of USD 75k and a Singapore Government contract.",
      "I trained a JEPA model on a respiration dataset. The model follows the FERAL video-to-behavior framework. It reached 0.85 area under the curve on the internal dataset.",
      "I set up MLflow and GitLab CI. Every training run executed through GitLab runners. MLflow and GitLab CI tracked every model, metric, and code change.",
      "I built Network Time Protocol synchronization across multimodal streams: EEG, sniff triggers, olfactory stimulus events, and vision. The synchronization improved temporal alignment. It also improved the combination of behavioral and physiological data.",
      "I designed a report-generation pipeline. The pipeline combines canine sensor signals from infrared, vision, EEG, and respiration with patient electronic health records. It uses a Bayesian framework to produce risk scores. Quality control steps validate the data.",
      "I built a desktop EEG acquisition and live visualization tool. The tool has modular experimental paradigms, a streaming architecture, and backend storage APIs.",
    ],
    tags: ["EEG", "Artifact correction", "NTP sync", "Attention models", "JEPA", "MLflow"],
  },
  {
    title: "Spiking neural networks research",
    org: "Fraunhofer-Gesellschaft",
    dates: "Sep. 2023 to Apr. 2024",
    location: "Germany",
    bullets: [
      "I researched and implemented spiking neural networks for ECG classification on custom hardware. The networks are a low-power alternative to traditional neural networks.",
    ],
    tags: ["SNN", "ECG", "Low-power hardware"],
  },
] as const;

export const earlierExperience = [
  {
    title: "Freelance deep-learning consultant",
    dates: "Aug. 2023 to May 2024",
    detail:
      "I delivered methods for homography, image registration, image quality assessment, and anomaly detection for clients.",
  },
  {
    title: "Data Scientist Intern, Reliance Jio Infocomm",
    dates: "Dec. 2022 to Feb. 2023",
    detail: "I built YOLO models for video analytics object detection and classification.",
  },
] as const;

export const projects = [
  {
    name: "Alethia",
    href: "https://github.com/Abhijit-Kadalli/Alethia",
    language: "Swift",
    description:
      "Alethia captures ambient conversations and provides speak-to-type dictation on macOS. It runs on the local machine. It diarizes speakers and stores an on-device knowledge base.",
  },
  {
    name: "fastchat",
    href: "https://github.com/Abhijit-Kadalli/fastchat",
    language: "Rust",
    description:
      "fastchat is a native Rust terminal user interface for local AI backends: Ollama, LM Studio, and TabbyAPI. Users drive it from the keyboard.",
  },
  {
    name: "ntfy2lsl",
    href: "https://github.com/Abhijit-Kadalli/ntfy2lsl",
    language: "Rust",
    description:
      "ntfy2lsl subscribes to an ntfy.sh channel and forwards notifications as a Lab Streaming Layer stream.",
  },
  {
    name: "Neuromorphic classification for ECG",
    href: "https://github.com/Abhijit-Kadalli/Neuromorphic-Classification-For-ECG",
    language: "Python",
    description:
      "This repository holds notebooks for convolutional neural network and spiking neural network experiments on ECG classification.",
  },
  {
    name: "snn-grokking",
    href: "https://github.com/Abhijit-Kadalli/snn-grokking",
    language: "Python",
    description:
      "These experiments compare a multilayer perceptron and a spiking neural network on modular-addition grokking.",
  },
] as const;

export const skills = [
  {
    label: "Signal processing",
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
    label: "Machine learning",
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
  dates: "Jun. 2020 to May 2024",
  detail: "CGPA 8.21",
  location: "Cuncolim, Goa",
} as const;

export const recognition = {
  title: "Runner-up, Goa Police Hackathon",
  year: "2022",
  detail:
    "I built a facial-recognition web app with a Django, FastAPI, and MongoDB backend.",
} as const;

export const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
] as const;
