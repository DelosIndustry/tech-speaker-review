import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  Link as LinkIcon,
  FileText,
  Sparkles,
  Loader2,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react";
import { usePaperStore } from "@/store/paperStore";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface UploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type UploadMethod = "url" | "file";

export function UploadModal({ open, onOpenChange }: UploadModalProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { uploadPaper, uploadProgress, resetUploadProgress } = usePaperStore();

  const [method, setMethod] = useState<UploadMethod>("url");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const isUploading = uploadProgress.status === "uploading" || uploadProgress.status === "processing";
  const isComplete = uploadProgress.status === "complete";
  const isError = uploadProgress.status === "error";

  const handleClose = () => {
    if (!isUploading) {
      resetUploadProgress();
      setUrl("");
      setFile(null);
      onOpenChange(false);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile?.type === "application/pdf") {
      setFile(droppedFile);
      setMethod("file");
    } else {
      toast({
        title: "지원하지 않는 파일 형식",
        description: "PDF 파일만 업로드할 수 있습니다.",
        variant: "destructive",
      });
    }
  }, [toast]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === "application/pdf") {
        setFile(selectedFile);
      } else {
        toast({
          title: "지원하지 않는 파일 형식",
          description: "PDF 파일만 업로드할 수 있습니다.",
          variant: "destructive",
        });
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const paper = await uploadPaper({
        url: method === "url" ? url : undefined,
        file: method === "file" ? file || undefined : undefined,
      });

      toast({
        title: "업로드 완료!",
        description: "논문이 성공적으로 처리되었습니다.",
      });

      // Navigate to briefing after a short delay
      setTimeout(() => {
        handleClose();
        navigate(`/briefing/${paper.id}`);
      }, 1500);
    } catch (error) {
      toast({
        title: "업로드 실패",
        description: uploadProgress.message || "다시 시도해주세요.",
        variant: "destructive",
      });
    }
  };

  const canSubmit =
    !isUploading &&
    ((method === "url" && url.trim()) || (method === "file" && file));

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            새 논문 업로드
          </DialogTitle>
          <DialogDescription>
            arXiv URL을 입력하거나 PDF 파일을 업로드하면 AI가 분석을 시작합니다.
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {isUploading || isComplete ? (
            <motion.div
              key="progress"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-8"
            >
              <div className="text-center mb-6">
                {isComplete ? (
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                    <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                ) : (
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Loader2 className="h-8 w-8 text-primary animate-spin" />
                  </div>
                )}
              </div>

              <Progress value={uploadProgress.progress} className="h-2 mb-3" />

              <p className="text-center text-sm text-muted-foreground">
                {uploadProgress.message || "처리 중..."}
              </p>

              {isComplete && (
                <p className="text-center text-sm text-green-600 dark:text-green-400 mt-2">
                  곧 브리핑 페이지로 이동합니다...
                </p>
              )}
            </motion.div>
          ) : isError ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-8 text-center"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <p className="text-destructive mb-4">{uploadProgress.message}</p>
              <Button onClick={resetUploadProgress}>다시 시도</Button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Method Tabs */}
              <div className="flex gap-2 p-1 bg-muted rounded-lg">
                <button
                  onClick={() => setMethod("url")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-colors",
                    method === "url"
                      ? "bg-background shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <LinkIcon className="h-4 w-4" />
                  URL 입력
                </button>
                <button
                  onClick={() => setMethod("file")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-colors",
                    method === "file"
                      ? "bg-background shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Upload className="h-4 w-4" />
                  파일 업로드
                </button>
              </div>

              {/* URL Input */}
              {method === "url" && (
                <div className="space-y-3">
                  <Input
                    type="url"
                    placeholder="https://arxiv.org/abs/1706.03762"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="h-12"
                  />
                  <p className="text-xs text-muted-foreground">
                    arXiv, Semantic Scholar, ACL Anthology 등의 URL을 지원합니다.
                  </p>
                </div>
              )}

              {/* File Upload */}
              {method === "file" && (
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={cn(
                    "relative border-2 border-dashed rounded-xl p-8 text-center transition-colors",
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50",
                    file && "border-green-500 bg-green-50 dark:bg-green-900/10"
                  )}
                >
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />

                  {file ? (
                    <div className="space-y-2">
                      <FileText className="h-10 w-10 mx-auto text-green-600" />
                      <div className="flex items-center justify-center gap-2">
                        <span className="font-medium">{file.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setFile(null);
                          }}
                          className="p-1 rounded-full hover:bg-muted"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="h-10 w-10 mx-auto text-muted-foreground" />
                      <p className="font-medium">
                        PDF 파일을 드래그하거나 클릭하여 선택
                      </p>
                      <p className="text-sm text-muted-foreground">
                        최대 50MB
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="w-full"
                size="lg"
              >
                <Sparkles className="h-4 w-4" />
                AI 분석 시작
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

export default UploadModal;
