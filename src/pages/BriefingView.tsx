import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileText, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BriefingContent } from "@/components/briefing/BriefingContent";
import { AIAssistant } from "@/components/briefing/AIAssistantNew";
import { usePaperStore } from "@/store/paperStore";

export default function BriefingView() {
  const { id } = useParams<{ id: string }>();
  const [activeSection, setActiveSection] = useState("abstract");
  const [showOriginal, setShowOriginal] = useState(false);

  const { currentBriefing, fetchPaperBriefing, isLoading } = usePaperStore();

  useEffect(() => {
    if (id) {
      fetchPaperBriefing(id);
    }
  }, [id, fetchPaperBriefing]);

  if (isLoading || !currentBriefing) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">브리핑을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  const content = currentBriefing;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Column 1: Navigation & Structure */}
      <aside className="hidden w-[280px] flex-shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        {/* Header */}
        <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
          <Button variant="ghost" size="sm" asChild className="gap-1.5">
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              라이브러리로 돌아가기
            </Link>
          </Button>
        </div>

        {/* Table of Contents */}
        <div className="flex-1 overflow-auto p-4">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            목차
          </h3>
          <nav className="space-y-1">
            {content.sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors",
                  section.level === 2 && "pl-6",
                  activeSection === section.id
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <ChevronRight
                  className={cn(
                    "h-3 w-3 transition-transform",
                    activeSection === section.id && "rotate-90"
                  )}
                />
                {section.title}
              </button>
            ))}
          </nav>
        </div>

        {/* View Original Toggle */}
        <div className="border-t border-sidebar-border p-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2"
            onClick={() => setShowOriginal(!showOriginal)}
          >
            <FileText className="h-4 w-4" />
            {showOriginal ? "원본 PDF 숨기기" : "원본 PDF 보기"}
          </Button>
        </div>
      </aside>

      {/* Column 2: The Briefing Content */}
      <main className="flex-1 overflow-auto surface-reading">
        <BriefingContent content={content} activeSection={activeSection} />
      </main>

      {/* Column 3: The "Speaker" AI Assistant */}
      <aside className="hidden w-[360px] flex-shrink-0 flex-col border-l border-border bg-card xl:flex">
        <AIAssistant paperId={id || 'transformers'} activeSection={activeSection} />
      </aside>
    </div>
  );
}
