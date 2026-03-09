import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Paper } from "@/types";

interface PaperCardProps {
  paper: Paper;
  index: number;
}

const tagColors: Record<string, string> = {
  NLP: "bg-accent-blue text-accent-blue-foreground",
  Transformers: "bg-accent-purple text-accent-purple-foreground",
  Attention: "bg-accent-green text-accent-green-foreground",
  "Computer Vision": "bg-accent-orange text-accent-orange-foreground",
  CNN: "bg-accent-blue text-accent-blue-foreground",
  ResNet: "bg-accent-purple text-accent-purple-foreground",
  "Object Detection": "bg-accent-orange text-accent-orange-foreground",
  YOLO: "bg-accent-green text-accent-green-foreground",
  LLM: "bg-accent-purple text-accent-purple-foreground",
  GPT: "bg-accent-blue text-accent-blue-foreground",
  Biology: "bg-accent-green text-accent-green-foreground",
  "Generative AI": "bg-accent-purple text-accent-purple-foreground",
  Diffusion: "bg-accent-orange text-accent-orange-foreground",
};

// Generate abstract art gradient based on paper title
function getGradient(title: string): string {
  const gradients = [
    "from-indigo-500 via-purple-500 to-pink-500",
    "from-cyan-500 via-blue-500 to-indigo-500",
    "from-emerald-500 via-teal-500 to-cyan-500",
    "from-orange-500 via-red-500 to-pink-500",
    "from-violet-500 via-purple-500 to-fuchsia-500",
    "from-blue-500 via-indigo-500 to-violet-500",
  ];
  const index = title.length % gradients.length;
  return gradients[index];
}

export function PaperCard({ paper, index }: PaperCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/briefing/${paper.id}`}>
        <div className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
          {/* Thumbnail */}
          <div
            className={`h-32 bg-gradient-to-br ${getGradient(paper.title)} opacity-80 transition-opacity group-hover:opacity-100`}
          >
            <div className="flex h-full items-center justify-center">
              <div className="h-16 w-16 rounded-full bg-white/20 backdrop-blur-sm" />
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="mb-1 line-clamp-2 text-base font-semibold leading-snug group-hover:text-primary">
              {paper.title}
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              {paper.authors[0]}
              {paper.authors.length > 1 && ` +${paper.authors.length - 1}`} • {paper.date}
            </p>

            {/* Tags */}
            <div className="mb-4 flex flex-wrap gap-1.5">
              {paper.tags.slice(0, 2).map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className={`text-xs ${tagColors[tag] || "bg-muted text-muted-foreground"}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Progress */}
            <div className="flex items-center gap-3">
              <Progress value={paper.progress} className="h-1.5 flex-1" />
              <span className="text-xs text-muted-foreground">{paper.progress}%</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
