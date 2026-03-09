import { Info, Code, BookOpen, Lightbulb, AlertCircle, ExternalLink } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Briefing, BriefingSection } from "@/types";

interface BriefingContentProps {
  content: Briefing;
  activeSection: string;
}

export function BriefingContent({ content, activeSection }: BriefingContentProps) {
  // 현재 활성화된 섹션 찾기
  const currentSection = content.sections.find(s => s.id === activeSection);

  return (
    <div className="mx-auto max-w-3xl px-8 py-12">
      {/* Header */}
      <header className="mb-12">
        <div className="mb-4 flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">AI 생성 브리핑</Badge>
          <Badge variant="secondary" className="text-xs">
            {new Date(content.generatedAt).toLocaleDateString('ko-KR')} 생성
          </Badge>
        </div>
        <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
          {content.content.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <span className="font-medium">{content.content.authors.join(", ")}</span>
          <span>•</span>
          <span>{content.content.date}</span>
        </div>
      </header>

      {/* TL;DR Box */}
      <div className="mb-12 rounded-xl border border-primary/20 bg-primary/5 p-6">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
            <Lightbulb className="h-3.5 w-3.5 text-primary" />
          </div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
            핵심 요약 (TL;DR)
          </h2>
        </div>
        <ul className="space-y-2">
          {content.tldr.map((point, index) => (
            <li key={index} className="flex gap-3 text-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 논문 정보 카드 */}
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <BookOpen className="h-4 w-4" />
            카테고리
          </div>
          <p className="font-medium">인공지능 / 딥러닝</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <AlertCircle className="h-4 w-4" />
            난이도
          </div>
          <p className="font-medium">중급</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <ExternalLink className="h-4 w-4" />
            원본 논문
          </div>
          <a href="#" className="font-medium text-primary hover:underline">arXiv 링크</a>
        </div>
      </div>

      {/* Main Content - 동적 섹션 렌더링 */}
      <article className="prose-reading">
        {content.sections.map((section) => (
          <section 
            key={section.id} 
            id={section.id} 
            className={`mb-12 scroll-mt-20 ${activeSection === section.id ? 'ring-2 ring-primary/20 rounded-lg p-4 -mx-4' : ''}`}
          >
            <h2 className={`font-heading font-bold ${section.level === 1 ? 'text-2xl' : 'text-xl'}`}>
              {section.title}
            </h2>
            {section.content ? (
              <div className="mt-4 text-muted-foreground leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            ) : (
              <SectionContent sectionId={section.id} />
            )}
          </section>
        ))}
      </article>

      {/* AI 분석 노트 */}
      <div className="mt-12 rounded-xl border border-border bg-muted/30 p-6">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/10">
            <Info className="h-3.5 w-3.5 text-blue-500" />
          </div>
          <h3 className="text-sm font-semibold text-blue-500">AI 분석 노트</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          이 브리핑은 GPT-4o를 사용하여 자동 생성되었습니다. 
          AI 어시스턴트에게 질문하여 더 자세한 설명을 받거나, 특정 개념에 대해 심층적으로 탐구할 수 있습니다.
          정확한 정보를 위해 원본 논문을 함께 참조하시기 바랍니다.
        </p>
      </div>
    </div>
  );
}

// 섹션별 상세 콘텐츠 (기존 하드코딩된 내용 활용)
function SectionContent({ sectionId }: { sectionId: string }) {
  switch (sectionId) {
    case "abstract":
      return (
        <p className="mt-4 text-muted-foreground leading-relaxed">
          The dominant sequence transduction models are based on complex recurrent or
          convolutional neural networks that include an encoder and a decoder. The best
          performing models also connect the encoder and decoder through an attention
          mechanism. We propose a new simple network architecture, the{" "}
          <ConceptCard term="Transformer">
            A neural network architecture that processes input data in parallel using
            self-attention mechanisms, rather than sequentially like RNNs.
          </ConceptCard>
          , based solely on attention mechanisms, dispensing with recurrence and
          convolutions entirely.
        </p>
      );
    case "introduction":
      return (
        <>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Recurrent neural networks, long short-term memory and gated recurrent neural
            networks in particular, have been firmly established as state of the art
            approaches in sequence modeling and transduction problems such as language
            modeling and machine translation.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            However, the inherently sequential nature of recurrence precludes
            parallelization within training examples, which becomes critical at longer
            sequence lengths, as memory constraints limit batching across examples.
          </p>
        </>
      );
    case "attention":
      return (
        <>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            The attention mechanism we use is called "Scaled Dot-Product Attention". The
            input consists of queries and keys of dimension <MathInline>d_k</MathInline>,
            and values of dimension <MathInline>d_v</MathInline>.
          </p>
          {/* Interactive Math Block */}
          <div className="my-8 overflow-hidden rounded-xl border border-border bg-surface-elevated">
            <div className="border-b border-border bg-muted/30 px-4 py-2">
              <span className="text-xs font-medium text-muted-foreground">
                Equation 1: Scaled Dot-Product Attention
              </span>
            </div>
            <div className="p-6">
              <MathBlock />
            </div>
          </div>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We compute the dot products of the query with all keys, divide each by{" "}
            <MathInline>√d_k</MathInline>, and apply a softmax function to obtain the
            weights on the values.
          </p>
        </>
      );
    case "code":
      return (
        <>
          <h3 className="font-heading text-xl font-semibold mt-4">Implementation Example</h3>
          <CodeBlock />
        </>
      );
    default:
      return (
        <p className="mt-4 text-muted-foreground leading-relaxed">
          이 섹션의 상세 내용은 AI 어시스턴트에게 질문하여 더 자세히 알아볼 수 있습니다.
        </p>
      );
  }
}

function ConceptCard({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="cursor-help border-b border-dashed border-primary/50 font-medium text-primary">
          {term}
        </span>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="max-w-xs bg-popover p-3 text-sm leading-relaxed"
      >
        {children}
      </TooltipContent>
    </Tooltip>
  );
}

function MathInline({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
      {children}
    </code>
  );
}

function MathBlock() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="cursor-help text-center font-mono text-lg transition-colors hover:text-primary">
          <span className="text-muted-foreground">Attention(</span>
          <span className="text-primary">Q</span>
          <span className="text-muted-foreground">,</span>
          <span className="text-accent-blue-foreground">K</span>
          <span className="text-muted-foreground">,</span>
          <span className="text-accent-green-foreground">V</span>
          <span className="text-muted-foreground">) = softmax(</span>
          <span className="text-primary">Q</span>
          <span className="text-accent-blue-foreground">K</span>
          <sup className="text-xs">T</sup>
          <span className="text-muted-foreground"> / √d</span>
          <sub className="text-xs">k</sub>
          <span className="text-muted-foreground">)</span>
          <span className="text-accent-green-foreground">V</span>
        </div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-sm bg-popover p-4">
        <div className="space-y-2 text-sm">
          <p className="font-medium">Variable Definitions:</p>
          <ul className="space-y-1 text-muted-foreground">
            <li>
              <span className="font-mono text-primary">Q</span> = Query matrix (what
              we're looking for)
            </li>
            <li>
              <span className="font-mono text-accent-blue-foreground">K</span> = Key
              matrix (what we compare against)
            </li>
            <li>
              <span className="font-mono text-accent-green-foreground">V</span> = Value
              matrix (the actual content)
            </li>
            <li>
              <span className="font-mono">d_k</span> = Dimension of keys (scaling factor)
            </li>
          </ul>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

function CodeBlock() {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border bg-foreground/95">
      <div className="flex items-center gap-2 border-b border-foreground/20 bg-foreground/90 px-4 py-2">
        <Code className="h-4 w-4 text-background/60" />
        <span className="text-xs font-medium text-background/60">attention.py</span>
      </div>
      <pre className="overflow-x-auto p-4 text-sm">
        <code className="font-mono text-background/90">
          <span className="text-accent-purple-foreground">def</span>{" "}
          <span className="text-accent-blue-foreground">scaled_dot_product_attention</span>(Q, K, V):
          {"\n"}
          {"    "}
          <span className="text-background/50"># Calculate attention scores</span>
          {"\n"}
          {"    "}d_k = K.shape[-1]
          {"\n"}
          {"    "}scores = torch.matmul(Q, K.transpose(-2, -1))
          {"\n"}
          {"    "}scores = scores / math.sqrt(d_k)
          {"\n"}
          {"\n"}
          {"    "}
          <span className="text-background/50"># Apply softmax to get attention weights</span>
          {"\n"}
          {"    "}attention_weights = F.softmax(scores, dim=-1)
          {"\n"}
          {"\n"}
          {"    "}
          <span className="text-background/50"># Multiply by values</span>
          {"\n"}
          {"    "}
          <span className="text-accent-purple-foreground">return</span> torch.matmul(attention_weights, V)
        </code>
      </pre>
    </div>
  );
}
