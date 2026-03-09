import { Link } from "react-router-dom";
import { Sparkles, Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  product: {
    title: "제품",
    links: [
      { label: "기능", href: "/features" },
      { label: "가격", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "업데이트", href: "#" },
    ],
  },
  company: {
    title: "회사",
    links: [
      { label: "소개", href: "/about" },
      { label: "블로그", href: "#" },
      { label: "채용", href: "/contact" },
      { label: "문의하기", href: "/contact" },
    ],
  },
  resources: {
    title: "리소스",
    links: [
      { label: "도움말 센터", href: "/faq" },
      { label: "API 문서", href: "#" },
      { label: "커뮤니티", href: "#" },
      { label: "상태 페이지", href: "#" },
    ],
  },
  legal: {
    title: "법적 고지",
    links: [
      { label: "이용약관", href: "/terms" },
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "쿠키 정책", href: "#" },
    ],
  },
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@techspeaker.ai", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Tech-Speaker</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              AI로 논문을 쉽게 이해하세요. 복잡한 연구를 명확한 브리핑으로 변환합니다.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tech-Speaker. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">
              Made with 💜 in Seoul
            </span>
            <span className="text-xs text-muted-foreground">|</span>
            <span className="text-xs text-muted-foreground">
              Powered by GPT-4o
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
