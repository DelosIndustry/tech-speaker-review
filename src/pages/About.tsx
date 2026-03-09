import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  Target,
  Heart,
  Users,
  ArrowRight,
  Linkedin,
  Twitter,
  Github,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const teamMembers = [
  {
    name: "김태현",
    role: "CEO & Co-founder",
    bio: "전 Google Research 연구원. KAIST AI 박사.",
    avatar: "KT",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "이서연",
    role: "CTO & Co-founder",
    bio: "전 OpenAI 엔지니어. MIT CS 석사.",
    avatar: "LS",
    social: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "박민준",
    role: "Head of AI",
    bio: "전 DeepMind 연구원. Stanford NLP 박사.",
    avatar: "PM",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "정수빈",
    role: "Head of Product",
    bio: "전 Notion 프로덕트 매니저. UC Berkeley MBA.",
    avatar: "JS",
    social: {
      linkedin: "#",
      twitter: "#",
    },
  },
];

const values = [
  {
    icon: Target,
    title: "연구자 중심",
    description: "모든 기능은 실제 연구자들의 피드백을 바탕으로 설계됩니다. 연구 워크플로우를 진정으로 개선하는 것이 우리의 목표입니다.",
  },
  {
    icon: Sparkles,
    title: "끊임없는 혁신",
    description: "최신 AI 기술을 지속적으로 연구하고 적용합니다. 더 정확하고, 더 빠르고, 더 스마트한 서비스를 만들어갑니다.",
  },
  {
    icon: Heart,
    title: "학문의 민주화",
    description: "복잡한 연구를 누구나 이해할 수 있도록 만드는 것이 우리의 비전입니다. 지식의 장벽을 허물고 있습니다.",
  },
  {
    icon: Users,
    title: "커뮤니티",
    description: "연구자들이 서로 연결되고 협력할 수 있는 플랫폼을 만들고 있습니다. 함께 성장하는 생태계를 구축합니다.",
  },
];

const milestones = [
  {
    year: "2024",
    title: "창업",
    description: "서울에서 Tech-Speaker 설립. 시드 투자 유치.",
  },
  {
    year: "2024",
    title: "베타 출시",
    description: "1,000명의 연구자와 함께 베타 테스트 시작.",
  },
  {
    year: "2025",
    title: "정식 출시",
    description: "Tech-Speaker 1.0 정식 출시. 시리즈 A 투자 유치.",
  },
  {
    year: "2026",
    title: "글로벌 확장",
    description: "일본, 미국 시장 진출. 사용자 10만명 돌파.",
  },
];

const investors = [
  { name: "Sequoia Capital", logo: "SC" },
  { name: "Andreessen Horowitz", logo: "A16Z" },
  { name: "Samsung Ventures", logo: "SV" },
  { name: "SoftBank Vision", logo: "SB" },
];

export default function About() {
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
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                연구의 미래를
                <br />
                <span className="text-primary">함께 만들어갑니다</span>
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                Tech-Speaker는 AI를 활용하여 연구자들이 더 효율적으로 지식을
                습득하고 공유할 수 있도록 돕는 스타트업입니다.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid gap-12 md:grid-cols-2"
              >
                <div>
                  <h2 className="mb-6 text-3xl font-bold">우리의 미션</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    매년 수백만 편의 학술 논문이 발표됩니다. 하지만 대부분의 연구자들은
                    시간 부족으로 중요한 연구를 놓치고 있습니다.
                  </p>
                  <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                    우리는 AI의 힘으로 이 문제를 해결하고자 합니다. 복잡한 논문을
                    누구나 쉽게 이해할 수 있는 형태로 변환하여, 지식의 접근성을
                    높이고 연구의 속도를 가속화합니다.
                  </p>
                </div>
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8">
                  <div className="mb-6 text-6xl">🎯</div>
                  <blockquote className="text-xl font-medium italic">
                    "모든 연구자가 모든 논문을 이해할 수 있는 세상"
                  </blockquote>
                  <p className="mt-4 text-muted-foreground">
                    — Tech-Speaker 비전
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="border-t border-border bg-surface-reading py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                우리의 가치
              </h2>
              <p className="text-lg text-muted-foreground">
                Tech-Speaker가 추구하는 핵심 가치입니다.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="border-t border-border py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                팀 소개
              </h2>
              <p className="text-lg text-muted-foreground">
                세계적인 AI 기업과 연구소 출신의 전문가들이 함께합니다.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-card p-6 text-center"
                >
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-2xl font-bold text-white">
                    {member.avatar}
                  </div>
                  <h3 className="mb-1 text-lg font-semibold">{member.name}</h3>
                  <p className="mb-2 text-sm text-primary">{member.role}</p>
                  <p className="mb-4 text-sm text-muted-foreground">{member.bio}</p>
                  <div className="flex justify-center gap-2">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} className="rounded-full p-2 hover:bg-muted">
                        <Linkedin className="h-4 w-4 text-muted-foreground" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a href={member.social.twitter} className="rounded-full p-2 hover:bg-muted">
                        <Twitter className="h-4 w-4 text-muted-foreground" />
                      </a>
                    )}
                    {member.social.github && (
                      <a href={member.social.github} className="rounded-full p-2 hover:bg-muted">
                        <Github className="h-4 w-4 text-muted-foreground" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="border-t border-border bg-surface-reading py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-16 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                우리의 여정
              </h2>
              <p className="text-lg text-muted-foreground">
                Tech-Speaker의 성장 스토리입니다.
              </p>
            </motion.div>

            <div className="mx-auto max-w-3xl">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 pb-8 last:pb-0"
                >
                  <div className="absolute left-0 top-0 h-full w-0.5 bg-border" />
                  <div className="absolute left-[-5px] top-1 h-3 w-3 rounded-full bg-primary" />
                  <div className="rounded-lg border border-border bg-card p-4">
                    <span className="text-sm font-medium text-primary">{milestone.year}</span>
                    <h3 className="mt-1 font-semibold">{milestone.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Investors Section */}
        <section className="border-t border-border py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mb-12 max-w-2xl text-center"
            >
              <h2 className="mb-4 text-2xl font-bold">신뢰받는 파트너십</h2>
              <p className="text-muted-foreground">
                세계적인 투자사들이 Tech-Speaker의 비전을 함께합니다.
              </p>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-8">
              {investors.map((investor, index) => (
                <motion.div
                  key={investor.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex h-20 w-40 items-center justify-center rounded-xl border border-border bg-card"
                >
                  <span className="text-xl font-bold text-muted-foreground">{investor.logo}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border bg-gradient-to-br from-primary/10 via-background to-purple-500/10 py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl text-center"
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                함께 성장하고 싶다면
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Tech-Speaker는 항상 열정적인 인재를 찾고 있습니다.
                연구와 AI의 미래를 함께 만들어갈 분들을 기다립니다.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button size="lg" asChild>
                  <Link to="/contact">
                    <Mail className="mr-2 h-4 w-4" />
                    채용 문의하기
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/signup">
                    제품 사용해보기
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
