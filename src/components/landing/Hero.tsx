import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Upload, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const examplePapers = [
  { title: "Attention is All You Need", id: "transformers" },
  { title: "YOLO v8", id: "yolo" },
  { title: "ResNet", id: "resnet" },
];

export function Hero() {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/briefing/transformers");
  };

  const handleExampleClick = (id: string) => {
    navigate(`/briefing/${id}`);
  };

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.08),transparent)]" />
      
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-muted px-4 py-1.5 text-sm font-medium text-primary"
          >
            <Sparkles className="h-4 w-4" />
            AI 기반 논문 분석 도우미
          </motion.div>

          {/* Headline */}
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            PDF 읽기는 그만.
            <br />
            <span className="gradient-text">이제는 이해하세요.</span>
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
            복잡한 연구 논문을 AI가 분석하여 인터랙티브한 브리핑으로 변환합니다.
            핵심 로직을 분해하고, 수식을 시각화하고, 내용에 대해 대화하세요.
          </p>

          {/* Input Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mx-auto max-w-2xl"
          >
            <form onSubmit={handleSubmit} className="relative">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    placeholder="arXiv URL을 붙여넣거나 PDF를 업로드하세요..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="h-14 rounded-xl border-2 border-border bg-surface-elevated pl-5 pr-14 text-base shadow-lg transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 sm:rounded-r-none sm:border-r-0"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:right-3"
                    aria-label="PDF 업로드"
                  >
                    <Upload className="h-5 w-5" />
                  </button>
                </div>
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full sm:w-auto sm:rounded-l-none"
                >
                  <Sparkles className="h-5 w-5" />
                  브리핑 생성
                </Button>
              </div>
            </form>

            {/* Example Papers */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-muted-foreground">예시 논문:</span>
              {examplePapers.map((paper) => (
                <button
                  key={paper.id}
                  onClick={() => handleExampleClick(paper.id)}
                  className="rounded-full bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all hover:bg-primary-muted hover:text-primary"
                >
                  {paper.title}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="pointer-events-none absolute -bottom-20 left-1/2 h-[400px] w-[800px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.1),transparent_70%)]"
        />
      </div>
    </section>
  );
}
