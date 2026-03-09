import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  ChevronDown,
  HelpCircle,
  CreditCard,
  Settings,
  FileText,
  MessageSquare,
  Shield,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: "getting-started",
    icon: HelpCircle,
    title: "시작하기",
    description: "계정 생성과 첫 논문 분석",
    faqs: [
      {
        q: "Tech-Speaker는 어떤 서비스인가요?",
        a: "Tech-Speaker는 AI를 활용하여 복잡한 학술 논문을 쉽게 이해할 수 있는 브리핑으로 변환해주는 서비스입니다. 논문의 핵심 내용을 자동으로 추출하고, AI 어시스턴트와 대화하며 심층적인 이해를 할 수 있습니다.",
      },
      {
        q: "회원가입은 어떻게 하나요?",
        a: "홈페이지 상단의 '시작하기' 버튼을 클릭하거나, /signup 페이지에서 이메일과 비밀번호를 입력하여 간단하게 가입할 수 있습니다. Google이나 GitHub 계정으로도 소셜 로그인이 가능합니다.",
      },
      {
        q: "무료로 사용할 수 있나요?",
        a: "네, 무료 플랜에서 매월 5개의 논문을 분석할 수 있습니다. 신용카드 등록 없이 바로 시작할 수 있으며, 모든 핵심 기능을 사용할 수 있습니다.",
      },
      {
        q: "어떤 형식의 논문을 지원하나요?",
        a: "PDF 파일 업로드와 arXiv, DOI URL 직접 입력을 지원합니다. PDF는 최대 50MB까지 업로드 가능하며, 대부분의 학술 논문 형식을 자동으로 인식합니다.",
      },
    ],
  },
  {
    id: "papers",
    icon: FileText,
    title: "논문 분석",
    description: "업로드와 브리핑 생성",
    faqs: [
      {
        q: "논문을 어떻게 업로드하나요?",
        a: "대시보드에서 '새로 업로드' 버튼을 클릭하고, PDF 파일을 드래그앤드롭하거나 arXiv/DOI URL을 붙여넣으세요. 업로드 후 자동으로 AI 분석이 시작됩니다.",
      },
      {
        q: "브리핑 생성에 얼마나 걸리나요?",
        a: "논문의 길이에 따라 다르지만, 일반적으로 1-3분 정도 소요됩니다. 분석이 완료되면 이메일 또는 앱 내 알림으로 안내해 드립니다.",
      },
      {
        q: "수식과 그래프도 분석되나요?",
        a: "네, Tech-Speaker는 LaTeX 수식을 인식하고 인터랙티브하게 설명합니다. 그래프와 테이블도 추출하여 맥락과 함께 설명해 드립니다.",
      },
      {
        q: "브리핑 언어를 변경할 수 있나요?",
        a: "네, 설정에서 브리핑 언어를 변경할 수 있습니다. 영어 논문을 한국어로, 또는 원문 언어를 유지하도록 선택할 수 있습니다.",
      },
    ],
  },
  {
    id: "ai-assistant",
    icon: MessageSquare,
    title: "AI 어시스턴트",
    description: "대화형 Q&A 기능",
    faqs: [
      {
        q: "AI 어시스턴트는 어떻게 사용하나요?",
        a: "브리핑 화면 우측의 채팅창에서 논문에 대한 질문을 자유롭게 입력하세요. AI가 논문의 내용을 바탕으로 상세하게 답변해 드립니다.",
      },
      {
        q: "AI의 답변은 얼마나 정확한가요?",
        a: "GPT-4o 기반의 최신 AI 모델을 사용하며, 논문 원문을 참조하여 답변합니다. 답변의 근거가 되는 섹션도 함께 표시됩니다.",
      },
      {
        q: "대화 내용은 저장되나요?",
        a: "네, 모든 대화 내용은 자동으로 저장됩니다. 나중에 다시 논문을 열면 이전 대화 내용을 확인하고 이어서 대화할 수 있습니다.",
      },
      {
        q: "AI 질문 횟수에 제한이 있나요?",
        a: "무료 플랜은 월 50회, Pro 플랜은 무제한으로 AI에게 질문할 수 있습니다. 질문 횟수는 대시보드에서 확인할 수 있습니다.",
      },
    ],
  },
  {
    id: "billing",
    icon: CreditCard,
    title: "결제 및 구독",
    description: "요금제와 결제 관련",
    faqs: [
      {
        q: "어떤 요금제가 있나요?",
        a: "Free(무료), Pro(월 15,000원), Enterprise(맞춤형) 세 가지 플랜이 있습니다. 연간 결제 시 20% 할인됩니다.",
      },
      {
        q: "결제 수단은 무엇이 있나요?",
        a: "신용카드, 체크카드, PayPal을 지원합니다. 기업 고객은 계좌이체(세금계산서 발행)도 가능합니다.",
      },
      {
        q: "구독을 취소하면 어떻게 되나요?",
        a: "구독 취소 후에도 결제 기간이 끝날 때까지 모든 기능을 사용할 수 있습니다. 이후에는 무료 플랜으로 자동 전환됩니다.",
      },
      {
        q: "환불 정책은 어떻게 되나요?",
        a: "결제일로부터 14일 이내에 환불을 요청하시면 전액 환불해 드립니다. 고객센터로 문의해 주세요.",
      },
    ],
  },
  {
    id: "account",
    icon: Settings,
    title: "계정 설정",
    description: "프로필과 설정 관리",
    faqs: [
      {
        q: "비밀번호를 잊어버렸어요",
        a: "로그인 페이지에서 '비밀번호 찾기'를 클릭하고 이메일을 입력하면, 비밀번호 재설정 링크를 보내드립니다.",
      },
      {
        q: "이메일 주소를 변경할 수 있나요?",
        a: "네, 설정 > 프로필에서 이메일 주소를 변경할 수 있습니다. 변경 후 인증 메일로 확인이 필요합니다.",
      },
      {
        q: "알림 설정은 어디서 변경하나요?",
        a: "설정 > 알림에서 이메일 알림, 주간 리포트 등의 알림 설정을 변경할 수 있습니다.",
      },
      {
        q: "계정을 삭제하고 싶어요",
        a: "설정 > 보안에서 계정 삭제를 요청할 수 있습니다. 삭제 전 모든 데이터를 다운로드할 수 있습니다.",
      },
    ],
  },
  {
    id: "security",
    icon: Shield,
    title: "보안 및 개인정보",
    description: "데이터 보호 관련",
    faqs: [
      {
        q: "내 논문 데이터는 안전한가요?",
        a: "모든 데이터는 AES-256으로 암호화되어 저장됩니다. SOC 2 Type II 인증을 받았으며, 국내 데이터센터에 저장됩니다.",
      },
      {
        q: "업로드한 논문이 AI 학습에 사용되나요?",
        a: "아니요, 사용자가 업로드한 논문은 AI 모델 학습에 절대 사용되지 않습니다. 분석 목적으로만 사용됩니다.",
      },
      {
        q: "2단계 인증을 사용할 수 있나요?",
        a: "네, 설정 > 보안에서 2단계 인증(2FA)을 활성화할 수 있습니다. Google Authenticator 등을 지원합니다.",
      },
      {
        q: "데이터 내보내기가 가능한가요?",
        a: "네, 설정에서 모든 데이터(논문, 브리핑, 대화 기록)를 JSON 또는 PDF 형식으로 내보낼 수 있습니다.",
      },
    ],
  },
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (categoryId: string, index: number) => {
    const key = `${categoryId}-${index}`;
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCategories = categories.map((category) => ({
    ...category,
    faqs: category.faqs.filter(
      (faq) =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />
          <div className="container relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-3xl text-center"
            >
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
                자주 묻는 질문
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                Tech-Speaker 사용에 대한 궁금증을 해결해 드립니다.
              </p>
              
              {/* Search */}
              <div className="relative mx-auto max-w-xl">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="질문을 검색하세요..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 pl-12 text-lg"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Category Navigation */}
        <section className="border-b border-border py-6">
          <div className="container">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary"
                >
                  <category.icon className="h-4 w-4" />
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16">
          <div className="container">
            <div className="mx-auto max-w-3xl space-y-12">
              {filteredCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.id}
                  id={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.1 }}
                >
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <category.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">{category.title}</h2>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {category.faqs.map((faq, index) => {
                      const isOpen = openItems[`${category.id}-${index}`];
                      return (
                        <div
                          key={index}
                          className="rounded-lg border border-border bg-card overflow-hidden"
                        >
                          <button
                            onClick={() => toggleItem(category.id, index)}
                            className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-muted/50"
                          >
                            <span className="font-medium pr-4">{faq.q}</span>
                            <ChevronDown
                              className={cn(
                                "h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform",
                                isOpen && "rotate-180"
                              )}
                            />
                          </button>
                          <motion.div
                            initial={false}
                            animate={{
                              height: isOpen ? "auto" : 0,
                              opacity: isOpen ? 1 : 0,
                            }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border px-4 py-4 text-muted-foreground">
                              {faq.a}
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}

              {filteredCategories.length === 0 && (
                <div className="py-12 text-center">
                  <HelpCircle className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="mb-2 text-lg font-semibold">검색 결과가 없습니다</h3>
                  <p className="text-muted-foreground">
                    다른 키워드로 검색해보시거나, 아래 버튼을 통해 직접 문의해주세요.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="border-t border-border bg-surface-reading py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-2xl text-center"
            >
              <h2 className="mb-4 text-2xl font-bold">
                원하는 답변을 찾지 못하셨나요?
              </h2>
              <p className="mb-8 text-muted-foreground">
                전문 지원팀이 여러분의 질문에 친절하게 답변해 드립니다.
                평균 응답 시간은 24시간 이내입니다.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    문의하기
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/features">
                    기능 둘러보기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
