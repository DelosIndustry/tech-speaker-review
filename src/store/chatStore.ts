import { create } from 'zustand';
import type { ChatMessage, AIConversation } from '@/types';

interface ChatStore {
  // State
  conversations: Record<string, AIConversation>;
  currentConversation: AIConversation | null;
  isTyping: boolean;
  error: string | null;

  // Actions
  initConversation: (paperId: string) => void;
  sendMessage: (paperId: string, content: string, sectionContext?: string) => Promise<void>;
  clearConversation: (paperId: string) => void;
  setCurrentConversation: (paperId: string) => void;
  clearError: () => void;
}

// Simulated AI responses based on context
const generateAIResponse = async (
  userMessage: string,
  sectionContext?: string
): Promise<string> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1500));

  const lowerMessage = userMessage.toLowerCase();

  // Context-aware responses
  if (lowerMessage.includes('수식') || lowerMessage.includes('equation') || lowerMessage.includes('설명')) {
    return `스케일드 닷-프로덕트 어텐션(Scaled Dot-Product Attention)은 다음과 같이 작동합니다:

1. **Query(Q), Key(K), Value(V)**: 입력 시퀀스의 각 토큰에서 생성되는 세 개의 벡터입니다.

2. **유사도 계산**: Q와 K의 내적(dot product)을 통해 각 토큰 간의 유사도를 계산합니다.

3. **스케일링**: √d_k로 나누어 그래디언트 소실 문제를 방지합니다.

4. **소프트맥스**: 확률 분포로 변환하여 어텐션 가중치를 얻습니다.

5. **가중 합**: V에 가중치를 적용하여 최종 출력을 생성합니다.

이 메커니즘을 통해 모델은 입력의 어떤 부분에 "집중"할지 학습할 수 있습니다.`;
  }

  if (lowerMessage.includes('요약') || lowerMessage.includes('핵심') || lowerMessage.includes('결과')) {
    return `이 논문의 핵심 결과를 요약하면:

📊 **성능 향상**
- 영어-독일어 번역에서 BLEU 28.4 달성 (기존 SOTA 대비 2.0 향상)
- 영어-프랑스어 번역에서 BLEU 41.0 달성 (단일 모델 최고 성능)

⚡ **효율성**
- 학습 시간이 기존 모델 대비 1/4로 단축
- 8개의 P100 GPU에서 12시간만에 학습 완료

🔑 **핵심 기여**
1. Self-attention만으로 시퀀스 모델링 가능함을 증명
2. 병렬화를 통한 학습 효율성 대폭 향상
3. Long-range dependency 문제 해결`;
  }

  if (lowerMessage.includes('비판') || lowerMessage.includes('한계') || lowerMessage.includes('단점')) {
    return `이 논문의 주요 한계점과 비판:

⚠️ **계산 복잡도**
- Self-attention의 O(n²) 메모리 복잡도로 긴 시퀀스 처리에 제한

⚠️ **위치 정보**
- Positional encoding이 학습되지 않고 고정됨 (sinusoidal)
- 상대적 위치 정보가 부족함

⚠️ **해석 가능성**
- 어텐션 가중치가 실제로 "해석 가능한" 정보를 제공하는지 불분명

⚠️ **데이터 의존성**
- 대규모 데이터셋 없이는 성능이 크게 저하됨

후속 연구들(BERT, GPT 등)이 이러한 한계를 부분적으로 해결했습니다.`;
  }

  if (lowerMessage.includes('transformer') || lowerMessage.includes('아키텍처')) {
    return `Transformer 아키텍처의 핵심 구성요소:

🏗️ **전체 구조**
- Encoder-Decoder 구조 (각각 6개 레이어)

📥 **Encoder**
1. Multi-Head Self-Attention
2. Position-wise Feed-Forward Network
3. Layer Normalization & Residual Connection

📤 **Decoder**
1. Masked Multi-Head Self-Attention (미래 토큰 마스킹)
2. Encoder-Decoder Attention
3. Position-wise Feed-Forward Network

🔢 **차원**
- d_model = 512 (임베딩 차원)
- h = 8 (어텐션 헤드 수)
- d_k = d_v = 64 (각 헤드의 차원)
- d_ff = 2048 (FFN 내부 차원)`;
  }

  // Default response
  return `좋은 질문입니다! ${sectionContext ? `현재 보고 계신 "${sectionContext}" 섹션과 관련하여 ` : ''}말씀드리면:

이 논문은 딥러닝 분야에서 매우 중요한 기여를 했습니다. 특히 Self-Attention 메커니즘을 통해 시퀀스 모델링의 새로운 패러다임을 제시했습니다.

더 구체적인 질문이 있으시면 말씀해 주세요. 예를 들어:
- 특정 수식에 대한 설명
- 아키텍처의 세부 구성요소
- 실험 결과 분석
- 후속 연구와의 비교

어떤 부분이 가장 궁금하신가요?`;
};

