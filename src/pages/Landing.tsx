import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight, Users, FileText, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { ValueProps } from "@/components/landing/ValueProps";

const stats = [
  { value: "10,000+", label: "분석된 논문" },
  { value: "5,000+", label: "연구자" },
  { value: "95%", label: "시간 절약" },
  { value: "4.9/5", label: "평균 평점" },
];

const testimonials = [
  {
    quote: "Tech-Speaker 덕분에 논문 리뷰 시간이 절반으로 줄었습니다. AI 어시스턴트가 정말 유용해요.",
    author: "김민수",
    role: "서울대학교 AI 연구원",
    avatar: "KM",
  },
  {
    quote: "복잡한 수식도 쉽게 이해할 수 있어서 놀랐습니다. 연구 생산성이 크게 향상되었어요.",
    author: "이지현",
    role: "카이스트 박사과정",
    avatar: "LJ",
  },
  {
    quote: "우리 연구팀 전체가 사용하고 있습니다. 논문 공유와 협업이 훨씬 쉬워졌어요.",
    author: "박준혁",
    role: "네이버 AI Lab",
    avatar: "PJ",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        <Hero />
        <ValueProps />

        {/* Stats Section */}
        <section className="border-t border-border-subtle bg-background py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-primary md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-border-subtle bg-surface-reading py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                연구자들의 이야기
              </h2>
              <p className="text-lg text-muted-foreground">
                Tech-Speaker를 사용하는 연구자들의 실제 경험을 들어보세요.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.author}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <p className="mb-6 text-muted-foreground leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Comparison */}
        <section className="border-t border-border-subtle bg-background py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                기존 방식 vs Tech-Speaker
              </h2>
              <p className="text-lg text-muted-foreground">
                연구 워크플로우가 어떻게 달라지는지 확인하세요.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              {/* Before */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-card p-8"
              >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  기존 방식
                </div>
                <ul className="space-y-4">
                  {[
                    "PDF 전체를 처음부터 끝까지 읽어야 함",
                    "복잡한 수식 이해에 많은 시간 소요",
                    "핵심 내용 파악이 어려움",
                    "궁금한 점을 물어볼 곳이 없음",
                    "논문당 평균 3-4시간 소요",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-muted-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* After */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border-2 border-primary bg-primary/5 p-8"
              >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <Zap className="h-4 w-4" />
                  Tech-Speaker
                </div>
                <ul className="space-y-4">
                  {[
                    "TL;DR로 3분 만에 핵심 파악",
                    "수식 위에 마우스 올리면 자동 설명",
                    "섹션별 스마트 요약 제공",
                    "AI 어시스턴트에게 즉시 질문",
                    "논문당 평균 30분 소요",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 flex-shrink-0 text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border-subtle bg-gradient-to-b from-primary/5 to-background py-24">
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
                무료로 시작하고, 연구 생산성을 높여보세요.
                <br />
                신용카드 없이 바로 사용할 수 있습니다.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" asChild>
                  <Link to="/signup">
                    무료로 시작하기
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/pricing">요금제 보기</Link>
                </Button>
              </div>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                이미 5,000명 이상의 연구자가 사용 중
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
