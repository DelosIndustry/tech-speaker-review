import { API_CONFIG } from './api';

interface ChatCompletionMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionResponse {
  id: string;
  choices: {
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// System prompts for different contexts
const SYSTEM_PROMPTS = {
  paperAnalysis: `당신은 Tech-Speaker의 AI 연구 어시스턴트입니다. 
사용자가 학술 논문을 이해하는 것을 돕는 것이 당신의 역할입니다.

당신의 특징:
- 복잡한 개념을 명확하고 접근하기 쉬운 방식으로 설명합니다
- 한국어로 응답하되, 기술 용어는 영어를 병기합니다
- 수식이나 알고리즘을 단계별로 분해하여 설명합니다
- 필요시 비유나 예시를 활용합니다
- 논문의 맥락을 고려하여 답변합니다

응답 형식:
- 마크다운 형식을 사용합니다
- 이모지를 적절히 활용합니다
- 복잡한 내용은 번호나 불릿 포인트로 정리합니다`,

  briefingGeneration: `당신은 학술 논문을 분석하여 인터랙티브 브리핑을 생성하는 AI입니다.

작업:
1. 논문의 주요 섹션을 식별합니다
2. 각 섹션의 핵심 내용을 요약합니다
3. TL;DR (3줄 요약)을 생성합니다
4. 주요 개념과 용어를 정의합니다
5. 핵심 수식과 알고리즘을 설명합니다

출력 형식: JSON
{
  "tldr": ["요약1", "요약2", "요약3"],
  "sections": [
    {"id": "string", "title": "string", "level": number, "content": "string"}
  ],
  "concepts": [
    {"term": "string", "definition": "string"}
  ]
}`,
};

// OpenAI API Service
export const openaiService = {
  /**
   * Send a chat completion request to OpenAI
   */
  async chat(
    messages: ChatCompletionMessage[],
    options?: {
      model?: string;
      temperature?: number;
      maxTokens?: number;
    }
  ): Promise<string> {
    const apiKey = API_CONFIG.openaiApiKey;
    
    if (!apiKey) {
      // Return simulated response if no API key
      return simulateResponse(messages);
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: options?.model || 'gpt-4-turbo-preview',
        messages,
        temperature: options?.temperature ?? 0.7,
        max_tokens: options?.maxTokens || 2048,
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error?.message || 'OpenAI API 요청에 실패했습니다.');
    }

    const data: ChatCompletionResponse = await response.json();
    return data.choices[0]?.message?.content || '';
  },

  /**
   * Analyze a paper section and answer questions
   */
  async analyzeSection(
    paperContent: string,
    sectionTitle: string,
    userQuestion: string,
    conversationHistory: ChatCompletionMessage[] = []
  ): Promise<string> {
    const messages: ChatCompletionMessage[] = [
      { role: 'system', content: SYSTEM_PROMPTS.paperAnalysis },
      {
        role: 'system',
        content: `현재 분석 중인 섹션: ${sectionTitle}\n\n논문 내용:\n${paperContent}`,
      },
      ...conversationHistory,
      { role: 'user', content: userQuestion },
    ];

    return this.chat(messages);
  },

  /**
   * Generate a briefing from paper content
   */
  async generateBriefing(
    paperContent: string,
    metadata: { title: string; authors: string[]; date: string }
  ): Promise<string> {
    const messages: ChatCompletionMessage[] = [
      { role: 'system', content: SYSTEM_PROMPTS.briefingGeneration },
      {
        role: 'user',
        content: `다음 논문을 분석하여 브리핑을 생성해주세요:

제목: ${metadata.title}
저자: ${metadata.authors.join(', ')}
날짜: ${metadata.date}

내용:
${paperContent}`,
      },
    ];

    return this.chat(messages, { maxTokens: 4096 });
  },

  /**
   * Explain a mathematical equation
   */
  async explainEquation(equation: string, context: string): Promise<string> {
    const messages: ChatCompletionMessage[] = [
      { role: 'system', content: SYSTEM_PROMPTS.paperAnalysis },
      {
        role: 'user',
        content: `다음 수식을 자세히 설명해주세요:

수식: ${equation}

맥락: ${context}

각 변수의 의미, 수식이 하는 일, 그리고 직관적인 이해를 도와주세요.`,
      },
    ];

    return this.chat(messages);
  },

  /**
   * Get suggested questions for a section
   */
  async getSuggestedQuestions(sectionContent: string, sectionTitle: string): Promise<string[]> {
    const messages: ChatCompletionMessage[] = [
      {
        role: 'system',
        content: '주어진 논문 섹션에 대해 독자가 가질 수 있는 유용한 질문 3개를 JSON 배열 형식으로 생성해주세요. 예: ["질문1", "질문2", "질문3"]',
      },
      {
        role: 'user',
        content: `섹션: ${sectionTitle}\n\n내용: ${sectionContent}`,
      },
    ];

    const response = await this.chat(messages, { temperature: 0.9 });
    
    try {
      return JSON.parse(response);
    } catch {
      return [
        '이 섹션의 핵심 내용은 무엇인가요?',
        '이 방법론의 장단점은 무엇인가요?',
        '실제 적용 사례를 설명해주세요.',
      ];
    }
  },
};

// Simulated response for demo mode (no API key)
function simulateResponse(messages: ChatCompletionMessage[]): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lastUserMessage = messages.filter((m) => m.role === 'user').pop()?.content || '';
      const lowerMessage = lastUserMessage.toLowerCase();

