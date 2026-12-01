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
        type: "Research",
        when: "Sep 2026 to present",
        current: true,
        line: "Interpretability of deep learning models that estimate gestational age from blind sweep ultrasound frames, aiming to explain why they are more accurate than sonographers.",
        tags: ["Interpretability", "Blind sweep ultrasound", "Medical AI"],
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
        type: "Research",
        when: "Mar 2026 to Nov 2026",
        line: "Team project building a multilingual benchmark of matched contrast prompts from real user and chatbot conversations, to find which situational pressures push LLMs toward misaligned responses. Contributed to dataset construction, human review of the evaluation set, and model evaluation across languages.",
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
        type: "Internship",
        when: "Jan 2026 to Feb 2026",
        line: "Created 3D reconstructions of indoor scenes from 360 camera frames using Depth Anything v3 and Gaussian Splatting, then added 3D object detection by projecting YOLO detections into the reconstructed scenes as object and defect point clouds.",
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
        type: "Internship",
        when: "Jul 2025 to Aug 2025",
        line: "Compressed DeepSeek and Qwen small language models with quantization and pruning for on device inference, then benchmarked latency, memory and output quality on Snapdragon devices.",
        tags: ["LLM compression", "Quantization", "On device"],
      },
      {
        title: "Undergraduate Researcher, Data Intelligence Lab",
        type: "Research",
        when: "Jan 2025 to Jun 2025",
        line: "Reproduced the LoRA versus full fine-tuning intruder dimension analysis and proposed Spectral LoRA, which sets each layer's rank from the spectral gaps of its pretrained weights.",
        tags: ["LoRA", "Fine-tuning", "Spectral analysis"],
      },
      {
        title: "Data Annotator, Multimodal AI Lab",
        type: "Part-time",
        when: "Dec 2022 to Mar 2023, Dec 2023 to Mar 2024",
        line: "Video script review and speaker annotation for multimodal datasets.",
      },
      {
        title: "English Camp TA, EFL Program",
        type: "Part-time",
        when: "Jan 2023 to Feb 2023",
      },
      {
        title: "Student Assistant, International Students and Scholar Services",
        type: "Part-time",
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
        type: "Internship",
        when: "Jun 2024 to Aug 2024",
        line: "Implemented GAN based motion deblurring with DeblurGAN and a dark channel prior dehazing pipeline for robotic vision.",
        tags: ["GANs", "Image restoration"],
      },
    ],
  },
];
