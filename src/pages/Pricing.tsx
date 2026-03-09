import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, Zap, Building2, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuthStore } from "@/store/authStore";
import type { PricingPlan } from "@/types";

const plans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    description: "개인 학습자를 위한 무료 플랜",
    price: 0,
    currency: "₩",
    interval: "month",
    paperLimit: 5,
    aiQueries: 50,
    features: [
      "월 5편 논문 분석",
      "기본 AI 어시스턴트 (50회/월)",
      "TL;DR 및 섹션 요약",
      "기본 수식 설명",
      "7일 보관",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "진지한 연구자를 위한 프로 플랜",
    price: 29000,
    currency: "₩",
    interval: "month",
    paperLimit: 50,
    aiQueries: -1, // unlimited
    features: [
      "월 50편 논문 분석",
      "무제한 AI 어시스턴트",
      "고급 분석 및 비판적 리뷰",
      "수식 시각화 및 상세 설명",
      "논문 간 연결 분석",
      "PDF 다운로드 및 내보내기",
      "우선 처리",
      "무제한 보관",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "팀과 기관을 위한 엔터프라이즈 플랜",
    price: 0, // Custom pricing
    currency: "₩",
    interval: "month",
    paperLimit: -1, // unlimited
    aiQueries: -1, // unlimited
    features: [
      "무제한 논문 분석",
      "무제한 AI 어시스턴트",
      "팀 협업 기능",
      "사내 연구 데이터베이스 연동",
      "커스텀 AI 모델 학습",
      "전용 고객 지원",
      "SLA 보장",
      "온프레미스 배포 옵션",
      "API 액세스",
    ],
  },
];

const planIcons: Record<string, React.ReactNode> = {
  free: <Sparkles className="h-5 w-5" />,
  pro: <Zap className="h-5 w-5" />,
  enterprise: <Building2 className="h-5 w-5" />,
};

export default function Pricing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [isYearly, setIsYearly] = useState(false);

  const getPrice = (plan: PricingPlan) => {
    if (plan.price === 0) return plan.id === "enterprise" ? "문의" : "무료";
    const price = isYearly ? plan.price * 10 : plan.price; // 2 months free for yearly
    return `${plan.currency}${price.toLocaleString()}`;
  };

  const handleSelectPlan = (planId: string) => {
    if (!isAuthenticated) {
      navigate("/signup");
      return;
    }

    if (planId === "enterprise") {
      // Open contact form or email
      window.location.href = "mailto:sales@techspeaker.ai?subject=Enterprise Plan Inquiry";
      return;
    }

    // Navigate to checkout
    navigate(`/checkout/${planId}?billing=${isYearly ? "yearly" : "monthly"}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="py-20">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">
              가격 정책
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight mb-4 md:text-5xl">
              연구에 투자하세요
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              모든 플랜에서 핵심 기능을 이용할 수 있습니다.
              <br />
              필요에 맞는 플랜을 선택하세요.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-3">
              <span className={`text-sm ${!isYearly ? "font-medium" : "text-muted-foreground"}`}>
                월간 결제
              </span>
              <Switch checked={isYearly} onCheckedChange={setIsYearly} />
              <span className={`text-sm ${isYearly ? "font-medium" : "text-muted-foreground"}`}>
                연간 결제
              </span>
              {isYearly && (
                <Badge variant="default" className="ml-2 bg-green-500">
                  2개월 무료
                </Badge>
              )}
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-2xl border p-8 ${
                  plan.popular
                    ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                    : "border-border bg-card"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="gap-1 bg-primary text-primary-foreground">
                      <Crown className="h-3 w-3" />
                      가장 인기
                    </Badge>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${
                      plan.popular
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {planIcons[plan.id]}
                  </div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{getPrice(plan)}</span>
                    {plan.price > 0 && (
                      <span className="text-muted-foreground">/{isYearly ? "년" : "월"}</span>
                    )}
                  </div>
                  {plan.id === "pro" && isYearly && (
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      연 ₩{(plan.price * 2).toLocaleString()} 절약
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <Button
                  className="w-full mb-6"
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                  onClick={() => handleSelectPlan(plan.id)}
                >
                  {plan.id === "free"
                    ? "무료로 시작하기"
                    : plan.id === "enterprise"
                      ? "영업팀 문의"
                      : "Pro 시작하기"}
                  <ArrowRight className="h-4 w-4" />
                </Button>

                {/* Features */}
                <div className="space-y-3">
                  <p className="text-sm font-medium">포함된 기능:</p>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-24 max-w-3xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-center mb-8">자주 묻는 질문</h2>
            <div className="space-y-6">
              {[
                {
                  q: "무료 플랜으로 시작해도 되나요?",
                  a: "네, 신용카드 없이 무료로 시작할 수 있습니다. 월 5편의 논문을 분석할 수 있으며, 언제든지 Pro로 업그레이드할 수 있습니다.",
                },
                {
                  q: "Pro 플랜을 취소하면 어떻게 되나요?",
                  a: "언제든지 취소할 수 있으며, 결제 기간이 끝날 때까지 Pro 기능을 계속 사용할 수 있습니다. 이후에는 무료 플랜으로 전환됩니다.",
                },
                {
                  q: "팀 요금제가 있나요?",
                  a: "Enterprise 플랜에서 팀 협업 기능을 제공합니다. 팀 규모에 맞는 맞춤형 가격을 위해 영업팀에 문의해주세요.",
                },
                {
                  q: "어떤 결제 수단을 지원하나요?",
                  a: "신용카드, 체크카드, 그리고 PayPal을 지원합니다. Enterprise 플랜의 경우 청구서 결제도 가능합니다.",
                },
              ].map((faq, i) => (
                <div key={i} className="border-b border-border pb-6">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-24 text-center"
          >
            <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-12">
              <h2 className="text-2xl font-bold mb-4">
                아직 결정이 어려우신가요?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                무료로 시작해서 Tech-Speaker가 연구에 어떻게 도움이 되는지 직접 경험해보세요.
              </p>
              <Button size="lg" asChild>
                <Link to="/signup">
                  무료로 시작하기
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
