import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { PaperCard } from "@/components/dashboard/PaperCard";
import { UploadModal } from "@/components/dashboard/UploadModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePaperStore } from "@/store/paperStore";
import { Search, Plus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["전체", "AI/ML", "금융", "로보틱스", "바이오"];

export default function Dashboard() {
  const { papers, isLoading } = usePaperStore();
  const [activeCategory, setActiveCategory] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const filteredPapers = papers.filter((paper) => {
    const matchesCategory = activeCategory === "전체" || paper.category === activeCategory;
    const matchesSearch = paper.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold">라이브러리</h1>
            <div className="flex items-center gap-3">
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="논문 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button onClick={() => setUploadModalOpen(true)}>
                <Plus className="h-4 w-4" />
                새로 업로드
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              {/* Papers Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredPapers.map((paper, index) => (
                  <PaperCard key={paper.id} paper={paper} index={index} />
                ))}
              </div>

              {filteredPapers.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <p className="text-lg text-muted-foreground">논문을 찾을 수 없습니다</p>
                  <p className="text-sm text-muted-foreground mb-4">검색어나 필터를 조정해 보세요</p>
                  <Button onClick={() => setUploadModalOpen(true)}>
                    <Plus className="h-4 w-4" />
                    첫 논문 업로드하기
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Upload Modal */}
      <UploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
    </div>
  );
}
