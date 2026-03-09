import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl"
          >
            <Button variant="ghost" size="sm" asChild className="mb-6">
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                홈으로 돌아가기
              </Link>
            </Button>

            <h1 className="mb-4 text-4xl font-bold">개인정보처리방침</h1>
            <p className="mb-8 text-muted-foreground">
              최종 수정일: 2026년 2월 5일
            </p>

            <article className="prose prose-neutral dark:prose-invert max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">1. 개요</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Tech-Speaker (이하 "회사")는 이용자의 개인정보를 중요시하며, 「개인정보 보호법」을 
                  준수하기 위하여 노력하고 있습니다. 회사는 개인정보처리방침을 통하여 이용자가 
                  제공하는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며, 개인정보보호를 위해 
                  어떠한 조치가 취해지고 있는지 알려드립니다.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">2. 수집하는 개인정보 항목</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li><strong>필수 항목:</strong> 이메일 주소, 비밀번호, 이름</li>
                  <li><strong>선택 항목:</strong> 소속 기관, 프로필 사진, 관심 연구 분야</li>
                  <li><strong>자동 수집 항목:</strong> IP 주소, 쿠키, 접속 기록, 서비스 이용 기록</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">3. 개인정보의 수집 및 이용 목적</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  수집한 개인정보는 다음의 목적을 위해 활용합니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>회원 가입 및 관리: 회원제 서비스 이용에 따른 본인확인, 개인식별</li>
                  <li>서비스 제공: 논문 분석, AI 브리핑 생성, 맞춤형 콘텐츠 제공</li>
                  <li>고객 지원: 문의 응답, 공지사항 전달, 불만 처리</li>
                  <li>마케팅 및 광고: 이벤트 정보, 신규 기능 안내 (동의 시)</li>
                  <li>서비스 개선: 통계 분석, 서비스 품질 향상</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">4. 개인정보의 보유 및 이용 기간</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  회사는 원칙적으로 개인정보 수집 및 이용 목적이 달성된 후에는 해당 정보를 
                  지체 없이 파기합니다. 단, 다음의 정보에 대해서는 아래의 이유로 명시한 기간 동안 보존합니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>회원 탈퇴 시: 탈퇴 후 30일간 보관 후 파기</li>
                  <li>계약 또는 청약철회 등에 관한 기록: 5년 (전자상거래법)</li>
                  <li>대금 결제 및 재화 등의 공급에 관한 기록: 5년 (전자상거래법)</li>
                  <li>소비자 불만 또는 분쟁 처리에 관한 기록: 3년 (전자상거래법)</li>
                  <li>접속 기록: 3개월 (통신비밀보호법)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">5. 개인정보의 제3자 제공</h2>
                <p className="text-muted-foreground leading-relaxed">
                  회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 다만, 
                  아래의 경우에는 예외로 합니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-4">
                  <li>이용자가 사전에 동의한 경우</li>
                  <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 
                      수사기관의 요구가 있는 경우</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">6. 개인정보 처리의 위탁</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  회사는 원활한 서비스 제공을 위해 다음과 같이 개인정보 처리 업무를 외부에 
                  위탁하고 있습니다:
                </p>
                <div className="rounded-lg border border-border p-4">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="pb-2 text-left font-medium">수탁업체</th>
                        <th className="pb-2 text-left font-medium">위탁 업무</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr className="border-b border-border">
                        <td className="py-2">AWS Korea</td>
                        <td className="py-2">클라우드 서비스 및 데이터 저장</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-2">Stripe</td>
                        <td className="py-2">결제 처리</td>
                      </tr>
                      <tr>
                        <td className="py-2">Mailchimp</td>
                        <td className="py-2">이메일 발송</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">7. 이용자의 권리</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  이용자는 언제든지 다음의 권리를 행사할 수 있습니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>개인정보 열람 요구</li>
                  <li>오류 등이 있을 경우 정정 요구</li>
                  <li>삭제 요구</li>
                  <li>처리 정지 요구</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  위 권리 행사는 서비스 내 설정 페이지에서 직접 수행하거나, 
                  개인정보 보호 책임자에게 이메일로 연락하여 요청할 수 있습니다.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">8. 개인정보의 안전성 확보 조치</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li><strong>암호화:</strong> 비밀번호는 bcrypt로 암호화, 모든 데이터는 AES-256으로 암호화 저장</li>
                  <li><strong>전송 보안:</strong> TLS 1.3을 통한 안전한 데이터 전송</li>
                  <li><strong>접근 통제:</strong> 개인정보 접근 권한 최소화, 접근 기록 관리</li>
                  <li><strong>보안 프로그램:</strong> 방화벽, 침입탐지시스템 운영</li>
                  <li><strong>인증:</strong> SOC 2 Type II 인증 획득</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">9. 쿠키의 사용</h2>
                <p className="text-muted-foreground leading-relaxed">
                  회사는 이용자에게 개별적인 맞춤 서비스를 제공하기 위해 쿠키(Cookie)를 사용합니다. 
                  쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의 브라우저에게 보내는 작은 
                  텍스트 파일로, 이용자의 컴퓨터에 저장됩니다. 이용자는 브라우저 설정을 통해 
                  쿠키 수신을 거부할 수 있으나, 이 경우 일부 서비스 이용에 어려움이 있을 수 있습니다.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">10. 개인정보 보호 책임자</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 
                  이용자의 불만 처리 및 피해 구제 등을 위하여 아래와 같이 개인정보 보호 책임자를 
                  지정하고 있습니다:
                </p>
                <div className="rounded-lg border border-border p-4 text-muted-foreground">
                  <p><strong>개인정보 보호 책임자</strong></p>
                  <p>성명: 김태현</p>
                  <p>직책: CTO</p>
                  <p>이메일: privacy@techspeaker.ai</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">11. 개인정보처리방침의 변경</h2>
                <p className="text-muted-foreground leading-relaxed">
                  이 개인정보처리방침은 2026년 2월 5일부터 적용됩니다. 법령이나 서비스의 변경 
                  사항을 반영하기 위한 목적 등으로 개인정보처리방침을 수정할 수 있으며, 변경 시 
                  최소 7일 전부터 웹사이트 공지사항을 통해 고지할 것입니다.
                </p>
              </section>
            </article>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
