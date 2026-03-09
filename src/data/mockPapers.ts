export interface Paper {
  id: string;
  title: string;
  authors: string[];
  date: string;
  abstract: string;
  tags: string[];
  category: string;
  progress: number;
  thumbnail?: string;
}

export const mockPapers: Paper[] = [
  {
    id: "transformers",
    title: "Attention Is All You Need",
    authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit"],
    date: "June 12, 2017",
    abstract:
      "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
    tags: ["NLP", "Transformers", "Attention"],
    category: "AI/ML",
    progress: 75,
  },
  {
    id: "resnet",
    title: "Deep Residual Learning for Image Recognition",
    authors: ["Kaiming He", "Xiangyu Zhang", "Shaoqing Ren", "Jian Sun"],
    date: "December 10, 2015",
    abstract:
      "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously.",
    tags: ["Computer Vision", "CNN", "ResNet"],
    category: "AI/ML",
    progress: 40,
  },
  {
    id: "yolo",
    title: "YOLOv8: State-of-the-Art Object Detection",
    authors: ["Glenn Jocher", "Ayush Chaurasia", "Jing Qiu"],
    date: "January 10, 2023",
    abstract:
      "YOLOv8 is a cutting-edge, state-of-the-art model that builds upon the success of previous YOLO versions and introduces new features and improvements for detection, segmentation, and classification tasks.",
    tags: ["Object Detection", "YOLO", "Real-time"],
    category: "AI/ML",
    progress: 20,
  },
  {
    id: "gpt4",
    title: "GPT-4 Technical Report",
    authors: ["OpenAI"],
    date: "March 14, 2023",
    abstract:
      "We report the development of GPT-4, a large-scale, multimodal model which can accept image and text inputs and produce text outputs. GPT-4 exhibits human-level performance on various professional and academic benchmarks.",
    tags: ["LLM", "GPT", "Multimodal"],
    category: "AI/ML",
    progress: 90,
  },
  {
    id: "alphafold",
    title: "Highly accurate protein structure prediction with AlphaFold",
    authors: ["John Jumper", "Richard Evans", "Alexander Pritzel"],
    date: "July 15, 2021",
    abstract:
      "Predicting a protein's structure from its amino acid sequence is a 50-year-old challenge in biology. AlphaFold, our AI system, has reached accuracy comparable to experiments.",
    tags: ["Biology", "Protein", "DeepMind"],
    category: "AI/ML",
    progress: 55,
  },
  {
    id: "diffusion",
    title: "Denoising Diffusion Probabilistic Models",
    authors: ["Jonathan Ho", "Ajay Jain", "Pieter Abbeel"],
    date: "June 19, 2020",
    abstract:
      "We present high quality image synthesis results using diffusion probabilistic models, a class of latent variable models inspired by considerations from nonequilibrium thermodynamics.",
    tags: ["Generative AI", "Diffusion", "Images"],
    category: "AI/ML",
    progress: 30,
  },
];

export const briefingContent = {
  transformers: {
    tldr: [
      "Introduces the Transformer architecture that uses self-attention instead of recurrence",
      "Achieves state-of-the-art results on machine translation tasks",
      "Enables massive parallelization, reducing training time significantly",
    ],
    sections: [
      { id: "abstract", title: "Abstract", level: 1 },
      { id: "introduction", title: "1. Introduction", level: 1 },
      { id: "background", title: "2. Background", level: 1 },
      { id: "architecture", title: "3. Model Architecture", level: 1 },
      { id: "attention", title: "3.1 Scaled Dot-Product Attention", level: 2 },
      { id: "multihead", title: "3.2 Multi-Head Attention", level: 2 },
      { id: "ffn", title: "3.3 Feed-Forward Networks", level: 2 },
      { id: "training", title: "4. Training", level: 1 },
      { id: "results", title: "5. Results", level: 1 },
      { id: "conclusion", title: "6. Conclusion", level: 1 },
    ],
    content: {
      title: "Attention Is All You Need",
      authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit"],
      date: "June 12, 2017",
      body: `
## Abstract

The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms.

## 1. Introduction

Recurrent neural networks, long short-term memory and gated recurrent neural networks in particular, have been firmly established as state of the art approaches in sequence modeling. However, the inherently sequential nature of recurrence precludes parallelization within training examples.

The Transformer allows for significantly more parallelization and can reach a new state of the art in translation quality after being trained for as little as twelve hours on eight P100 GPUs.

## 3.1 Scaled Dot-Product Attention

The attention mechanism computes a weighted sum of values based on the compatibility of queries with keys. The scaling factor prevents the dot products from growing too large.
      `,
    },
  },
};