      if (lowerMessage.includes('수식') || lowerMessage.includes('equation')) {
        resolve(`스케일드 닷-프로덕트 어텐션(Scaled Dot-Product Attention)의 핵심을 설명드리겠습니다:

## 수식 분해

$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$

### 각 변수의 의미

| 변수 | 설명 | 차원 |
|------|------|------|
| **Q** (Query) | 현재 위치에서 찾고자 하는 정보 | (seq_len, d_k) |
| **K** (Key) | 다른 위치들의 특성을 나타내는 벡터 | (seq_len, d_k) |
| **V** (Value) | 실제로 가져올 정보 | (seq_len, d_v) |
| **d_k** | Key 벡터의 차원 | 스칼라 |

### 직관적 이해

🔍 **검색 엔진 비유**:
- Query = 검색어
- Key = 각 문서의 키워드
- Value = 문서 내용
- 유사한 키워드를 가진 문서에서 정보를 가져옴

⚖️ **스케일링 (√d_k로 나누기)**:
차원이 커지면 내적 값이 커져서 softmax가 극단적인 값을 가지게 됩니다. 스케일링으로 이를 방지합니다.`);
      } else if (lowerMessage.includes('요약') || lowerMessage.includes('핵심')) {
        resolve(`## 📋 논문 핵심 요약

### TL;DR
1. **Transformer**: 어텐션만으로 시퀀스를 처리하는 새로운 아키텍처
2. **병렬화**: RNN과 달리 완전한 병렬 처리 가능
3. **SOTA 달성**: 번역 태스크에서 최고 성능 기록

### 주요 기여

| 구분 | 내용 |
|------|------|
| **아키텍처** | Self-Attention 기반 Encoder-Decoder |
| **성능** | BLEU 28.4 (EN-DE), 41.0 (EN-FR) |
| **효율성** | 학습 시간 1/4 단축 |

### 왜 중요한가?
이 논문은 GPT, BERT, ChatGPT 등 현대 AI의 기반이 되었습니다.`);
      } else {
        resolve(`좋은 질문입니다! 

이 논문의 핵심은 **Self-Attention 메커니즘**을 통해 시퀀스의 장거리 의존성(long-range dependencies)을 효과적으로 포착하는 것입니다.

### 🎯 핵심 포인트

1. **병렬 처리**: RNN과 달리 모든 위치를 동시에 처리할 수 있어 학습 속도가 빠릅니다.

2. **전역적 문맥**: 모든 토큰이 다른 모든 토큰과 직접 연결되어 정보 손실이 적습니다.

3. **확장성**: 더 큰 모델과 데이터에 효과적으로 확장됩니다.

더 구체적인 부분에 대해 질문해 주시면 자세히 설명드리겠습니다! 🚀`);
      }
    }, 1000 + Math.random() * 1000);
  });
}

export default openaiService;
