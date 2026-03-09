import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Paper, PaperFilters, UploadProgress, Briefing } from '@/types';

interface PaperStore {
  // State
  papers: Paper[];
  currentPaper: Paper | null;
  currentBriefing: Briefing | null;
  filters: PaperFilters;
  uploadProgress: UploadProgress;
  isLoading: boolean;
  error: string | null;

  // Actions
  setPapers: (papers: Paper[]) => void;
  addPaper: (paper: Paper) => void;
  updatePaper: (id: string, data: Partial<Paper>) => void;
  deletePaper: (id: string) => void;
  setCurrentPaper: (paper: Paper | null) => void;
  setCurrentBriefing: (briefing: Briefing | null) => void;
  setFilters: (filters: Partial<PaperFilters>) => void;
  resetFilters: () => void;
  setUploadProgress: (progress: Partial<UploadProgress>) => void;
  resetUploadProgress: () => void;
  uploadPaper: (input: { url?: string; file?: File }) => Promise<Paper>;
  fetchPaperBriefing: (paperId: string) => Promise<Briefing>;
  clearError: () => void;
}

const defaultFilters: PaperFilters = {
  category: '전체',
  status: 'all',
  searchQuery: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

const defaultUploadProgress: UploadProgress = {
  status: 'idle',
  progress: 0,
};

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Demo papers
const demoPapers: Paper[] = [
  {
    id: "transformers",
    userId: "user_demo_001",
    title: "Attention Is All You Need",
    authors: ["Ashish Vaswani", "Noam Shazeer", "Niki Parmar", "Jakob Uszkoreit"],
    date: "June 12, 2017",
    abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms.",
    tags: ["NLP", "Transformers", "Attention"],
    category: "AI/ML",
    progress: 75,
    sourceUrl: "https://arxiv.org/abs/1706.03762",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'ready',
  },
  {
    id: "resnet",
    userId: "user_demo_001",
    title: "Deep Residual Learning for Image Recognition",
    authors: ["Kaiming He", "Xiangyu Zhang", "Shaoqing Ren", "Jian Sun"],
    date: "December 10, 2015",
    abstract: "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper.",
    tags: ["Computer Vision", "CNN", "ResNet"],
    category: "AI/ML",
    progress: 40,
    sourceUrl: "https://arxiv.org/abs/1512.03385",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'ready',
  },
  {
    id: "gpt4",
    userId: "user_demo_001",
    title: "GPT-4 Technical Report",
    authors: ["OpenAI"],
    date: "March 14, 2023",
    abstract: "We report the development of GPT-4, a large-scale, multimodal model which can accept image and text inputs and produce text outputs.",
    tags: ["LLM", "GPT", "Multimodal"],
    category: "AI/ML",
    progress: 90,
    sourceUrl: "https://arxiv.org/abs/2303.08774",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'ready',
  },
];

// Demo briefing content
const demoBriefing: Briefing = {
  paperId: "transformers",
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
  generatedAt: new Date().toISOString(),
};

export const usePaperStore = create<PaperStore>()(
  persist(
    (set, get) => ({
      // Initial State
      papers: demoPapers,
      currentPaper: null,
      currentBriefing: null,
      filters: defaultFilters,
      uploadProgress: defaultUploadProgress,
      isLoading: false,
      error: null,

      // Set Papers
      setPapers: (papers: Paper[]) => {
        set({ papers });
      },

      // Add Paper
      addPaper: (paper: Paper) => {
        set((state) => ({
          papers: [paper, ...state.papers],
        }));
      },

      // Update Paper
      updatePaper: (id: string, data: Partial<Paper>) => {
        set((state) => ({
          papers: state.papers.map((p) =>
            p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
          ),
        }));
      },

      // Delete Paper
      deletePaper: (id: string) => {
        set((state) => ({
          papers: state.papers.filter((p) => p.id !== id),
        }));
      },

      // Set Current Paper
      setCurrentPaper: (paper: Paper | null) => {
        set({ currentPaper: paper });
      },

      // Set Current Briefing
      setCurrentBriefing: (briefing: Briefing | null) => {
        set({ currentBriefing: briefing });
      },

      // Set Filters
      setFilters: (filters: Partial<PaperFilters>) => {
        set((state) => ({
          filters: { ...state.filters, ...filters },
        }));
      },

      // Reset Filters
      resetFilters: () => {
        set({ filters: defaultFilters });
      },

      // Set Upload Progress
      setUploadProgress: (progress: Partial<UploadProgress>) => {
        set((state) => ({
          uploadProgress: { ...state.uploadProgress, ...progress },
        }));
      },

      // Reset Upload Progress
      resetUploadProgress: () => {
        set({ uploadProgress: defaultUploadProgress });
      },

      // Upload Paper
      uploadPaper: async (input: { url?: string; file?: File }) => {
        const { setUploadProgress, addPaper } = get();
        
        try {
          setUploadProgress({ status: 'uploading', progress: 0 });
          
          // Simulate upload progress
          for (let i = 0; i <= 30; i += 10) {
            await delay(200);
            setUploadProgress({ progress: i, message: '파일 업로드 중...' });
          }

          setUploadProgress({ status: 'processing', progress: 40, message: 'AI가 논문을 분석하고 있습니다...' });

          // Simulate AI processing
          for (let i = 40; i <= 90; i += 10) {
            await delay(500);
            setUploadProgress({ 
              progress: i, 
              message: i < 60 ? '텍스트 추출 중...' : 
                       i < 80 ? '섹션 분석 중...' : 
                       '브리핑 생성 중...'
            });
          }

          // Create new paper
          const newPaper: Paper = {
            id: `paper_${Date.now()}`,
            userId: 'user_demo_001',
            title: input.url ? 'Uploaded Paper from URL' : (input.file?.name.replace('.pdf', '') || 'New Paper'),
            authors: ['Author Name'],
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            abstract: 'This paper has been processed by Tech-Speaker AI.',
            tags: ['AI/ML', 'Research'],
            category: 'AI/ML',
            progress: 0,
            sourceUrl: input.url,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            status: 'ready',
          };

          addPaper(newPaper);
          
          setUploadProgress({ 
            status: 'complete', 
            progress: 100, 
            message: '완료!',
            paperId: newPaper.id,
          });

          return newPaper;
        } catch (error) {
          setUploadProgress({ 
            status: 'error', 
            progress: 0, 
            message: error instanceof Error ? error.message : '업로드에 실패했습니다.' 
          });
          throw error;
        }
      },

      // Fetch Paper Briefing
      fetchPaperBriefing: async (paperId: string) => {
        set({ isLoading: true, error: null });
        
        try {
          await delay(500);
          
          // Return demo briefing for now
          const briefing: Briefing = {
            ...demoBriefing,
            paperId,
          };
          
          set({ currentBriefing: briefing, isLoading: false });
          return briefing;
        } catch (error) {
          set({ 
            isLoading: false, 
            error: error instanceof Error ? error.message : '브리핑을 불러오는데 실패했습니다.' 
          });
          throw error;
        }
      },

      // Clear Error
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'paper-storage',
      partialize: (state) => ({
        papers: state.papers,
      }),
    }
  )
);
