import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  MessageSquare,
  Zap,
  Brain,
  Globe,
  Lock,
  BarChart3,
  Users,
  ArrowRight,
  Play,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const features = [
  {
    id: "ai-briefing",
    icon: Sparkles,
    title: "AI 브리핑 생성",
    description: "복잡한 논문을 3분 안에 이해할 수 있는 구조화된 브리핑으로 변환합니다.",
    details: [
      "핵심 내용 자동 추출 (TL;DR)",
      "섹션별 요약 및 분석",
      "전문 용어 자동 해설",
      "인터랙티브 수식 설명",
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "ai-assistant",
    icon: MessageSquare,
    title: "AI 어시스턴트",
    description: "논문의 모든 내용에 대해 자유롭게 질문하고 심층적인 답변을 받으세요.",
    details: [
      "맥락 기반 대화형 Q&A",
      "수식 및 알고리즘 상세 설명",
      "관련 연구 추천",
      "대화 히스토리 저장",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "smart-parsing",
    icon: Brain,
    title: "스마트 파싱",
    description: "PDF, URL 등 다양한 형태의 논문을 자동으로 분석하고 구조화합니다.",
    details: [
      "PDF 자동 텍스트 추출",
      "arXiv URL 직접 지원",
      "수식 LaTeX 변환",
      "이미지 및 테이블 인식",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "multi-language",
    icon: Globe,
    title: "다국어 지원",
    description: "어떤 언어의 논문이든 원하는 언어로 브리핑을 생성합니다.",
    details: [
      "영어 논문 한국어 브리핑",
      "50개 이상 언어 지원",
      "원문 용어 보존 옵션",
      "학술 용어 정확한 번역",
    ],
    color: "from-orange-500 to-yellow-500",
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "연구 분석",
    description: "읽은 논문들의 인사이트를 종합하고 연구 트렌드를 파악하세요.",
    details: [
      "읽기 통계 및 진행도",
      "키워드 클라우드",
      "인용 네트워크 분석",
      "주간/월간 리포트",
    ],
    color: "from-red-500 to-rose-500",
  },
  {
    id: "collaboration",
    icon: Users,
    title: "팀 협업",
    description: "연구팀과 함께 논문을 공유하고 토론하세요.",
    details: [
      "논문 공유 및 코멘트",
      "하이라이트 공유",
      "팀 라이브러리",
      "실시간 협업 편집",
    ],
    color: "from-indigo-500 to-violet-500",
  },
];

const useCases = [
  {
    title: "대학원생 & 연구원",
    description: "논문 리뷰 시간을 절반으로 줄이고 더 많은 연구에 집중하세요.",
    image: "🎓",
  },
  {
    title: "기업 R&D 팀",
    description: "최신 연구 트렌드를 빠르게 파악하고 기술 의사결정에 활용하세요.",
    image: "🏢",
  },
  {
    title: "교수 & 지도교수",
    description: "학생들의 논문 리뷰를 효율적으로 지도하고 피드백하세요.",
    image: "📚",
  },
];

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(features[0].id);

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
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
                <Zap className="h-4 w-4" />
                모든 기능 둘러보기
              </div>
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                연구를 <span className="text-primary">가속화</span>하는
                <br />
                AI 기능들
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                Tech-Speaker의 강력한 기능들을 통해 논문 읽기의 새로운 경험을 시작하세요.
                복잡한 연구도 쉽고 빠르게 이해할 수 있습니다.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" asChild>
                  <Link to="/signup">
                    무료로 시작하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/pricing">
                    <Play className="mr-2 h-4 w-4" />
                    요금제 보기
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                핵심 기능
              </h2>
              <p className="text-lg text-muted-foreground">
                연구 생산성을 극대화하는 6가지 핵심 기능을 소개합니다.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color}`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="mb-4 text-muted-foreground">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Demo Section */}
        <section className="border-t border-border bg-surface-reading py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                어떻게 작동하나요?
              </h2>
              <p className="text-lg text-muted-foreground">
                3단계로 논문을 브리핑으로 변환합니다.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "논문 업로드",
                  description: "PDF 파일을 드래그하거나 arXiv, DOI URL을 붙여넣으세요.",
                  icon: FileText,
                },
                {
                  step: "02",
                  title: "AI 분석",
                  description: "GPT-4o가 논문을 분석하고 핵심 내용을 추출합니다.",
                  icon: Brain,
                },
                {
                  step: "03",
                  title: "브리핑 생성",
                  description: "인터랙티브한 브리핑이 생성되고 AI와 대화할 수 있습니다.",
                  icon: Sparkles,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative text-center"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute left-1/2 top-10 -z-10 hidden h-0.5 w-full bg-gradient-to-r from-primary/50 to-transparent md:block" />
                  <span className="mb-2 block text-sm font-medium text-primary">
                    STEP {item.step}
                  </span>
                  <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="border-t border-border py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                누가 사용하나요?
              </h2>
              <p className="text-lg text-muted-foreground">
                다양한 분야의 연구자들이 Tech-Speaker를 활용하고 있습니다.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-card p-8 text-center"
                >
                  <div className="mb-4 text-6xl">{useCase.image}</div>
                  <h3 className="mb-2 text-xl font-semibold">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="border-t border-border bg-surface-reading py-24">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid gap-12 md:grid-cols-2 items-center"
              >
                <div>
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <Lock className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="mb-4 text-3xl font-bold tracking-tight">
                    엔터프라이즈급 보안
                  </h2>
                  <p className="mb-6 text-lg text-muted-foreground">
                    여러분의 연구 데이터는 최고 수준의 보안으로 보호됩니다.
                    모든 데이터는 암호화되어 저장되며, 절대 제3자와 공유되지 않습니다.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "AES-256 암호화",
                      "SOC 2 Type II 인증",
                      "GDPR 준수",
                      "데이터 국내 저장 옵션",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center">
                          <Check className="h-4 w-4 text-green-500" />
                        </div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-card p-8">
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: "가동 시간", value: "99.9%" },
                      { label: "응답 시간", value: "<100ms" },
                      { label: "데이터 센터", value: "3개국" },
                      { label: "백업 주기", value: "실시간" },
                    ].map((stat, i) => (
                      <div key={i} className="text-center">
                        <div className="text-2xl font-bold text-primary">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                지금 바로 시작하세요
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                무료로 5개의 논문을 분석해 보세요. 신용카드가 필요 없습니다.
              </p>
              <Button size="lg" asChild>
                <Link to="/signup">
                  무료로 시작하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
