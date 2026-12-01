// src/data/projects.js
// Short on purpose: one line for the card, a few bullets for the pop up.
// question / did / found are all optional.

import spectralHeatmap from "../assets/ml/spectral-lora-heatmap.png";
import spectralGaps from "../assets/ml/spectral-lora-average-gaps.png";
import styleclipResults from "../assets/ml/styleclip-results.png";
import styleclipProblem from "../assets/ml/styleclip-problem.png";
import deblurBeforeAfter from "../assets/ml/deblurgan-before-after.png";
import hanArchitecture from "../assets/ml/3han-architecture.png";
import hanConfusion from "../assets/ml/3han-confusion-matrix.png";
import tsPredictions from "../assets/ml/transformer-timeseries-predictions.png";
import tsLoss from "../assets/ml/transformer-timeseries-loss.png";
import authHome from "../assets/fullstack/proj1_home.png";
import authLogin from "../assets/fullstack/proj1_login.png";
import authOtp from "../assets/fullstack/proj1_otp.png";

export const projectFilters = [
  { id: "all", label: "Everything" },
  { id: "language", label: "Language models" },
  { id: "vision", label: "Computer vision" },
  { id: "other", label: "Other experiments" },
];

export const projects = [
  {
    id: "spectral-lora",
    area: "language",
    featured: true,
    year: "2025",
    title: "Spectral LoRA",
    subtitle: "Does LoRA really leave harmful “intruder dimensions” in a model?",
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
      { src: spectralHeatmap, caption: "Similarity heatmap for rank 1 LoRA on MNLI. Gaps are intruder dimensions." },
      { src: spectralGaps, caption: "Average spectral gap for every layer LoRA touches." },
    ],
    links: [
      { label: "Code (LLaMA)", url: "https://github.com/himanii777/LoRA-from-scratch-for-LLaMA" },
      { label: "Code (RoBERTa)", url: "https://github.com/himanii777/LoRA-from-scratch-for-RoBERTa" },
      { label: "Base paper", url: "https://arxiv.org/abs/2410.21228" },
    ],
  },
  {
    id: "3han-fake-news",
    area: "language",
    year: "2024",
    title: "3HAN fake news detector",
    subtitle: "Reading an article the way people do: words, then sentences, then the headline.",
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
      { src: hanArchitecture, caption: "Three levels of attention: word, sentence and headline." },
      { src: hanConfusion, caption: "Confusion matrix on the test split." },
    ],
    links: [{ label: "Code", url: "https://github.com/himanii777/3HAN_pytorch" }],
  },
  {
    id: "deblurgan",
    area: "vision",
    year: "2024",
    title: "DeblurGAN for robot vision",
    subtitle: "Teaching a GAN to undo camera shake, and learning how fragile GANs are.",
    question:
      "Robot cameras get blurry when the robot or the scene moves. Could a GAN restore those frames well enough to be useful?",
    did: [
      "Tried ResNet and U-Net generators against PatchGAN and hybrid discriminators.",
      "Compared VGG19 and ViT perceptual losses, with WGAN-GP for the adversarial part.",
      "Fixed preprocessing bugs and tuned training ratios until training stopped collapsing.",
    ],
    found: [
      "A ResNet generator with PatchGAN and VGG19 loss was the most stable setup.",
      "The best images came around the middle of training. Training longer added artifacts.",
      "Simple scenes come back sharp, but text and faces are still hard.",
    ],
    tech: ["PyTorch", "GANs", "OpenCV"],
    images: [{ src: deblurBeforeAfter, caption: "Generator and discriminator losses once training was stable." }],
    links: [{ label: "Code", url: "https://github.com/himanii777/DeblurGAN_ipynb_simplified" }],
  },
  {
    id: "styleclip-gating",
    area: "vision",
    featured: true,
    year: "2025",
    title: "Gated StyleCLIP",
    subtitle: "Editing faces with text without wrecking the person’s expression.",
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
      { src: styleclipResults, caption: "Our gated mapper next to the original StyleCLIP." },
      { src: styleclipProblem, caption: "The problem: the original mapper distorts expression and identity." },
    ],
    links: [
      { label: "Code", url: "https://github.com/himanii777/Disentangled-Latent-Gating-StyleCLIP" },
      { label: "Poster", url: "https://drive.google.com/file/d/1hD8vL7_lSOwZ1lC2b5JY6oTJNRUGiw8h/view?usp=sharing" },
      { label: "Base paper", url: "https://arxiv.org/abs/2103.17249" },
    ],
  },
  {
    id: "transformer-timeseries",
    area: "other",
    year: "2024",
    title: "Transformer forecasting",
    subtitle: "Predicting a signal whose statistics keep shifting under it.",
    question:
      "How well does a small Transformer follow a time series whose underlying distribution keeps changing?",
    did: [
      "Generated a Weibull based series with parameters that drift over time.",
      "Built a Transformer with positional encoding and multi head attention.",
      "Tuned the number of heads, embedding size, dropout and learning rate.",
    ],
    found: [
      "It converged quickly with low, steady loss.",
      "Its forecasts followed the overall shape of the series closely.",
    ],
    tech: ["PyTorch", "Transformers", "Time series"],
    images: [
      { src: tsPredictions, caption: "Forecast against ground truth on held out data." },
      { src: tsLoss, caption: "Training loss." },
    ],
    links: [{ label: "Code", url: "https://github.com/himanii777/Timeseries-data-prediction-using-Transformers" }],
  },
  {
    id: "brain-connectome",
    area: "other",
    title: "Brain connectome GNN",
    subtitle: "Better brain connectivity graphs from an adversarial graph neural network.",
    question:
      "Brain connectomes are graphs of how regions connect. The goal was to improve an adversarial GNN that enhances them.",
    did: [
      "Added attention pooling to the model.",
      "Brought in graph centrality measures so the model could tell which regions matter most.",
    ],
    found: ["Lower error and higher accuracy than the model I started from."],
    tech: ["PyTorch", "GNNs", "Adversarial training"],
    images: [],
    art: "graph",
    links: [],
  },
  {
    id: "mern-auth",
    area: "other",
    year: "2025",
    title: "MERN authentication",
    subtitle: "A full sign up and login flow with email verification.",
    did: [
      "Registration and login with JWTs stored in httpOnly cookies.",
      "Email OTP for account verification and password reset, sent with Nodemailer.",
      "Protected routes on both the Express API and the React app.",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    images: [
      { src: authHome, caption: "Landing page." },
      { src: authLogin, caption: "Login." },
      { src: authOtp, caption: "Email OTP verification." },
    ],
    links: [{ label: "Code", url: "https://github.com/himanii777/MERN_AUTH" }],
  },
  {
    id: "netflix-data-service",
    area: "other",
    year: "2025",
    title: "Netflix data service",
    subtitle: "A Spring Boot and PostgreSQL backend for a movie catalog.",
    did: [
      "Loaded a Netflix catalog dataset into PostgreSQL through JPA entities.",
      "REST endpoints to filter by type, rating, country and year, plus text search.",
      "Kept controllers, services and repositories in separate layers.",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "REST"],
    images: [],
    art: "code",
    links: [{ label: "Code", url: "https://github.com/himanii777/Netflix-Data-Service-Spring-Boot-PostgreSQL" }],
  },
];
