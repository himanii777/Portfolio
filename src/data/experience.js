// src/data/experience.js
// Grouped by organisation, like LinkedIn. One short line per role, nothing beyond the CV.

export const experience = [
  {
    id: "naamii",
    mark: "NAAMII",
    org: "NAAMII",
    orgFull: "Nepal Applied Mathematics and Informatics Institute for Research",
    place: "Nepal",
    roles: [
      {
        title: "Research Assistant, Medical AI Interpretability",
        when: "Sep 2026 to present",
        current: true,
        line: "Interpretability of deep learning models that estimate gestational age from obstetric ultrasound video.",
        tags: ["Interpretability", "Video models", "Medical AI"],
      },
    ],
  },
  {
    id: "sfu",
    mark: "SFU",
    org: "Simon Fraser University",
    place: "Canada",
    roles: [
      {
        title: "Research Collaborator, LLM Alignment and Interpretability",
        when: "Mar 2026 to Nov 2026",
        line: "A multilingual benchmark of matched contrast prompts built from real user and chatbot conversations, to find which situational pressures push models toward misaligned responses. I also evaluated frontier and open weight models across languages.",
        tags: ["LLM alignment", "Interpretability", "Multilingual evaluation"],
      },
    ],
  },
  {
    id: "k-ai",
    mark: "K-AI",
    org: "K-AI Lab",
    place: "Daejeon, Korea",
    roles: [
      {
        title: "Computer Vision Intern",
        when: "Jan 2026 to Feb 2026",
        line: "Monocular 3D reconstruction of indoor scenes with Depth Anything v3 and Gaussian Splatting, plus 3D object detection with YOLO.",
        tags: ["3D vision", "Gaussian Splatting", "YOLO"],
      },
    ],
  },
  {
    id: "kaist",
    mark: "KAIST",
    org: "KAIST",
    orgFull: "Korea Advanced Institute of Science and Technology",
    place: "Daejeon, Korea",
    roles: [
      {
        title: "ML Intern, Interactive Computing Lab",
        when: "Jul 2025 to Aug 2025",
        line: "Quantization and pruning of small language models (DeepSeek, Qwen) for on device inference.",
        tags: ["LLM compression", "Quantization", "On device"],
      },
      {
        title: "Undergraduate Researcher, Data Intelligence Lab",
        when: "Jan 2025 to Jun 2025",
        line: "Analysis of LoRA versus full fine-tuning, and Spectral LoRA for layer wise rank assignment.",
        tags: ["LoRA", "Fine-tuning", "Spectral analysis"],
      },
      {
        title: "Data Annotator, Multimodal AI Lab",
        when: "Dec 2022 to Mar 2023, Dec 2023 to Mar 2024",
        line: "Video script review and speaker annotation for multimodal datasets.",
      },
      {
        title: "English Camp TA, EFL Program",
        when: "Jan 2023 to Feb 2023",
      },
      {
        title: "Student Assistant, International Students and Scholar Services",
        when: "Dec 2022 to present",
      },
    ],
  },
  {
    id: "3dt",
    mark: "3DT",
    org: "3DT",
    place: "Daejeon, Korea",
    roles: [
      {
        title: "ML Intern",
        when: "Jun 2024 to Aug 2024",
        line: "GAN based motion deblurring and image dehazing for robotic vision.",
        tags: ["GANs", "Image restoration"],
      },
    ],
  },
];
