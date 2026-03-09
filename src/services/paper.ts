import { apiClient } from './api';
import type { Paper, Briefing } from '@/types';

// Paper service for managing papers
export const paperService = {
  /**
   * Get all papers for the current user
   */
  async getPapers(): Promise<Paper[]> {
    return apiClient.get<Paper[]>('/papers');
  },

  /**
   * Get a single paper by ID
   */
  async getPaper(id: string): Promise<Paper> {
    return apiClient.get<Paper>(`/papers/${id}`);
  },

  /**
   * Upload a paper from URL (arXiv, etc.)
   */
  async uploadFromUrl(url: string): Promise<Paper> {
    return apiClient.post<Paper>('/papers/upload-url', { url });
  },

  /**
   * Upload a PDF file
   */
  async uploadPdf(file: File): Promise<Paper> {
    return apiClient.uploadFile<Paper>('/papers/upload-pdf', file);
  },

  /**
   * Delete a paper
   */
  async deletePaper(id: string): Promise<void> {
    return apiClient.delete(`/papers/${id}`);
  },

  /**
   * Update paper progress
   */
  async updateProgress(id: string, progress: number): Promise<Paper> {
    return apiClient.put<Paper>(`/papers/${id}/progress`, { progress });
  },

  /**
   * Get briefing for a paper
   */
  async getBriefing(paperId: string): Promise<Briefing> {
    return apiClient.get<Briefing>(`/papers/${paperId}/briefing`);
  },

  /**
   * Extract text from PDF
   */
  async extractPdfText(file: File): Promise<string> {
    // For now, we'll use a client-side approach
    // In production, this would be done server-side
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        // This is a placeholder - actual PDF extraction would require pdf.js or similar
        resolve('PDF content extraction placeholder');
      };
      reader.onerror = () => reject(new Error('파일을 읽는데 실패했습니다.'));
      reader.readAsArrayBuffer(file);
    });
  },

  /**
   * Parse arXiv URL and extract paper info
   */
  parseArxivUrl(url: string): { id: string; format: string } | null {
    // Match arXiv URLs like:
    // https://arxiv.org/abs/1706.03762
    // https://arxiv.org/pdf/1706.03762.pdf
    const absMatch = url.match(/arxiv\.org\/abs\/(\d+\.\d+)/);
    const pdfMatch = url.match(/arxiv\.org\/pdf\/(\d+\.\d+)/);

    if (absMatch) {
      return { id: absMatch[1], format: 'abs' };
    }
    if (pdfMatch) {
      return { id: pdfMatch[1], format: 'pdf' };
    }
    return null;
  },

  /**
   * Get arXiv paper metadata
   */
  async getArxivMetadata(arxivId: string): Promise<{
    title: string;
    authors: string[];
    abstract: string;
    date: string;
  }> {
    // In production, this would fetch from arXiv API
    // For demo, return mock data
    return {
      title: `Paper ${arxivId}`,
      authors: ['Author 1', 'Author 2'],
      abstract: 'Paper abstract...',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    };
  },
};

export default paperService;
