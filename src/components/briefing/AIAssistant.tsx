import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "이 논문을 이해하실 수 있도록 도와드릴 준비가 되었습니다. Transformer 아키텍처에 대해 무엇이 궁금하신가요?",
  },
];

const suggestedPrompts = [
  "이 수식 설명해줘",
  "핵심 결과 요약해줘",
  "방법론 비판해줘",
];

interface AIAssistantProps {
  activeSection: string;
}

export function AIAssistant({ activeSection }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    const assistantResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content:
        "스케일드 닷-프로덕트 어텐션은 값(V)의 가중 합을 계산하며, 가중치는 쿼리(Q)와 키(K) 간의 유사도에 의해 결정됩니다. 스케일링 팩터 √d_k는 닷 프로덕트가 너무 커지는 것을 방지하여, 소프트맥스가 그래디언트가 극도로 작은 영역으로 밀려나는 것을 막습니다.",
    };

    setMessages((prev) => [...prev, userMessage, assistantResponse]);
    setInput("");
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };

  const sectionLabel =
    activeSection === "abstract"
      ? "초록"
      : activeSection === "attention"
        ? "섹션 3.1"
        : "서론";

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
            <Bot className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">AI 어시스턴트</h3>
            <p className="text-xs text-muted-foreground">GPT-4 기반</p>
          </div>
        </div>
      </div>

      {/* Context Badge */}
      <div className="border-b border-border-subtle bg-muted/30 px-4 py-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">현재 섹션:</span>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
            {sectionLabel}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-auto p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3",
              message.role === "user" && "flex-row-reverse"
            )}
          >
            <div
              className={cn(
                "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
                message.role === "assistant"
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {message.role === "assistant" ? (
                <Bot className="h-4 w-4" />
              ) : (
                <User className="h-4 w-4" />
              )}
            </div>
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                message.role === "assistant"
                  ? "bg-muted text-foreground"
                  : "bg-primary text-primary-foreground"
              )}
            >
              {message.content}
            </div>
          </div>
        ))}
      </div>

      {/* Suggested Prompts */}
      <div className="border-t border-border-subtle bg-muted/20 px-4 py-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handlePromptClick(prompt)}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="border-t border-border p-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="이 논문에 대해 질문하세요..."
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={!input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