export const useChatStore = create<ChatStore>()((set, get) => ({
  // Initial State
  conversations: {},
  currentConversation: null,
  isTyping: false,
  error: null,

  // Initialize Conversation
  initConversation: (paperId: string) => {
    const { conversations } = get();
    
    if (!conversations[paperId]) {
      const newConversation: AIConversation = {
        paperId,
        messages: [
          {
            id: 'welcome_msg',
            role: 'assistant',
            content: '이 논문을 이해하실 수 있도록 도와드릴 준비가 되었습니다. 궁금한 점이 있으시면 무엇이든 질문해 주세요!',
            timestamp: new Date().toISOString(),
          },
        ],
        lastUpdated: new Date().toISOString(),
      };

      set((state) => ({
        conversations: {
          ...state.conversations,
          [paperId]: newConversation,
        },
        currentConversation: newConversation,
      }));
    } else {
      set({ currentConversation: conversations[paperId] });
    }
  },

  // Send Message
  sendMessage: async (paperId: string, content: string, sectionContext?: string) => {
    const { conversations, initConversation } = get();

    // Ensure conversation exists
    if (!conversations[paperId]) {
      initConversation(paperId);
    }

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
      sectionContext,
    };

    // Add user message
    set((state) => ({
      conversations: {
        ...state.conversations,
        [paperId]: {
          ...state.conversations[paperId],
          messages: [...(state.conversations[paperId]?.messages || []), userMessage],
          lastUpdated: new Date().toISOString(),
        },
      },
      currentConversation: {
        ...state.conversations[paperId],
        messages: [...(state.conversations[paperId]?.messages || []), userMessage],
        lastUpdated: new Date().toISOString(),
      },
      isTyping: true,
      error: null,
    }));

    try {
      // Generate AI response
      const aiResponse = await generateAIResponse(content, sectionContext);

      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString(),
        sectionContext,
      };

      // Add assistant message
      set((state) => ({
        conversations: {
          ...state.conversations,
          [paperId]: {
            ...state.conversations[paperId],
            messages: [...(state.conversations[paperId]?.messages || []), assistantMessage],
            lastUpdated: new Date().toISOString(),
          },
        },
        currentConversation: {
          ...state.conversations[paperId],
          messages: [...(state.conversations[paperId]?.messages || []), assistantMessage],
          lastUpdated: new Date().toISOString(),
        },
        isTyping: false,
      }));
    } catch (error) {
      set({
        isTyping: false,
        error: error instanceof Error ? error.message : 'AI 응답을 생성하는데 실패했습니다.',
      });
    }
  },

  // Clear Conversation
  clearConversation: (paperId: string) => {
    set((state) => {
      const { [paperId]: _, ...rest } = state.conversations;
      return {
        conversations: rest,
        currentConversation: state.currentConversation?.paperId === paperId ? null : state.currentConversation,
      };
    });
  },

  // Set Current Conversation
  setCurrentConversation: (paperId: string) => {
    const { conversations, initConversation } = get();
    
    if (conversations[paperId]) {
      set({ currentConversation: conversations[paperId] });
    } else {
      initConversation(paperId);
    }
  },

  // Clear Error
  clearError: () => {
    set({ error: null });
  },
}));
