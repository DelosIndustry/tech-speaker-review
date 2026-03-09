import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle,
  Clock,
  Headphones,
  Building,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useToast } from "@/hooks/use-toast";

const contactReasons = [
  { value: "general", label: "일반 문의" },
  { value: "support", label: "기술 지원" },
  { value: "sales", label: "엔터프라이즈 문의" },
  { value: "partnership", label: "파트너십 제안" },
  { value: "press", label: "언론/미디어" },
  { value: "careers", label: "채용 문의" },
];

const contactInfo = [
  {
    icon: Mail,
    title: "이메일",
    value: "hello@techspeaker.ai",
    description: "24시간 내 답변",
  },
  {
    icon: Phone,
    title: "전화",
    value: "02-1234-5678",
    description: "평일 09:00-18:00",
  },
  {
    icon: MapPin,
    title: "오피스",
    value: "서울시 강남구 테헤란로 123",
    description: "Tech-Speaker HQ",
  },
];

const faqs = [
  {
    q: "무료 체험 기간이 있나요?",
    a: "네, 회원가입 후 매월 5개의 논문을 무료로 분석할 수 있습니다. 신용카드 등록이 필요 없습니다.",
  },
  {
    q: "환불 정책은 어떻게 되나요?",
    a: "결제 후 14일 이내에 환불을 요청하시면 전액 환불해 드립니다.",
  },
  {
    q: "팀 요금제는 어떻게 이용하나요?",
    a: "Enterprise 플랜에서 팀 기능을 이용할 수 있습니다. 상세한 안내는 영업팀에 문의해 주세요.",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    reason: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "문의가 접수되었습니다",
      description: "빠른 시일 내에 답변드리겠습니다.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="flex items-center justify-center py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-md text-center"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
              <CheckCircle className="h-10 w-10 text-green-500" />
            </div>
            <h1 className="mb-4 text-2xl font-bold">문의가 접수되었습니다!</h1>
            <p className="mb-8 text-muted-foreground">
              빠른 시일 내에 입력하신 이메일로 답변드리겠습니다.
              보통 1-2 영업일 내에 회신드립니다.
            </p>
            <Button onClick={() => setIsSubmitted(false)}>
              새로운 문의하기
            </Button>
          </motion.div>
        </main>
      </div>
    );
  }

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
                무엇을 도와드릴까요?
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                궁금한 점이나 제안사항이 있으시면 언제든지 연락해 주세요.
                전문 팀이 빠르게 답변드리겠습니다.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12">
          <div className="container">
            <div className="grid gap-6 md:grid-cols-3">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-xl border border-border bg-card p-6 text-center"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-1 font-semibold">{info.title}</h3>
                  <p className="mb-1 text-lg">{info.value}</p>
                  <p className="text-sm text-muted-foreground">{info.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="border-t border-border py-24">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="mb-2 text-2xl font-bold">문의하기</h2>
                <p className="mb-8 text-muted-foreground">
                  아래 양식을 작성해 주시면 빠르게 답변드리겠습니다.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">이름 *</Label>
                      <Input
                        id="name"
                        placeholder="홍길동"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">이메일 *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company">소속</Label>
                      <Input
                        id="company"
                        placeholder="회사 또는 대학교"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reason">문의 유형 *</Label>
                      <Select
                        value={formData.reason}
                        onValueChange={(value) => setFormData({ ...formData, reason: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="선택해주세요" />
                        </SelectTrigger>
                        <SelectContent>
                          {contactReasons.map((reason) => (
                            <SelectItem key={reason.value} value={reason.value}>
                              {reason.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">메시지 *</Label>
                    <textarea
                      id="message"
                      placeholder="문의 내용을 자세히 작성해 주세요"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      className="min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        전송 중...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        문의 보내기
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>

              {/* Support Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                {/* Quick Help */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    빠른 답변이 필요하신가요?
                  </h3>
                  <p className="mb-4 text-muted-foreground">
                    자주 묻는 질문을 확인해보세요. 대부분의 질문에 대한 답변을 찾으실 수 있습니다.
                  </p>
                  <div className="space-y-4">
                    {faqs.map((faq, i) => (
                      <div key={i} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <p className="font-medium">{faq.q}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Response Time */}
                <div className="rounded-xl border border-border bg-card p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                    <Clock className="h-5 w-5 text-primary" />
                    예상 응답 시간
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">일반 문의</span>
                      <span className="font-medium">1-2 영업일</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">기술 지원</span>
                      <span className="font-medium">24시간 이내</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">엔터프라이즈</span>
                      <span className="font-medium">4시간 이내</span>
                    </div>
                  </div>
                </div>

                {/* Enterprise */}
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
                  <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold">
                    <Building className="h-5 w-5 text-primary" />
                    엔터프라이즈 고객이신가요?
                  </h3>
                  <p className="mb-4 text-muted-foreground">
                    대규모 팀을 위한 맞춤형 솔루션을 제공합니다.
                    전담 매니저가 배정되어 지원합니다.
                  </p>
                  <Button variant="outline" className="w-full">
                    <Headphones className="mr-2 h-4 w-4" />
                    영업팀과 상담하기
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="border-t border-border bg-surface-reading py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-4xl text-center"
            >
              <h2 className="mb-4 text-2xl font-bold">오피스 위치</h2>
              <p className="mb-8 text-muted-foreground">
                서울 강남 오피스에서 여러분을 만나뵙길 기대합니다.
              </p>
              <div className="aspect-video overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex h-full items-center justify-center bg-muted">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                    <p className="text-lg font-medium">서울시 강남구 테헤란로 123</p>
                    <p className="text-muted-foreground">Tech Tower 15층</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
