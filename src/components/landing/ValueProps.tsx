import { Brain, MessageCircle, Eye, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

const features: Feature[] = [
  {
    icon: Brain,
    title: "스마트 분해",
    description:
      "논문을 핵심 로직 블록으로 분해합니다. 방법론, 결과, 시사점을 한눈에 파악하세요.",
    iconBg: "bg-accent-purple",
    iconColor: "text-accent-purple-foreground",
  },
  {
    icon: MessageCircle,
    title: "저자와 대화하기",
    description:
      "특정 섹션에 대해 질문하세요. 마치 저자가 직접 설명해주는 것처럼 맥락에 맞는 답변을 받을 수 있습니다.",
    iconBg: "bg-accent-blue",
    iconColor: "text-accent-blue-foreground",
  },
  {
    icon: Eye,
    title: "수식 시각화",
    description:
      "수식 위에 마우스를 올리면 자연어 설명을 볼 수 있습니다. 복잡한 공식이 직관적인 개념으로 바뀝니다.",
    iconBg: "bg-accent-green",
    iconColor: "text-accent-green-foreground",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ValueProps() {
  return (
    <section id="how-it-works" className="border-t border-border-subtle bg-surface-reading py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            연구의 새로운 패러다임
          </h2>
          <p className="text-lg text-muted-foreground">
            복잡한 논문을 빠르게 마스터하는 데 필요한 모든 것.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative rounded-2xl border border-border-subtle bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div
                className={cn(
                  "mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl",
                  feature.iconBg
                )}
              >
                <feature.icon className={cn("h-7 w-7", feature.iconColor)} />
              </div>
              <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
