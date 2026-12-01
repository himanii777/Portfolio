// src/data/projects.js
// Short on purpose: one line for the card, a few bullets for the pop up.
// question / did / found are all optional.

import spectralHeatmap from "../assets/ml/spectral-lora-heatmap.png";
import spectralGaps from "../assets/ml/spectral-lora-average-gaps.png";
import styleclipResults from "../assets/ml/styleclip-results.png";
import styleclipProblem from "../assets/ml/styleclip-problem.png";
import hanArchitecture from "../assets/ml/3han-architecture.png";
import hanConfusion from "../assets/ml/3han-confusion-matrix.png";

export const projects = [
  {
    id: "spectral-lora",
    area: "language",
    year: "2025",
    title: "Spectral LoRA",
    subtitle:
      "Does LoRA really leave harmful “intruder dimensions” in a model?",
    question:
      "A recent paper argued that LoRA adds intruder dimensions that full fine-tuning never does, and that they hurt generalization. I wanted to test that, and see whether a layer’s spectrum could tell us how much rank it actually needs.",
    did: [
      "Wrote LoRA from scratch for RoBERTa and LLaMA.",
      "Reproduced the intruder dimension analysis with SVD on attention weights across MNLI, SST, NER and WiC.",
      "Designed three ways to set each layer’s rank from the spectral gaps of its pretrained weights, motivated by perturbation theory.",
    ],
    found: [
      "Raising the LoRA rank often gave more intruder dimensions, not fewer.",
      "Models full of intruders still generalized well out of distribution, which goes against the original claim.",
      "Spectral rank assignment did not beat random ranks at the same budget, so simple spectral rules are not enough on their own.",
    ],
    tech: ["PyTorch", "LoRA", "LLaMA", "RoBERTa", "SVD"],
    images: [
      {
        src: spectralHeatmap,
        caption:
          "Similarity heatmap for rank 1 LoRA on MNLI. Gaps are intruder dimensions.",
      },
      {
        src: spectralGaps,
        caption: "Average spectral gap for every layer LoRA touches.",
      },
    ],
    links: [
      {
        label: "Code (LLaMA)",
        url: "https://github.com/himanii777/LoRA-from-scratch-for-LLaMA",
      },
      {
        label: "Code (RoBERTa)",
        url: "https://github.com/himanii777/LoRA-from-scratch-for-RoBERTa",
      },
      { label: "Paper", url: "https://arxiv.org/abs/2410.21228", onCard: true },
    ],
  },
  {
    id: "styleclip-gating",
    area: "vision",
    year: "2025",
    title: "Gated StyleCLIP",
    subtitle:
      "Editing faces with text without wrecking the person’s expression.",
    question:
      "StyleCLIP edits a face from a text prompt, but it tends to change the expression and identity along with whatever you asked for.",
    did: [
      "Split the StyleGAN w+ latent into five groups (coarse, shape, expression, hair, fine detail) with a separate mapper for each.",
      "Added static and learnable gates that decide how much each group is allowed to move.",
      "Added color, correlation and orthogonality losses, and trained the Beyoncé mapper used in our evaluation.",
    ],
    found: [
      "Edits kept the original expression far better, with fewer color shifts and artifacts.",
      "Hair edits and expression edits stopped bleeding into each other.",
      "Training time dropped from about 10 hours to under 20 minutes.",
    ],
    tech: ["PyTorch", "StyleGAN", "CLIP", "GANs"],
    images: [
      {
        src: styleclipResults,
        caption: "Our gated mapper next to the original StyleCLIP.",
      },
      {
        src: styleclipProblem,
        caption:
          "The problem: the original mapper distorts expression and identity.",
      },
    ],
    links: [
      {
        label: "Code",
        url: "https://github.com/himanii777/Disentangled-Latent-Gating-StyleCLIP",
      },
      {
        label: "Poster",
        url: "https://drive.google.com/file/d/1hD8vL7_lSOwZ1lC2b5JY6oTJNRUGiw8h/view?usp=sharing",
      },
      { label: "Base paper", url: "https://arxiv.org/abs/2103.17249" },
    ],
  },
  {
    id: "3han-fake-news",
    area: "language",
    year: "2024",
    title: "3HAN fake news detector",
    subtitle:
      "Reading an article the way people do: words, then sentences, then the headline.",
    question:
      "Can a model tell real news from fake by paying attention at three levels: words, sentences and the headline?",
    did: [
      "Implemented 3HAN in PyTorch with bidirectional GRUs and attention at each level.",
      "Built the pipeline that splits each article into sentences and words.",
      "Dealt with class imbalance and very long articles using balanced sampling and truncation.",
    ],
    found: [
      "About 95.7% accuracy on the test split.",
      "Precision and recall both above 0.95.",
      "Attention on the headline gave a clear boost.",
    ],
    tech: ["PyTorch", "NLP", "Attention", "GRU"],
    images: [
      {
        src: hanArchitecture,
        caption: "Three levels of attention: word, sentence and headline.",
      },
      { src: hanConfusion, caption: "Confusion matrix on the test split." },
    ],
    links: [
      { label: "Code", url: "https://github.com/himanii777/3HAN_pytorch" },
    ],
  },
];
